import { forceCollide, forceLink, forceManyBody, forceSimulation, forceX, forceY } from 'd3-force';

const W = 1200, H = 520;

/** Places a graph's nodes while the site builds: main groups in rows, supporting groups down the right. */
export function arrange(data, { cascadeGroups, supportingGroups }) {
    const nodes = data.nodes.map((n) => ({ ...n }));
    const supports = (n) => supportingGroups.includes(n.group);
    const rowY = (n) => (supports(n) ? H / 2 : (cascadeGroups.indexOf(n.group) * H) / (cascadeGroups.length - 1));
    const columnX = (n) => (supports(n) ? W * 0.92 : W * 0.42);

    Object.values(Object.groupBy(nodes, (n) => n.group)).forEach((group) => group.forEach((n, i) => {
        const offset = i - (group.length - 1) / 2;
        n.x = columnX(n) + (supports(n) ? 0 : offset * 135);
        n.y = rowY(n) + (supports(n) ? offset * 90 : 0);
    }));

    forceSimulation(nodes)
        .force('link', forceLink(data.links.map((l) => ({ ...l }))).id((n) => n.id).distance(140).strength(0.15))
        .force('charge', forceManyBody().strength(-380))
        .force('collide', forceCollide(66).iterations(3))
        .force('y', forceY(rowY).strength((n) => (supports(n) ? 0.05 : 0.8)))
        .force('x', forceX(columnX).strength((n) => (supports(n) ? 0.7 : 0.035)))
        .stop()
        .tick(400);

    return { ...data, nodes: nodes.map(({ id, label, group, x, y }) => ({ id, label, group, x: Math.round(x), y: Math.round(y) })) };
}
