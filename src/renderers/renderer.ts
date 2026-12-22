import type { Vector2 } from "../geometry/vector2";
import type { ResourceGroup } from "../layout/resources/resource-group";
import { ResourceImage, CanvasLike } from "../layout/resources/resource-image";
import type { ResourceLoadParams } from "../layout/resources/resource-loader";
import type { LayoutOperation } from "../layout/layout-operation";
import type { Resource } from "../layout/resources/resource";

interface RendererDrawFinishParams
{
    size?: Vector2,
    group?: ResourceGroup,
    canvas?: HTMLCanvasElement
}

export { RendererDrawFinishParams }
export class Renderer
{
    debugLayoutOperation = false;
    debugText = false;
    customBatchSize: number = null;

    async cacheLoadedImage(img:HTMLImageElement, params:ResourceLoadParams) : Promise<ResourceImage>
    {
        return new ResourceImage(img, params);
    }

    prepareDraw(cfg:Record<string,any> = {}) : any {}
    async startDraw(cfg:Record<string,any> = {}) {}
    async finishDraw(params:RendererDrawFinishParams) : Promise<HTMLCanvasElement>
    {
        return document.createElement("canvas");
    }

    applyOperationToCanvas(op:LayoutOperation, canv:CanvasLike) : HTMLCanvasElement
    {
        return document.createElement("canvas");
    }

    async applyOperationToHTML(op:LayoutOperation, node:HTMLElement, res:Resource = null) : Promise<HTMLElement>
    {
        return document.createElement("div");
    }

    async applyOperationToPixi(op:LayoutOperation, app:any, parent:any) : Promise<any> {}

    applyToPixiObjectProperties(op:LayoutOperation, obj:any) : any { return obj; }
}