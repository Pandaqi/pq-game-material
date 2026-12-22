import LayoutEffect from "../../layout/effects/layout-effect";
import TintEffect from "../../layout/effects/tint-effect";

export default (obj:any, effect:LayoutEffect) =>
{
    if(effect instanceof TintEffect) {
        obj.tint = effect.color.toHEXNumber();
        console.log("Should add tint", effect);
    }

    // @TODO: shadow and grayscale
}