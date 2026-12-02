/**
 * Parser seguro de tags de formatação (`<b>`, `<strong>`, `<i>`, `<em>`, `<u>`).
 * Não utiliza `innerHTML`. Tags fora da whitelist são removidas (proteção XSS).
 *
 * Quebras de linha (`\n`, `\r\n` e `<br>`, `<br/>`, `<br />` em qualquer caixa) são convertidas em
 * fragmentos com `lineBreak: true`. Um `<br>` com atributos não é uma quebra de linha.
 */

/** Fragmento de texto com flags de formatação. */
export interface PoTextFragment {
  text: string;
  bold: boolean;
  italic: boolean;
  underline: boolean;
  /** Indica que o fragmento representa uma quebra de linha (o `text` é vazio). */
  lineBreak?: boolean;
}

/** Tags de formatação suportadas. */
export type PoFormattingTag = 'b' | 'i' | 'u' | 'strong' | 'em';

const TAG_NORMALIZE_MAP: Record<string, string> = { strong: 'b', em: 'i' };
const TAG_REGEX = /<(\/?)(\w+)(?:\s[^>]*)?\/?>/gi;
const BR_TAG_REGEX = /^<br\s*\/?>$/i;
const LINE_BREAK_REGEX = /\r\n|\r|\n|<br\s*\/?>/gi;

interface TagCounters {
  b: number;
  i: number;
  u: number;
}

function sanitizeContent(input: string, allowedTags: Array<PoFormattingTag>): string {
  return input.replace(/\r\n?/g, '\n').replace(TAG_REGEX, (match, closing, tagName) => {
    if (BR_TAG_REGEX.test(match)) {
      return '\n';
    }
    const normalized = tagName.toLowerCase();
    if (allowedTags.includes(normalized)) {
      const output = TAG_NORMALIZE_MAP[normalized] || normalized;
      return closing ? `</${output}>` : `<${output}>`;
    }
    return '';
  });
}

/**
 * Divide um texto puro em linhas, considerando `\n`, `\r\n` e `<br>`, `<br/>`, `<br />` (qualquer caixa).
 * Qualquer outra tag é mantida como texto. O resultado deve ser exibido por interpolação, nunca por `innerHTML`.
 *
 * A linha vazia final (texto terminado em quebra) é descartada. Linhas em branco intermediárias são preservadas.
 *
 * @param text Texto que pode conter quebras de linha.
 */
export function splitTextLines(text: string): Array<string> {
  if (typeof text !== 'string' || !text) {
    return [];
  }
  const lines = text.split(LINE_BREAK_REGEX);
  if (lines.length > 1 && lines[lines.length - 1] === '') {
    lines.pop();
  }
  return lines;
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
  const parts = sanitized.split(/(<\/?[biu]>|\n)/gi);

  for (const part of parts) {
    if (!part) {
      continue;
    }

    if (part === '\n') {
      fragments.push({ text: '', bold: false, italic: false, underline: false, lineBreak: true });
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
      fragments.push({
        text: part,
        bold: counters.b > 0,
        italic: counters.i > 0,
        underline: counters.u > 0
      });
    }
  }

  return fragments;
}
