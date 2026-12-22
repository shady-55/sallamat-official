import { test, expect, json, adFields, createAd } from '../../../fixtures/api.fixture';

// ============================================================
//  API – إعدادات الإعلانات: POST /ads-settings (صفحات محددة)
//  page_selection=specific مع pages[0][page_name] و pages[0][page_url] ➜ الصفحات بتتحفظ
// ============================================================
test.describe('API – Ads settings @api', () => {

    test('create ad for specific pages', async ({ api }) => {
        const ad = await createAd(api, {
            page_selection: 'specific',
            'pages[0][page_name]': 'Offers',
            'pages[0][page_url]': 'https://example.com/offers',
            'pages[1][page_name]': 'Cart',
            'pages[1][page_url]': 'https://example.com/cart',
        });

        const show = (await json(await api.get(`/ads-settings/${ad.id}`, { label: 'GET ad' }))).data;
        expect(show.page_selection).toBe('specific');
        const urls = (show.pages ?? []).map((p: { page_url: string }) => p.page_url);
        expect(urls).toEqual(expect.arrayContaining(['https://example.com/offers', 'https://example.com/cart']));
    });
});
