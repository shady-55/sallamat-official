import { test, expect, json, createCategory } from '../../../fixtures/api.fixture';

// ============================================================
//  API – تصنيفات الحملات: POST /campaign-category + GET /campaign-category/{id}
//  التصنيف الجديد بيتحفظ بالاسم والوصف ومن غير حملات
// ============================================================
test.describe('API – Campaign categories @api', () => {

    test('create a category', async ({ api }) => {
        const category = await createCategory(api);

        const res = await api.get(`/campaign-category/${category.id}`, { label: 'GET category' });
        expect(res.status()).toBe(200);
        const data = (await json(res)).data;
        expect(data.name).toBe(category.name);
        expect(data.description).toBe(category.description);
        expect(data.campaigns).toEqual([]);
    });
});
