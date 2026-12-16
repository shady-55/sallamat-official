import { test, expect, json, testCustomer } from '../../../fixtures/api.fixture';

// ============================================================
//  API – العملاء: POST /customers/block + PUT /customers/unblock/{id}
//  حظر عميل التست برقمه ➜ بيظهر في البلاك ليست، وفك الحظر ➜ بيرجع عادي.
//  بيشتغل على عميل تست (Auto Customer …) مش عميل حقيقي، وبيرجّعه زي ما كان في finally.
// ============================================================
test.describe('API – Customers @api', () => {

    test('block a customer by mobile then unblock', async ({ api }) => {
        const customer = await testCustomer(api);
        expect(customer.is_blacklist, 'Test customer is already blacklisted').toBe(false);
        const isBlacklisted = async (label: string) =>
            (await json(await api.get(`/customers/${customer.id}`, { label }))).data.is_blacklist as boolean;

        try {
            const block = await api.post('/customers/block',
                { mobile: customer.mobile, mobile_code: customer.mobile_code.replace('+', '') },
                { label: 'POST block customer' });
            expect(block.status()).toBe(200);
            expect(await isBlacklisted('GET customer after block'), 'Customer is not blacklisted after block').toBe(true);

            const unblock = await api.put(`/customers/unblock/${customer.id}`, undefined, { label: 'PUT unblock customer' });
            expect(unblock.status()).toBe(200);
            expect(await isBlacklisted('GET customer after unblock'), 'Customer is still blacklisted after unblock').toBe(false);
        } finally {
            if (await isBlacklisted('GET customer (restore check)')) await api.put(`/customers/unblock/${customer.id}`, undefined, { label: 'PUT restore (unblock)' });
        }
    });
});
