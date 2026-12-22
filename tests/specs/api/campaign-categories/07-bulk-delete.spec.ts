import { test, expect, createCategory, listCategories } from '../../../fixtures/api.fixture';

// ============================================================
//  API – تصنيفات الحملات: DELETE /delete-campaigns-category-list
//  مسح تصنيفات مرة واحدة ➜ GET بيرجّع 404 والتصنيف يختفي من الليست
//  🐞 بيرجّع 200 "تم الحذف بنجاح" والـ GET بيرجّع 404، بس الليست (GET /campaign-category) بيفضل يعرضه
//     فترة بعد المسح (شكلها cache مش بيتمسح مع الـ bulk – المسح الفردي مش بيعمل كده) – Failed لحد ما يتصلح.
// ============================================================
test.describe('API – Campaign categories @api @bug', () => {
    // بج معروف ➜ المفروض يقع، فمفيش retry (الإعادة بتضيّع وقت ولوجين على الأكونت)
    test.describe.configure({ retries: 0 });

    test('bulk delete categories removes them from the list', async ({ api }) => {
        test.info().annotations.push({ type: 'bug', description: 'Bulk-deleted categories return 404 on show but still appear in GET /campaign-category (stale list after bulk delete)' });
        const category = await createCategory(api);

        const res = await api.delete('/delete-campaigns-category-list', { ids: [category.id] }, { label: 'DELETE categories list' });
        expect(res.status()).toBe(200);
        expect((await api.get(`/campaign-category/${category.id}`, { label: 'GET deleted category' })).status()).toBe(404);

        const listed = (await listCategories(api, 'GET categories after bulk delete')).map((c) => c.id);
        expect(listed, 'Bulk-deleted category is still in the categories list').not.toContain(category.id);
    });
});
