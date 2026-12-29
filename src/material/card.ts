import type { Row } from "../core/material/read";
import type { Theme } from "./theme";

export interface CardStyle
{
    paper: string, ink: string, line: string, mark: string, onMark: string,
    width: number, corner: number, dash: number[], capitals: boolean, weight: number,
    heading: string, body: string, label: string,
}

interface Size { x: number, y: number }

const MARKS = 8;
const DESIGN_WIDTH = 250;
const DASHES = { dashed: [6, 4], dotted: [1.5, 3] };

const stack = (family:string) => family.includes(",") ? family : `"${family.replaceAll('"', "")}", sans-serif`;

export const cardStyle = (theme:Theme, kind:number):CardStyle =>
{
    const panel = theme.look.panel;
    return {
        paper: theme.colors.surface,
        ink: theme.colors.ink,
        line: panel.width ? panel.line : theme.colors.line,
        mark: theme.colors[`mark-${(kind % MARKS) + 1}`],
        onMark: theme.colors.paper,
        width: Math.max(panel.width, 1),
        corner: panel.corner,
        dash: DASHES[theme.look.line.style as keyof typeof DASHES] ?? [],
        capitals: theme.headingStyle === "capitals",
        weight: theme.headingStyle === "regular" ? 400 : 700,
        heading: stack(theme.fonts.heading.family),
        body: stack(theme.fonts.body.family),
        label: stack(theme.fonts.label.family),
    };
};

const wrap = (context:CanvasRenderingContext2D, text:string, width:number) =>
{
    const found:string[] = [];
    for(const word of text.split(/\s+/).filter(Boolean))
    {
        const last = found.at(-1);
        const longer = `${last} ${word}`;
        if(last !== undefined && context.measureText(longer).width <= width) { found[found.length - 1] = longer; }
        else { found.push(word); }
    }
    return found;
};

const frame = (context:CanvasRenderingContext2D, size:Size, style:CardStyle, unit:number) =>
{
    const inset = 9 * unit;
    context.beginPath();
    context.roundRect(inset, inset, size.x - 2 * inset, size.y - 2 * inset, style.corner * unit);
    context.lineWidth = style.width * unit;
    context.strokeStyle = style.line;
    context.stroke();
};

const paragraph = (context:CanvasRenderingContext2D, text:string, x:number, y:number, width:number, height:number) =>
{
    const found = wrap(context, text, width);
    found.forEach((line, at) => context.fillText(line, x, y + at * height));
    return y + found.length * height;
};

const badge = (context:CanvasRenderingContext2D, value:string, size:Size, style:CardStyle, unit:number) =>
{
    const radius = 21 * unit;
    const x = size.x - 41 * unit;
    context.beginPath();
    context.arc(x, 41 * unit, radius, 0, Math.PI * 2);
    context.fillStyle = style.mark;
    context.fill();
    context.fillStyle = style.onMark;
    context.textAlign = "center";
    context.font = `700 ${22 * unit}px ${style.heading}`;
    context.fillText(value, x, 41 * unit);
};

const picture = (context:CanvasRenderingContext2D, image:HTMLImageElement, size:Size, top:number, unit:number) =>
{
    const box = { x: size.x - 48 * unit, y: size.y * 0.4 };
    const scale = Math.min(box.x / image.width, box.y / image.height);
    const width = image.width * scale;
    const height = image.height * scale;
    context.drawImage(image, (size.x - width) / 2, top, width, height);
    return top + height + 22 * unit;
};

const underline = (context:CanvasRenderingContext2D, size:Size, y:number, style:CardStyle, unit:number) =>
{
    context.beginPath();
    context.setLineDash(style.dash.map((length) => length * unit));
    context.moveTo(size.x * 0.3, y);
    context.lineTo(size.x * 0.7, y);
    context.lineWidth = 2 * unit;
    context.strokeStyle = style.mark;
    context.stroke();
    context.setLineDash([]);
};

export const drawCard = (context:CanvasRenderingContext2D, size:Size, card:Row, style:CardStyle, kind:string, image?:HTMLImageElement) =>
{
    const unit = size.x / DESIGN_WIDTH;
    const middle = size.x / 2;
    const width = size.x - 48 * unit;
    context.fillStyle = style.paper;
    context.fillRect(0, 0, size.x, size.y);
    context.fillStyle = style.mark;
    context.fillRect(0, 0, size.x, 16 * unit);
    frame(context, size, style, unit);

    context.textBaseline = "middle";
    context.textAlign = "left";
    context.fillStyle = style.ink;
    context.font = `700 ${11 * unit}px ${style.label}`;
    context.fillText(kind.replaceAll("-", " ").toUpperCase(), 24 * unit, 36 * unit);
    if(card.value) { badge(context, card.value, size, style, unit); }

    context.textAlign = "center";
    context.fillStyle = style.ink;
    context.font = `${style.weight} ${27 * unit}px ${style.heading}`;
    const name = style.capitals ? (card.name ?? "").toUpperCase() : card.name ?? "";
    const under = paragraph(context, name, middle, 82 * unit, width, 30 * unit);
    underline(context, size, under - 3 * unit, style, unit);

    const top = under + 14 * unit;
    const textTop = image ? picture(context, image, size, top, unit) : Math.max(top + 20 * unit, size.y * 0.5);
    context.fillStyle = style.ink;
    context.font = `${15 * unit}px ${style.body}`;
    paragraph(context, card.text ?? "", middle, textTop, width, 21 * unit);
};

export const drawBack = (context:CanvasRenderingContext2D, size:Size, game:string, style:CardStyle, kind:string) =>
{
    const unit = size.x / DESIGN_WIDTH;
    context.fillStyle = style.mark;
    context.fillRect(0, 0, size.x, size.y);
    frame(context, size, { ...style, line: style.onMark }, unit);
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillStyle = style.onMark;
    context.font = `${style.weight} ${30 * unit}px ${style.heading}`;
    const below = paragraph(context, game, size.x / 2, size.y * 0.45, size.x - 56 * unit, 34 * unit);
    context.font = `700 ${12 * unit}px ${style.label}`;
    context.fillText(kind.replaceAll("-", " ").toUpperCase(), size.x / 2, below + 8 * unit);
};
