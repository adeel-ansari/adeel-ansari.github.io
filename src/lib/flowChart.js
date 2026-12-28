import { renderMermaidSVG } from 'beautiful-mermaid';

const ROOM = 'OO '; // Added to each label during layout, to leave space for its marker.
const round = (n) => Math.round(n * 10) / 10;
const attributes = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));

// A line through the points, with rounded corners.
function path(points, radius = 9) {
    const towards = ([x, y], [tx, ty]) => {
        const length = Math.hypot(tx - x, ty - y) || 1;
        const r = Math.min(radius, length / 2) / length;
        return `${round(x + (tx - x) * r)},${round(y + (ty - y) * r)}`;
    };
    const corners = points.slice(1, -1).map((p, i) => `L${towards(p, points[i])} Q${p.map(round)} ${towards(p, points[i + 2])}`);
    return `M${points[0].map(round)} ${corners.join(' ')} L${points.at(-1).map(round)}`;
}

/**
 * Draws a Mermaid flow chart in the style of the site's graphs. Mermaid's text
 * and layout are kept; only the drawing is ours. {Decisions} get a diamond, and
 * :::conflict, :::question or :::fine lights up a node and the lines into it.
 */
export function drawFlowChart(chart, direction) {
    const decisions = new Set([...chart.matchAll(/(\w+)\{[^}]+\}/g)].map((m) => m[1]));
    const tones = Object.fromEntries([...chart.matchAll(/(\w+)[[({][^\])}]+[\])}]:::(\w+)/g)].map((m) => [m[1], m[2]]));
    decisions.forEach((id) => { tones[id] ??= 'decision'; });

    const text = chart.trim().split('\n').map((line) => line.trim()).join('\n')
        .replace(/^flowchart \w+/, `flowchart ${direction}`)
        .replace(/:::\w+/g, '')
        .replace(/(\w+)[[({]([^\])}]+)[\])}]/g, `$1(${ROOM}$2)`);
    const svg = renderMermaidSVG(text, { padding: 0, nodeSpacing: 20, layerSpacing: direction === 'LR' ? 40 : 34 });

    const nodes = [...svg.matchAll(/<g class="node"([^>]*)>\s*<rect([^>]*)>/g)].map(([, g, rect]) => {
        const { x, y, width, height } = attributes(rect);
        return { id: attributes(g)['data-id'], label: attributes(g)['data-label'].slice(ROOM.length), x: +x, y: +y, w: +width, h: +height };
    });
    const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
    const lines = [...svg.matchAll(/<polyline class="edge"([^>]*)>/g)].map(([, tag]) => {
        const { points, 'data-from': from, 'data-to': to } = attributes(tag);
        return { from, to, points: points.split(' ').map((p) => p.split(',').map(Number)) };
    });

    // Left to right, a longer line label pushes its box out of line. Line up the
    // end boxes that nearly share a column, and stretch their lines to match.
    if (direction === 'LR') {
        const ends = nodes.filter((n) => !lines.some((l) => l.from === n.id));
        const column = Object.fromEntries(ends.map((n) => [n.id, Math.max(...ends.filter((e) => Math.abs(e.x - n.x) < 60).map((e) => e.x))]));
        lines.filter((l) => l.to in column).forEach((l) => { l.points.at(-1)[0] += column[l.to] - byId[l.to].x; });
        ends.forEach((n) => { n.x = column[n.id]; });
    }
    const tone = (id) => (tones[id] && !decisions.has(id) ? ` flow-tone--${tones[id]}` : '');

    const edges = lines.map(({ to, points: line }) => {
        const [[ax, ay], [bx, by]] = line.slice(-2);
        const angle = round((Math.atan2(by - ay, bx - ax) * 180) / Math.PI);
        return `<g class="flow-edge${tone(to)}"><path d="${path(line)}"/><path class="flow-arrow" d="M-7,-4 L-1,0 L-7,4" transform="translate(${round(bx)},${round(by)}) rotate(${angle})"/></g>`;
    });
    const labels = [...svg.matchAll(/<g class="edge-label"([^>]*)>\s*<rect[^>]*>\s*<text([^>]*)>([^<]*)</g)].map(([, g, tag, label]) => {
        const { x, y } = attributes(tag);
        return `<text class="flow-label${tone(attributes(g)['data-to'])}" x="${round(+x)}" y="${round(+y + 4)}">${label}</text>`;
    });
    const boxes = nodes.map(({ id, label, x, y, w, h }) => {
        const [cx, cy] = [round(x + 20), round(y + h / 2)];
        const mark = (r, name) => (decisions.has(id)
            ? `<path class="${name}" d="M${cx},${cy - r} l${r},${r} l-${r},${r} l-${r},-${r}z"/>`
            : `<circle class="${name}" cx="${cx}" cy="${cy}" r="${r}"/>`);
        return `<g class="flow-node${tones[id] ? ` flow-tone--${tones[id]} is-on` : ''}">`
            + `<rect x="${round(x)}" y="${round(y)}" width="${round(w)}" height="${round(h)}" rx="${round(h / 2)}"/>`
            + `${mark(decisions.has(id) ? 12 : 10, 'flow-halo')}${mark(decisions.has(id) ? 7 : 5.5, 'flow-mark')}`
            + `<text x="${cx + 15}" y="${cy + 4.5}">${label}</text></g>`;
    });

    if (!nodes.length || nodes.some((n) => Number.isNaN(n.x))) throw new Error(`This flow chart couldn't be drawn:\n${chart}`);
    const left = Math.min(...nodes.map((n) => n.x)) - 2, top = Math.min(...nodes.map((n) => n.y)) - 2;
    const width = round(Math.max(...nodes.map((n) => n.x + n.w)) + 2 - left), height = round(Math.max(...nodes.map((n) => n.y + n.h)) + 2 - top);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${round(left)} ${round(top)} ${width} ${height}" width="${width}" height="${height}">${edges.join('')}${labels.join('')}${boxes.join('')}</svg>`;
}
