import { test, expect, createCategory, listCategories } from '../../../fixtures/api.fixture';

// ============================================================
//  API – تصنيفات الحملات: GET /campaign-category
//  الليست فيها التصنيفات وكل تصنيف معاه الحملات بتاعته (campaigns[])
// ============================================================
test.describe('API – Campaign categories @api', () => {

    test('list categories', async ({ api }) => {
        const category = await createCategory(api);

        const rows = await listCategories(api);
        const found = rows.find((c) => c.id === category.id);
        expect(found, 'New category is missing from the list').toBeTruthy();
        expect(found!.name).toBe(category.name);
        for (const c of rows) expect(Array.isArray(c.campaigns), `Category ${c.id} has no campaigns array`).toBe(true);
    });
});
