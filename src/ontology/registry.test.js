import { expect, test } from 'vitest';
import { REGISTRY } from './registry';

test.each(REGISTRY.map((e) => [e.slug, e.module]))('%s is internally consistent', (_, module) => {
    const { default: data, classById, GROUP_COLORS } = module;
    const propertyIds = data.properties.map((p) => p.id);

    expect(new Set(data.classes.map((c) => c.id)).size).toBe(data.classes.length);
    expect(new Set(propertyIds).size).toBe(propertyIds.length);
    data.classes.forEach((c) => {
        expect(GROUP_COLORS).toHaveProperty([c.group]);
        if (c.subClassOf) expect(classById).toHaveProperty(c.subClassOf);
    });
    data.properties.forEach((p) => {
        expect(classById).toHaveProperty(p.domain);
        if (p.kind === 'object') expect(classById).toHaveProperty(p.range);
        (p.chain ?? []).forEach((id) => expect(propertyIds).toContain(id));
    });
});

test('close matches point at real strategy classes', () => {
    const strategy = REGISTRY.find((e) => e.slug === 'strategy').module;
    const business = REGISTRY.find((e) => e.slug === 'business-model').module.default;
    business.classes.flatMap((c) => c.closeMatch ?? []).forEach((iri) => {
        const [base, id] = iri.split('#');
        expect(base).toBe(strategy.default.iri);
        expect(strategy.classById).toHaveProperty(id);
    });
    expect(business.canvas).toHaveLength(9);
});
