import { test, expect, json, testCustomer } from '../../../fixtures/api.fixture';

// ============================================================
//  API – العملاء: PUT /customers/update-blacklist/{id}
//  التوجل بيقلب is_blacklist، والمرة التانية بترجّعه (عميل تست، وبيترجّع في finally)
// ============================================================
test.describe('API – Customers @api', () => {

    test('toggle the blacklist flag twice restores it', async ({ api }) => {
        const customer = await testCustomer(api);
        const original = customer.is_blacklist;
        const flag = async (label: string) => (await json(await api.get(`/customers/${customer.id}`, { label }))).data.is_blacklist as boolean;

        try {
            const first = await api.put(`/customers/update-blacklist/${customer.id}`, undefined, { label: 'PUT toggle blacklist' });
            expect(first.status()).toBe(200);
            expect(await flag('GET customer after toggle')).toBe(!original);

            const second = await api.put(`/customers/update-blacklist/${customer.id}`, undefined, { label: 'PUT toggle blacklist back' });
            expect(second.status()).toBe(200);
            expect(await flag('GET customer after toggle back')).toBe(original);
        } finally {
            if (await flag('GET customer (restore check)') !== original) {
                await api.put(`/customers/update-blacklist/${customer.id}`, undefined, { label: 'PUT restore blacklist flag' });
            }
        }
    });
});
