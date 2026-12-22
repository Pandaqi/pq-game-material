import { Resource }from "./resource"
import { LayoutOperation } from "../layout-operation";
import type { CanvasLike } from "./resource-image";

export class ResourceBox extends Resource
{    
    clone(deep = false) : ResourceBox { return new ResourceBox(); }

    toCanvas(canv:CanvasLike = null, op:LayoutOperation = new LayoutOperation())
    {
        op.resource = this;
        return op.applyToCanvas(canv);
    }

    async toHTML(op = new LayoutOperation())
    {
        return document.createElement("div");
    }
}