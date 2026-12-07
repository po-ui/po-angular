import { computed, Directive, input } from '@angular/core';

import { splitTextLines } from '../../../utils/safe-text-parser';

/**
 * @docsPrivate
 *
 * Base de uso interno que concentra o `p-help` e as linhas derivadas dele
 * (separadas por `\n` ou `<br>`), compartilhado pelos containers de campo.
 */
@Directive()
export abstract class PoFieldContainerHelpBase {
  /** Texto de apoio do campo. */
  help = input<string>(undefined, { alias: 'p-help' });

  /** Linhas do texto de apoio, separadas por `\n` ou `<br>`. */
  protected readonly helpLines = computed(() => splitTextLines(this.help()));
}
