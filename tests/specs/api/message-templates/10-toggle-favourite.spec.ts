import { test, expect, json, approvedTestTemplates, listTemplates } from '../../../fixtures/api.fixture';

// ============================================================
//  API – قوالب الرسائل: PUT /message-templates/{id} (المفضلة)
//  التوجل بيقلب is_fav وبيظهر في filter[is_fav]=1، والتوجل التاني بيرجّعه
// ============================================================
test.describe('API – Message templates @api', () => {

    test('toggle favourite on and off', async ({ api }) => {
        const [t] = await approvedTestTemplates(api);
        test.skip(!t, 'No approved test template');
        const toggle = async () => {
            const res = await api.put(`/message-templates/${t.id}`, undefined, { label: 'PUT toggle favourite' });
            expect(res.status()).toBe(200);
            return (await json(res)).data?.is_fav;
        };

        try {
            expect(await toggle(), 'is_fav did not flip').toBe(!t.is_fav);
            const favs = (await listTemplates(api, { 'filter[is_fav]': 1 })).map((x) => x.id);
            if (t.is_fav) expect(favs).not.toContain(t.id);
            else expect(favs, 'Template not in filter[is_fav]=1').toContain(t.id);
        } finally {
            // نرجّع المفضلة زي ما كانت
            const now = (await json(await api.get(`/message-templates/${t.id}`, { label: 'GET template' }))).data.is_fav;
            if (now !== t.is_fav) await toggle();
        }
        expect((await json(await api.get(`/message-templates/${t.id}`, { label: 'GET template' }))).data.is_fav).toBe(t.is_fav);
    });
});
