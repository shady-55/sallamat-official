import fs from 'fs';
import path from 'path';
import { test as base, expect } from '@playwright/test';
import { SallamatApi, getApiToken, json } from '../utils/apiClient';

/**
 * Fixture لتستات الـ API (tests/specs/api):
 *  - api        ➜ client بـ bearer token (login واحد بس لكل الرن – شوف tests/utils/apiClient.ts)
 *  - tempGroup  ➜ مجموعة عملاء جديدة باسم تست فريد، بتتعمل بالـ API وبتتمسح بعد التيست
 *  - tempAd     ➜ إعلان تست مقفول (Auto Ad API …) بيتمسح بعد التيست
 *
 * أي مجموعة التيست يعملها بـ createGroup() بتتمسح لوحدها بعد التيست (والـ cleanup reporter
 * بيلم أي حاجة فاضلة، لأن الاسم ماشي على نمط "Auto Group … <timestamp>").
 *
 * الاستخدام:
 *   test('...', async ({ api }) => { ... })
 *   test('...', async ({ api, tempGroup }) => { ... })
 */
export type ApiGroup = { id: number; name: string };

/** اسم مجموعة فريد يلمّه الـ cleanup: "Auto Group API 4821 1797…" */
export const apiGroupName = () => `Auto Group API ${Math.floor(1000 + Math.random() * 9000)} ${Date.now()}`;

/** POST /customer-groups ➜ { id, name } + تسجيله للمسح بعد التيست */
export async function createGroup(api: SallamatApi, name = apiGroupName(), customers?: number[]): Promise<ApiGroup> {
    const res = await api.post('/customer-groups', customers ? { name, customers } : { name }, { label: 'POST create group' });
    expect(res.status(), `Couldn't create test group "${name}"`).toBe(200);
    // الـ create response مفيهوش id (بيرجّع name و merchant_id بس) ➜ بنجيبه بالبحث بالاسم
    const id = await findGroupId(api, name);
    expect(id, `Created group "${name}" not found in the list`).toBeTruthy();
    api.createdGroupIds.add(id!);
    return { id: id!, name };
}

/**
 * id المجموعة اللي اسمها بالظبط كده.
 * 🐞 filter[name] بيرجّع 0 لو النص فيه مسافة (شوف 07-filter-name-with-space) ➜ بندوّر بآخر كلمة (الـ timestamp)
 *    وبعدين بنطابق الاسم كامل.
 */
export async function findGroupId(api: SallamatApi, name: string): Promise<number | undefined> {
    const lastWord = name.trim().split(/\s+/).pop()!;
    const res = await api.get('/customer-groups', { params: { 'filter[name]': lastWord, paginate: 50 }, label: 'GET find group' });
    expect(res.status()).toBe(200);
    const rows: Array<{ id: number; name: string }> = (await json(res)).data?.data ?? [];
    return rows.find((g) => g.name === name)?.id;
}

// ======================== العملاء ========================
/** IDs أول n عملاء في الأكونت (أحدث الأول) */
export async function customerIds(api: SallamatApi, n: number): Promise<number[]> {
    const res = await api.get('/customers', { params: { paginate: n }, label: 'GET customers' });
    expect(res.status()).toBe(200);
    const ids: number[] = (await json(res)).data.data.map((c: { id: number }) => c.id);
    expect(ids.length, `Account has fewer than ${n} customers`).toBe(n);
    return ids;
}

/** id أول عميل في الأكونت */
export async function firstCustomerId(api: SallamatApi): Promise<number> {
    return (await customerIds(api, 1))[0];
}

// ======================== ويدجت واتساب / إلغاء الاشتراك ========================
/**
 * إعدادات حقيقية للمتجر (واحدة لكل تاجر) ➜ أي spec بيغيّرها لازم يرجّعها زي ما كانت في finally.
 */
export type ApiWidget = Record<string, any>;

const WIDGET_FIELDS = ['is_active', 'whatsapp_phone', 'icon_position', 'icon_logo', 'icon_size', 'icon_pending',
    'background_color_header', 'text_header', 'welcome_message', 'default_message', 'show_chat', 'open_chat', 'after_open_chat_seconds'];

/** GET /whatsapp-widget ➜ الويدجت (الـ API بيرجّعها جوه array) */
export async function getWidget(api: SallamatApi, label = 'GET widget'): Promise<ApiWidget> {
    const res = await api.get('/whatsapp-widget', { label });
    expect(res.status()).toBe(200);
    const data = (await json(res)).data;
    const widget = Array.isArray(data) ? data[0] : data;
    expect(widget, 'Account has no WhatsApp widget').toBeTruthy();
    return widget;
}

/** body الـ POST /whatsapp-widget من ويدجت موجودة (booleans ➜ 0/1) + أي تعديلات */
export function widgetPayload(widget: ApiWidget, overrides: Record<string, unknown> = {}): Record<string, unknown> {
    const body: Record<string, unknown> = {};
    for (const k of WIDGET_FIELDS) {
        const v = widget[k];
        if (v === null || v === undefined) continue;
        body[k] = typeof v === 'boolean' ? Number(v) : v;
    }
    return { ...body, ...overrides };
}

/** GET /unsubscribe-settings ➜ الإعدادات */
export async function getUnsubscribe(api: SallamatApi, label = 'GET unsubscribe settings'): Promise<Record<string, any>> {
    const res = await api.get('/unsubscribe-settings', { label });
    expect(res.status()).toBe(200);
    return (await json(res)).data ?? {};
}

/** يرجّع إعدادات إلغاء الاشتراك زي ما كانت بالظبط */
export async function restoreUnsubscribe(api: SallamatApi, original: Record<string, any>) {
    const body = (active: boolean) => ({
        is_active: active,
        unsubscribe_text: original.unsubscribe_text ?? null,
        keywords_unsubscribe: original.keywords_unsubscribe ?? null,
        confirmation_message: original.confirmation_message ?? null,
    });
    let res = await api.post('/unsubscribe-settings', body(Boolean(original.is_active)), { label: 'POST restore unsubscribe settings' });
    if (res.status() === 422 && original.is_active) {
        // الأصل كان مفعّل من غير كلمة مفتاحية (الـ POST بيرفضه) ➜ نحفظه مقفول ونفعّله بالتوجل
        res = await api.post('/unsubscribe-settings', body(false), { label: 'POST restore unsubscribe settings (inactive)' });
        if (res.ok()) res = await api.put('/unsubscribe-settings/toggle', undefined, { label: 'PUT restore unsubscribe (toggle on)' });
    }
    expect(res.status(), 'Couldn\'t restore the unsubscribe settings').toBe(200);
}

// ======================== القوالب ========================
/**
 * الأكونت على قناة Meta الرسمية: القالب الجديد بيتبعت لـ Meta "قيد المراجعة"،
 * والـ API بيرفض مسحه وهو في الحالة دي (422). فـ:
 *  - تستات الإنشاء بتعمل قالب "Auto Template API …" ويفضل لحد ما Meta تعتمده
 *  - تستات المسح/التعديل/التكرار بتشتغل على قوالب تستات معتمدة بس (اسمها بيبدأ بـ "Auto Template")
 *    ➜ مفيش قالب حقيقي بيتلمس
 */
export type ApiTemplate = {
    id: number; name: string; content: string; status: string; meta_status: string;
    category: string; header_type: string; is_fav: boolean; is_editable: boolean; created_at: string;
};

export const TEST_TEMPLATE_PREFIX = 'Auto Template';

/** اسم قالب تست فريد: "Auto Template API 1797… 4821" */
export const apiTemplateName = () => `${TEST_TEMPLATE_PREFIX} API ${Date.now()} ${Math.floor(1000 + Math.random() * 9000)}`;

/** كل القوالب (صفحة واحدة كبيرة) */
export async function listTemplates(api: SallamatApi, params: Record<string, string | number> = {}): Promise<ApiTemplate[]> {
    const res = await api.get('/message-templates', { params: { paginate: 500, ...params }, label: 'GET templates' });
    expect(res.status()).toBe(200);
    return (await json(res)).data.data;
}

/** قوالب تستات معتمدة (بترتيب عشوائي عشان الـ workers المتوازية متختارش نفس القالب) */
export async function approvedTestTemplates(api: SallamatApi): Promise<ApiTemplate[]> {
    const rows = (await listTemplates(api)).filter((t) => t.name.startsWith(TEST_TEMPLATE_PREFIX) && t.meta_status === 'APPROVED');
    return rows.sort(() => Math.random() - 0.5);
}

/** POST /message-templates (multipart) – قالب نصي تسويقي عربي */
export function createTemplateRequest(api: SallamatApi, fields: Record<string, string> = {}, label = 'POST create template') {
    return api.post('/message-templates', undefined, {
        label,
        multipart: {
            name: apiTemplateName(),
            content: 'Automated API template body',
            category: 'marketing',
            language: 'ar',
            header_type: 'none',
            ...fields,
        },
    });
}

// ======================== الإعلانات ========================
/**
 * إعلانات التستات: main_title = "Auto Ad API …" وبتتعمل مقفولة (is_active=0) عشان متظهرش في المتجر،
 * وبتتمسح بعد التيست (createdAdIds). الحد الأقصى 4 إعلانات شغالة في نفس الوقت.
 */
export type ApiAd = { id: number; main_title: string; is_active: boolean | number; [k: string]: unknown };

export const apiAdTitle = () => `Auto Ad API ${Date.now()} ${Math.floor(1000 + Math.random() * 9000)}`;

const AD_IMAGE = path.resolve('tests/assets/ad-image.png');

/** الحقول المطلوبة كلها (multipart) – أي حقل ممكن يتغيّر أو يتشال بـ overrides (undefined = يتشال) */
export function adFields(overrides: Record<string, string | number | undefined> = {}) {
    const base: Record<string, string | number | { name: string; mimeType: string; buffer: Buffer }> = {
        photo: { name: 'ad-image.png', mimeType: 'image/png', buffer: fs.readFileSync(AD_IMAGE) },
        template: 'default',
        trigger_type_appear: 'scroll',
        position: 'bottom-left',
        first_title: 'Automated first title',
        second_title: 'Automated second title',
        has_coupon: 0,
        button_text: 'Automated button',
        device_type: 'both',
        audience_type: 'both',
        after_scrolling: 50,
        stop_after_seconds: 10,
        stop_after_limit: 3,
        is_active: 0,
        page_selection: 'all',
        bg_color: '#FFFFFF',
        btn_bg_color: '#25D366',
        btn_text_color: '#FFFFFF',
        title_color: '#111111',
        main_text_color: '#333333',
        main_title: apiAdTitle(),
        sub_title: 'Automated sub title',
    };
    for (const [k, v] of Object.entries(overrides)) {
        if (v === undefined) delete base[k];
        else base[k] = v;
    }
    return base;
}

/** كل الإعلانات (GET /ads-settings – مش paginated) */
export async function listAds(api: SallamatApi, search?: string): Promise<ApiAd[]> {
    const res = await api.get('/ads-settings', { params: { search }, label: search ? 'GET ads (search)' : 'GET ads' });
    expect(res.status()).toBe(200);
    return (await json(res)).data;
}

/** POST /ads-settings ➜ الإعلان (بالـ id) + تسجيله للمسح بعد التيست */
export async function createAd(api: SallamatApi, overrides: Record<string, string | number | undefined> = {}): Promise<ApiAd> {
    const fields = adFields(overrides);
    const res = await api.post('/ads-settings', undefined, { label: 'POST create ad', multipart: fields });
    expect(res.status(), 'Couldn\'t create test ad').toBe(200);
    const body = await json(res);
    let id = Number(body?.data?.id);
    if (!id) id = (await listAds(api)).find((a) => a.main_title === fields.main_title)?.id ?? 0;
    expect(id, `Created ad "${fields.main_title}" not found`).toBeGreaterThan(0);
    api.createdAdIds.add(id);
    return { ...(body?.data ?? {}), id, main_title: String(fields.main_title), is_active: Number(fields.is_active) };
}

type Fixtures = {
    api: SallamatApi;
    tempGroup: ApiGroup;
    tempAd: ApiAd;
};

type WorkerFixtures = {
    apiToken: string;
};

export const test = base.extend<Fixtures, WorkerFixtures>({

    apiToken: [async ({}, use) => {
        await use(await getApiToken());
    }, { scope: 'worker' }],

    api: async ({ request, apiToken }, use) => {
        const api = new SallamatApi(request, apiToken);
        await use(api);

        // تنضيف: أي مجموعة التيست عملها ولسه موجودة (404 = التيست مسحها خلاص)
        for (const id of api.createdGroupIds) {
            const status = await api.quietDelete(`/customer-groups/${id}`);
            if (status !== 200 && status !== 404) console.log(`⚠️  Cleanup: couldn't delete group ${id} (${status})`);
        }
        for (const id of api.createdAdIds) {
            const status = await api.quietDelete(`/ads-settings/${id}`);
            if (status !== 200 && status !== 404) console.log(`⚠️  Cleanup: couldn't delete ad ${id} (${status})`);
        }
    },

    tempGroup: async ({ api }, use) => {
        await use(await createGroup(api));
    },

    tempAd: async ({ api }, use) => {
        await use(await createAd(api));
    },
});

export { expect, json };
