import { test, expect, json } from '../../../fixtures/api.fixture';

// ============================================================
//  API – مجموعات العملاء: GET /customer-groups?filter[name]=…
//  🐞 البحث باسم فيه مسافة بيرجّع 0 نتايج حتى لو الاسم موجود بالظبط
//     (كلمة واحدة من الاسم بترجّعها عادي) – نفس bug البحث في الـ UI
// ============================================================
test.describe('API – Customer groups @api @bug', () => {
    // بج معروف ➜ المفروض يقع، فمفيش retry (الإعادة بتضيّع وقت ولوجين على الأكونت)
    test.describe.configure({ retries: 0 });

    test('filter groups by a name that contains a space', async ({ api, tempGroup }) => {
        test.info().annotations.push({ type: 'bug', description: 'filter[name] returns 0 results when the value contains a space' });

        const res = await api.get('/customer-groups', { params: { 'filter[name]': tempGroup.name } });
        expect(res.status()).toBe(200);

        const names: string[] = (await json(res)).data.data.map((g: { name: string }) => g.name);
        expect(names, `"${tempGroup.name}" not found when filtering by its full name`).toContain(tempGroup.name);
    });
});
