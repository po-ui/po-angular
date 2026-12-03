/**
 * Parser seguro de tags de formatação (`<b>`, `<strong>`, `<i>`, `<em>`, `<u>`).
 * Não utiliza `innerHTML`. Tags fora da whitelist são removidas (proteção XSS).
 *
 * Quando a tag `br` é permitida, as quebras `\n` e `<br>` (também `<br/>`, `<br />` e em maiúsculas, sem atributos)
 * geram fragmentos com `lineBreak: true`. Um `<br>` com atributos é removido.
 */

/** Fragmento de texto com flags de formatação. */
export interface PoTextFragment {
  text: string;
  bold: boolean;
  italic: boolean;
  underline: boolean;
  /** Indica que o fragmento representa uma quebra de linha (sem texto). */
  lineBreak?: boolean;
}

/** Tags de formatação suportadas. */
export type PoFormattingTag = 'b' | 'i' | 'u' | 'strong' | 'em' | 'br';

const TAG_NORMALIZE_MAP: Record<string, string> = { strong: 'b', em: 'i' };
const BREAK_TAG_REGEX = /^<br\s*\/?>$/i;
const LINE_BREAK_REGEX = /\r\n|\r|\n/;
const TAG_REGEX = /<(\/?)(\w+)(?:\s[^>]*)?\/?>/gi;

interface TagCounters {
  b: number;
  i: number;
  u: number;
}

function sanitizeContent(input: string, allowedTags: Array<PoFormattingTag>): string {
  return input.replace(TAG_REGEX, (match, closing, tagName) => {
    const normalized = tagName.toLowerCase();
    if (normalized === 'br') {
      return allowedTags.includes('br') && !closing && BREAK_TAG_REGEX.test(match) ? '\n' : '';
    }
    if (allowedTags.includes(normalized)) {
      const output = TAG_NORMALIZE_MAP[normalized] || normalized;
      return closing ? `</${output}>` : `<${output}>`;
    }
    return '';
  });
}

/**
 * Faz o parsing seguro de uma string com tags de formatação.
 *
 * O consumidor declara quais tags aceita via `allowedTags` (obrigatório).
 * Tags não listadas são removidas. Tags aninhadas são suportadas.
 *
 * @param content String com possíveis tags de formatação.
 * @param allowedTags Tags permitidas pelo consumidor.
 */
export function parseSafeText(content: string, allowedTags: Array<PoFormattingTag>): Array<PoTextFragment> {
  if (!content) {
    return [];
  }

  const sanitized = sanitizeContent(content, allowedTags);
  const fragments: Array<PoTextFragment> = [];
  const counters: TagCounters = { b: 0, i: 0, u: 0 };
  const parts = sanitized.split(/(<\/?[biu]>)/gi);

  for (const part of parts) {
    if (!part) {
      continue;
    }

    const tagMatch = /^<(\/?)([biu])>$/i.exec(part);

    if (tagMatch) {
      const tag = tagMatch[2].toLowerCase();
      if (tagMatch[1] === '/') {
        counters[tag] = Math.max(0, counters[tag] - 1);
      } else {
        counters[tag]++;
      }
    } else {
      const segments = allowedTags.includes('br') ? part.split(LINE_BREAK_REGEX) : [part];
      segments.forEach((segment, index) => {
        if (index > 0) {
          fragments.push({ text: '', bold: false, italic: false, underline: false, lineBreak: true });
        }
        if (segment) {
          fragments.push({
            text: segment,
            bold: counters.b > 0,
            italic: counters.i > 0,
            underline: counters.u > 0
          });
        }
      });
    }
  }

  return fragments;
}

const HELP_BREAK_REGEX = /<br\s*\/?>|\r\n|\r|\n/gi;

/**
 * Divide um texto em linhas usando `\n` ou `<br>` (também `<br/>`, `<br />` e em maiúsculas, sem atributos).
 *
 * As quebras no início e no fim do texto são descartadas (não geram linhas vazias nas extremidades). As quebras
 * internas são preservadas, inclusive as consecutivas, que geram linhas em branco entre os trechos.
 *
 * Nenhuma outra tag é interpretada: o restante do conteúdo permanece como texto puro, para ser exibido via
 * interpolação (sem `innerHTML`).
 *
 * @param content Texto que pode conter quebras de linha.
 */
export function splitLineBreaks(content: string): Array<string> {
  if (!content) {
    return [];
  }

  const lines = content.split(HELP_BREAK_REGEX);
  let start = 0;
  let end = lines.length;

  while (start < end && !lines[start].trim()) {
    start++;
  }
  while (end > start && !lines[end - 1].trim()) {
    end--;
  }

  return lines.slice(start, end);
}
