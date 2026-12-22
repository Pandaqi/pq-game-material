import { CanvasPdfBuilder } from "@pandaqi/pq-webprint/pdf";
import type { Vector2 } from "../../geometry/vector2";
import { convertPixelsToInches, getPageSizeSingle, makeSizeSplittable, PageOrientation, PageSize } from "./tools";

export type PdfCompression = "NONE" | "FAST" | "MEDIUM" | "SLOW";

export interface PdfPageConfig 
{
    orientation?: PageOrientation,
    pageSize?: PageSize,
    size?: Vector2, // just a raw size to set
    fileName?: string,
    debugWithoutFile?: boolean,
    lossless?: boolean, // default = false, means we compress the page images (JPEG); true uses lossless Flate
    compression?: PdfCompression, // overrides the lossless default (the audit harness sets NONE)
    maxPages?: number, // 0/undefined = every page; the audit harness caps it, the pipeline is what is tested
    splitEnabled?: boolean,
    splitDims?: Vector2,
}

// One PDF per material, written by @pandaqi/pq-webprint's CanvasPdfBuilder.
//
// Pages are encoded and appended to the document as they arrive instead of being collected first: a full
// A4 page at 300 DPI is a ~35 MB decoded bitmap, so keeping every page alive until "save" meant a 40-page
// document held well over a gigabyte. The PDF document keeps only the compressed image bytes.
//
// `create()` stays async (and `addImage()` returns a Promise) so callers do not need to care that
// encoding is native per page. Page count, image aliasing and the page cap live in CanvasPdfBuilder.
export class PdfBuilder 
{
    fileName: string

    sizeSplittablePage : Vector2 // defined in PIXELS
    sizeSinglePage : Vector2

    images : (HTMLImageElement|HTMLCanvasElement)[] // only filled in debugWithoutFile mode
    debugWithoutFile : boolean
    lossless : boolean
    compression : PdfCompression
    maxPages : number

    private controller : CanvasPdfBuilder | null

    static async create(config:PdfPageConfig = {}) : Promise<PdfBuilder>
    {
        return new PdfBuilder(config);
    }

    constructor(config:PdfPageConfig = {})
    {
        this.debugWithoutFile = config.debugWithoutFile ?? false;
        this.lossless = config.lossless ?? false;
        this.compression = config.compression ?? "MEDIUM";
        this.maxPages = Math.max(0, config.maxPages ?? 0);
        this.sizeSinglePage = config.size ?? getPageSizeSingle(config);
        this.sizeSplittablePage = makeSizeSplittable(this.sizeSinglePage, config.splitDims);
        this.fileName = config.fileName ?? "Generated Game";
        this.reset();
    }

    reset()
    {
        this.images = [];
        this.controller = null;
    }

    destroy() { this.reset(); }

    get pageCount() : number
    {
        if(this.controller) { return this.controller.pageCount; }
        return this.debugWithoutFile ? this.images.length : 0;
    }

    get isFull() : boolean { return this.maxPages > 0 && this.pageCount >= this.maxPages; }

    private ensureController() : CanvasPdfBuilder
    {
        if(this.controller) { return this.controller; }
        const pageSizeInches = convertPixelsToInches(this.sizeSinglePage);
        this.controller = new CanvasPdfBuilder({
            pageWidth: pageSizeInches.x,
            pageHeight: pageSizeInches.y,
            unit: "in",
            lossless: this.lossless,
            compression: this.compression,
            maxPages: this.maxPages,
        });
        return this.controller;
    }

    async addImage(img:HTMLImageElement|HTMLCanvasElement, alias?:string|object) : Promise<void>
    {
        if(this.isFull) { return; }

        if(this.debugWithoutFile)
        {
            this.images.push(img);
            return;
        }

        // Object identity is an alias too, so repeated canvases embed once in the PDF.
        await this.ensureController().addImage(img, alias ?? img);
    }

    async addImages(imgs:(HTMLImageElement|HTMLCanvasElement)[]) : Promise<void>
    {
        for(const img of imgs)
        {
            if(this.isFull) { return; }
            await this.addImage(img);
        }
    }

    getFullSize() : Vector2 { return this.sizeSplittablePage; }
    getSinglePageSize() : Vector2 { return this.sizeSinglePage; }

    async downloadPDF(customFileName:string|null = null) : Promise<void>
    {
        if(this.debugWithoutFile)
        {
            this.images.forEach((img) => { 
                if(img instanceof HTMLCanvasElement) { img.style.maxWidth = "100%"; document.body.appendChild(img); return; }
                img.style.maxWidth = "100%";
                document.body.appendChild(img);
            });
            return;
        }

        if(!this.controller || this.pageCount === 0) { return; } // every page was skipped (maxPages = 0 pages requested)

        await this.controller.download(customFileName ?? this.fileName);
    }
}
