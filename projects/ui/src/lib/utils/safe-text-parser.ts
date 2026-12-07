/**
 * Parser seguro de tags de formatação (`<b>`, `<strong>`, `<i>`, `<em>`, `<u>`).
 * Não utiliza `innerHTML`. Tags fora da whitelist são removidas (proteção XSS).
 */

/** Fragmento de texto com flags de formatação. */
export interface PoTextFragment {
  text: string;
  /** Indica que o fragmento representa uma quebra de linha (o `text` é vazio). */
  lineBreak?: boolean;
  bold: boolean;
  italic: boolean;
  underline: boolean;
}

/** Tags de formatação suportadas. */
export type PoFormattingTag = 'b' | 'i' | 'u' | 'strong' | 'em';

const TAG_NORMALIZE_MAP: Record<string, string> = { strong: 'b', em: 'i' };
const LINE_BREAK_TAG_REGEX = /<br\s*\/?>/gi;
const LINE_BREAK_REGEX = /\r\n|\r|\n/;
const TAG_REGEX = /<(\/?)(\w+)(?:\s[^>]*)?\/?>/gi;

interface TagCounters {
  b: number;
  i: number;
  u: number;
}

function sanitizeContent(input: string, allowedTags: Array<PoFormattingTag>): string {
  return input.replace(TAG_REGEX, (_match, closing, tagName) => {
    const normalized = tagName.toLowerCase();
    if (allowedTags.includes(normalized)) {
      const output = TAG_NORMALIZE_MAP[normalized] || normalized;
      return closing ? `</${output}>` : `<${output}>`;
    }
    return '';
  });
}

function buildFragment(text: string, counters: TagCounters): PoTextFragment {
  return { text, bold: counters.b > 0, italic: counters.i > 0, underline: counters.u > 0 };
}

/** Opções do parser de texto seguro. */
export interface PoSafeTextOptions {
  /** Converte `\n` e `<br>` (sem atributos) em fragmentos de quebra de linha. */
  lineBreaks?: boolean;
}

/**
 * Divide um texto em linhas, considerando `\n` e `<br>` (`<br/>`, `<br />`, em qualquer caixa) como quebras.
 * Qualquer outra tag é mantida como texto e nunca interpretada como HTML.
 *
 * Linhas vazias (ou somente com espaços) no início e no fim são descartadas; as internas, inclusive
 * quebras duplas, são mantidas.
 *
 * @param text Texto com possíveis quebras de linha.
 */
export function splitTextLines(text?: string): Array<string> {
  if (!text) {
    return [];
  }
  const lines = String(text).replaceAll(LINE_BREAK_TAG_REGEX, '\n').split(LINE_BREAK_REGEX);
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

function isBlankFragment(fragment: PoTextFragment): boolean {
  return !!fragment.lineBreak || !fragment.text.trim();
}

function trimBlankEdges(fragments: Array<PoTextFragment>): Array<PoTextFragment> {
  let start = 0;
  let end = fragments.length;
  while (start < end && isBlankFragment(fragments[start])) {
    start++;
  }
  while (end > start && isBlankFragment(fragments[end - 1])) {
    end--;
  }
  return fragments.slice(start, end);
}

/**
 * Faz o parsing seguro de uma string com tags de formatação.
 *
 * O consumidor declara quais tags aceita via `allowedTags` (obrigatório).
 * Tags não listadas são removidas. Tags aninhadas são suportadas.
 *
 * @param content String com possíveis tags de formatação.
 * @param allowedTags Tags permitidas pelo consumidor.
 * @param options Opções adicionais, como `lineBreaks` para converter `\n` e `<br>` em quebras de linha.
 * Com `lineBreaks`, quebras e fragmentos só com espaços no início e no fim do texto são descartados.
 */
export function parseSafeText(
  content: string,
  allowedTags: Array<PoFormattingTag>,
  options: PoSafeTextOptions = {}
): Array<PoTextFragment> {
  if (!content) {
    return [];
  }

  const source = options.lineBreaks ? content.replaceAll(LINE_BREAK_TAG_REGEX, '\n') : content;
  const sanitized = sanitizeContent(source, allowedTags);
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
    } else if (options.lineBreaks) {
      part.split(LINE_BREAK_REGEX).forEach((line, index) => {
        if (index > 0) {
          fragments.push({ text: '', lineBreak: true, bold: false, italic: false, underline: false });
        }
        if (line) {
          fragments.push(buildFragment(line, counters));
        }
      });
    } else {
      fragments.push(buildFragment(part, counters));
    }
  }

  return options.lineBreaks ? trimBlankEdges(fragments) : fragments;
}
