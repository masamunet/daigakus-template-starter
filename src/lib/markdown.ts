import { marked } from 'marked';
import sanitizeHtml from 'sanitize-html';

// 厳格な許可リスト方式。raw HTML・画像・iframe・style・イベント属性は全て除去する。
// リンクは http/https/mailto/tel のみ（javascript: 等は href ごと除去）。
const OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: ['p', 'br', 'strong', 'em', 'del', 'ul', 'ol', 'li', 'a', 'h3', 'h4', 'blockquote', 'code', 'pre', 'hr'],
  allowedAttributes: { a: ['href', 'title', 'rel'] },
  allowedSchemes: ['http', 'https', 'mailto', 'tel'],
  allowedSchemesAppliedToAttributes: ['href'],
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  transformTags: { a: sanitizeHtml.simpleTransform('a', { rel: 'noopener noreferrer nofollow' }) },
};

export function renderMarkdown(src: string | undefined): string {
  if (!src) return '';
  const html = marked.parse(src, { async: false, gfm: true, breaks: true }) as string;
  return sanitizeHtml(html, OPTIONS);
}
