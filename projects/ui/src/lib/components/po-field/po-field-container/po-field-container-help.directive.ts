import { Directive, Input } from '@angular/core';

import { splitTextLines } from '../../../utils/safe-text-parser';

/**
 * @docsPrivate
 *
 * Base de uso interno que concentra o `p-help` e as linhas derivadas dele
 * (separadas por `\n` ou `<br>`), compartilhado pelos containers de campo.
 */
@Directive()
export abstract class PoFieldContainerHelpBase {
  /** Linhas do texto de apoio, separadas por `\n` ou `<br>`. */
  protected helpLines: Array<string> = [];

  private _help?: string;

  /** Texto de apoio do campo. */
  @Input('p-help')
  set help(value: string) {
    this._help = value;
    this.helpLines = splitTextLines(value);
  }

  get help(): string | undefined {
    return this._help;
  }
}
