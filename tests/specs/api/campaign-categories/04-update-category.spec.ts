import { test, expect, json, createCategory } from '../../../fixtures/api.fixture';

// ============================================================
//  API – تصنيفات الحملات: PUT /campaign-category/{id}
//  تعديل الاسم والوصف ➜ بيظهروا في التفاصيل
// ============================================================
test.describe('API – Campaign categories @api', () => {

    test('update a category', async ({ api }) => {
        const category = await createCategory(api);
        const name = `${category.name} edited`;

        const res = await api.put(`/campaign-category/${category.id}`, { name, description: 'Edited description' }, { label: 'PUT category' });
        expect(res.status()).toBe(200);

        const data = (await json(await api.get(`/campaign-category/${category.id}`, { label: 'GET category after update' }))).data;
        expect(data.name).toBe(name);
        expect(data.description).toBe('Edited description');
    });
});
