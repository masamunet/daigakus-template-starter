// content.json の読み込みと、ページで使う値の準備。
// ビルド時に DAIGAKUS_CONTENT（content.json のパス）を読み、template.json と標準セクションで検証する。
// 検証に失敗したら throw してビルドを止める（壊れたサイトを公開しないため。審査のテストビルドも同じ動き）。
import { loadContentFromEnv, validateContentAgainstManifest } from '@daigakus/shared/content-loader';
import { parseSiteContent, pinnedPost, resolveCtaButtons, RESERVED_MODULE_SLUGS, BANNER_MODULES, type SiteContent } from '@daigakus/shared/site';
import { templateManifestSchema, type ContentModule } from '@daigakus/shared/template';
import { createContract2Extras } from '@daigakus/shared/render';
import { noticeBannerHtml } from '@daigakus/shared/module-widgets';
import manifestJson from '../../template.json';

const manifest = templateManifestSchema.parse(manifestJson);
const doc = loadContentFromEnv();

if (doc.template.id !== manifest.id) {
  throw new Error(`content.json is for template "${doc.template.id}" but this template is "${manifest.id}"`);
}
const validated = validateContentAgainstManifest(doc, manifest);
if (!validated.ok) {
  throw new Error(`content.json does not satisfy template.json (${manifest.id}@${manifest.version}):\n${validated.message}`);
}

// ---- デザイン設定（template.json の schema。テンプレートごとに自由に決める） ----
// template.json を変えたら、この型も合わせて直す。
interface DesignData {
  design: { theme?: 'light' | 'warm' | 'cool'; show_main_image?: boolean };
  features?: { items?: { title?: string; text?: string; image?: string }[] };
}
const design = validated.data as unknown as DesignData;

export const theme = design.design.theme ?? 'light';
export const showMainImage = design.design.show_main_image !== false;
/** トップの「特長」（タイトルが空の行は捨てる） */
export const features = (design.features?.items ?? []).filter(
  (f): f is { title: string; text?: string; image?: string } => typeof f?.title === 'string' && f.title.trim() !== '',
);

// ---- 標準セクション（全テンプレート共通。テナントが管理画面の「基本情報」などで入力する） ----
export const tenant = doc.tenant;
/** parseSiteContent で検証・既定値の補完をした標準セクション */
export const site: SiteContent = parseSiteContent(doc);

export const KIND_LABELS = { company: '会社概要', store: '店舗情報', individual: '事業者情報', other: '概要' } as const;
export const aboutLabel: string = KIND_LABELS[site.profile.kind] ?? KIND_LABELS.other;

/** お知らせ（新しい順） */
export const posts = [...(site.news.posts ?? [])].sort((a, b) => b.date.localeCompare(a.date));
export const faqItems = site.faq.items ?? [];
export const hasFaq = faqItems.length > 0;
export const contactEnabled = site.contact.enabled === true;

/** 行動ボタン（最大 2 個。使えないボタンは除いて代替済み） */
export const ctaButtons = resolveCtaButtons(site);
export const ctaNote: string | undefined = site.cta.note?.trim() || undefined;

/** ビルド日の基準（DAIGAKUS_BUILD_DATE=YYYY-MM-DD で固定できる） */
const buildDateEnv = process.env.DAIGAKUS_BUILD_DATE;
const buildNow = buildDateEnv && /^\d{4}-\d{2}-\d{2}$/.test(buildDateEnv) ? new Date(`${buildDateEnv}T00:00:00+09:00`) : new Date();
/** トップ上部に出す重要なお知らせ（ピン留めの最新 1 件。30 日を過ぎたら出さない） */
export const pinned = pinnedPost(site, buildNow);

// ---- モジュール（メニュー・商品など。テナントが追加・削除する） ----
export const modules: ContentModule[] = doc.modules ?? [];
/** 全ページの上部に出す一時的なお知らせ（notice モジュール。無ければ空文字） */
export const noticeBanner = noticeBannerHtml(modules);
/** 専用デザインを持つモジュールの id（template.json の modules） */
export const dedicatedModules: readonly string[] = manifest.modules ?? [];
const reserved = new Set<string>([...RESERVED_MODULE_SLUGS, ...BANNER_MODULES]);
/** ページとナビに出すモジュール（標準ページと URL が衝突するもの・重複は除く） */
export const pageModules: ContentModule[] = modules.filter(
  (m, i) => /^[a-z0-9-]+$/.test(m.id) && !reserved.has(m.id) && modules.findIndex((x) => x.id === m.id) === i,
);

// ---- 便利関数 ----

/** image フィールドの値（media_id）から画像を引く。無ければ undefined */
export function media(id: string | undefined): { src: string; width?: number; height?: number; alt: string } | undefined {
  if (!id) return undefined;
  const m = doc.media[id];
  return m ? { ...m, alt: m.alt ?? '' } : undefined;
}

/** http/https 以外（javascript: 等）は null。入力された URL は必ずこれを通してから href に使う */
export function safeHttpUrl(url: string | undefined): string | null {
  if (!url) return null;
  try {
    const u = new URL(url);
    return u.protocol === 'http:' || u.protocol === 'https:' ? u.href : null;
  } catch {
    return null;
  }
}

export function telHref(tel: string | undefined): string | null {
  const digits = tel?.replace(/[^\d+]/g, '');
  return digits ? `tel:${digits}` : null;
}

export function mailHref(email: string | undefined): string | null {
  return email && /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(email) ? `mailto:${email}` : null;
}

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return `${y}年${m}月${d}日`;
}

/** 最初の段落だけ（トップの紹介文の抜粋用） */
export function firstParagraph(md: string | undefined): string {
  return (md ?? '').trim().split(/\n\s*\n/)[0] ?? '';
}

export const socialLinks: { label: string; href: string }[] = (
  [
    ['Instagram', site.links.instagram],
    ['X', site.links.x],
    ['Facebook', site.links.facebook],
    ['LINE', site.links.line],
    ['YouTube', site.links.youtube],
    ['TikTok', site.links.tiktok],
    ...(site.links.others ?? []).map((o) => [o.label, o.url] as const),
  ] as const
)
  .map(([label, url]) => ({ label, href: safeHttpUrl(url) }))
  .filter((l): l is { label: string; href: string } => l.href !== null);

export const legalLinks: { href: string; label: string }[] = [
  ...(site.privacy.enabled ? [{ href: '/legal/privacy/', label: 'プライバシーポリシー' }] : []),
  ...(site.terms.enabled ? [{ href: '/legal/terms/', label: '利用規約' }] : []),
  ...(site.tokushoho.enabled ? [{ href: '/legal/tokushoho/', label: '特定商取引法に基づく表記' }] : []),
];

export const extras = createContract2Extras(doc, site);

export const navItems: { href: string; label: string }[] = [
  { href: '/news/', label: 'お知らせ' },
  { href: '/about/', label: aboutLabel },
  ...pageModules.map((m) => ({ href: `/${m.id}/`, label: m.name })),
  ...extras.extraNavItems,
  ...(hasFaq ? [{ href: '/faq/', label: 'よくある質問' }] : []),
  ...(contactEnabled ? [{ href: '/contact/', label: 'お問い合わせ' }] : []),
];

/** 公開 URL（canonical / OGP / sitemap 用）。primaryHost が無いときは null */
export const siteOrigin: string | null = tenant.primaryHost ? `https://${tenant.primaryHost}` : null;
export const absUrl = (path: string): string | null => (siteOrigin ? `${siteOrigin}${path.startsWith('/') ? path : `/${path}`}` : null);
/** メディアの src を絶対 URL に（R2 の絶対 URL はそのまま） */
export const absMedia = (src: string): string | null => (/^https?:\/\//i.test(src) ? src : absUrl(src));

/** 生成するすべてのページのパス（sitemap.xml 用） */
export const allPagePaths: string[] = [
  '/',
  '/news/',
  '/about/',
  ...(hasFaq ? ['/faq/'] : []),
  ...(contactEnabled ? ['/contact/'] : []),
  ...legalLinks.map((l) => l.href),
  ...pageModules.map((m) => `/${m.id}/`),
  ...extras.extraPagePaths,
];

/** FAQ をカテゴリごとにまとめる（カテゴリは初出順、カテゴリなしは最後に見出しなしで） */
export function faqGroups(): { category: string | null; items: typeof faqItems }[] {
  const order: string[] = [];
  const by = new Map<string, typeof faqItems>();
  const none: typeof faqItems = [];
  for (const it of faqItems) {
    const c = it.category?.trim();
    if (!c) {
      none.push(it);
      continue;
    }
    if (!by.has(c)) {
      by.set(c, []);
      order.push(c);
    }
    by.get(c)!.push(it);
  }
  return [...order.map((c) => ({ category: c as string | null, items: by.get(c)! })), ...(none.length ? [{ category: null, items: none }] : [])];
}
