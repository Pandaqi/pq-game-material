import Point from "../../tools/geometry/point"
import { BackgroundScale } from "./background-input"
import OutputGroup from "./output-group"

export default class BackgroundOutput extends OutputGroup
{
    img: string
    size: Point
    origin: Point
    scale: BackgroundScale

    clone()
    {
        const b = new BackgroundOutput();
        return super.cloneInto(b);
    }
}