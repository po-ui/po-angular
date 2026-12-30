import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  forwardRef,
  OnDestroy,
  inject,
  OnChanges,
  SimpleChanges
} from '@angular/core';
import { AbstractControl, NG_VALIDATORS, NG_VALUE_ACCESSOR } from '@angular/forms';
import { uuid } from '../../../utils/util';

import { PoInputGeneric } from '../po-input-generic/po-input-generic';

/* istanbul ignore next */
const providers = [
  {
    provide: NG_VALUE_ACCESSOR,
    // eslint-disable-next-line
    useExisting: forwardRef(() => PoEmailComponent),
    multi: true
  },
  {
    provide: NG_VALIDATORS,
    // eslint-disable-next-line
    useExisting: forwardRef(() => PoEmailComponent),
    multi: true
  }
];

/**
 * @docsExtends PoInputBaseComponent
 *
 * @description
 *
 * O `po-email` é um input específico para receber E-mail, com o pattern já configurado.
 *
 * Na parte local do e-mail (antes do `@`) é aceito o caractere `+` (subendereçamento), por exemplo
 * `usuario+tag@dominio.com`, desde que esteja entre letras ou números. Os demais caracteres especiais continuam
 * sendo rejeitados e o `+` não é aceito no domínio.
 *
 * @example
 *
 * <example name="po-email-basic" title="PO Email Basic">
 *  <file name="sample-po-email-basic/sample-po-email-basic.component.html"> </file>
 *  <file name="sample-po-email-basic/sample-po-email-basic.component.ts"> </file>
 * </example>
 *
 * <example name="po-email-labs" title="PO Email Labs">
 *  <file name="sample-po-email-labs/sample-po-email-labs.component.html"> </file>
 *  <file name="sample-po-email-labs/sample-po-email-labs.component.ts"> </file>
 * </example>
 *
 * <example name="po-email-newsletter" title="PO Email - Newsletter">
 *  <file name="sample-po-email-newsletter/sample-po-email-newsletter.component.html"> </file>
 *  <file name="sample-po-email-newsletter/sample-po-email-newsletter.component.ts"> </file>
 * </example>
 */
@Component({
  selector: 'po-email',
  templateUrl: '../po-input/po-input.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers,
  standalone: false
})
export class PoEmailComponent extends PoInputGeneric implements AfterViewInit, OnDestroy, OnChanges {
  id = `po-email[${uuid()}]`;
  icon = 'ICON_MAIL';

  type = 'email';

  // Consideramos o uso do nosso pattern com a seguinte expressão.
  // Antes do símbolo @:
  // - não há limite de caracteres.
  // - não pode haver espaços em branco, caracteres acentuados, caracteres especiais ou símbolos.
  // - pode começar com letras, números, hífen ou undescore (underline).
  // - é permitido o caractere `+` (subendereçamento, ex.: usuario+tag@dominio.com), desde que esteja
  //   entre letras ou números. Hífen, underscore e ponto não contam como letra ou número.
  //
  // Depois do símbolo @:
  // - o domínio tem um limite de até 66 caracteres após um separador.
  // - separador deve ser um 'ponto' (.).
  // - o primeiro bloco pode conter letras, números, hífen ou underscore (underline).
  // - após o primeiro separador é permitido apenas letras.
  // - não pode haver espaços em branco, caracteres acentuados, caracteres especiais ou símbolos.
  //
  // Estrutura do bloco de '+' (sub-endereçamento), que aparece no primeiro bloco e após cada ponto:
  // (?:[\w-]*[A-Za-z0-9]\+(?=[A-Za-z0-9]))*
  // - [\w-]*[A-Za-z0-9] : trecho que antecede o '+', terminando em letra ou número;
  // - \+ : o caractere '+';
  // - (?=[A-Za-z0-9]) : o '+' deve ser seguido de letra ou número (não pode ser o último caractere do bloco);
  // - o grupo se repete (*) e é seguido por [\w-]+, que consome o restante do bloco.
  //
  // Limite total de 254 caracteres para o e-mail.
  //
  // As recomendações foram consultadas nas RFC 1034, RFC 5321 e RFC 5322.
  //
  // RFC 1034 - https://datatracker.ietf.org/doc/html/rfc1034#section-3
  // RFC 5321 - https://datatracker.ietf.org/doc/html/rfc5321#section-4.5.3.1
  // RFC 5322 - https://datatracker.ietf.org/doc/html/rfc5322#section-3.4
  pattern = String.raw`^((?:(?:[\w-]*[A-Za-z0-9]\+(?=[A-Za-z0-9]))*[\w-]+)(?:\.(?:(?:[\w-]*[A-Za-z0-9]\+(?=[A-Za-z0-9]))*[\w-]+))*)@((?:[\w-]+\.)*\w[\w-]{0,66})\.([A-Za-z]{2,66}(?:\.[A-Za-z]{2})?)$`;

  mask = '';

  private readonly listener = this.validateClassesForPattern.bind(this);

  /* istanbul ignore next */
  constructor() {
    const el = inject(ElementRef);
    const cd = inject(ChangeDetectorRef);

    super(el, cd);
    this.maxlength = 254;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.label) {
      this.displayAdditionalHelp = false;
    }
  }

  ngAfterViewInit() {
    setTimeout(() => {
      // Se não tem ngModel ou reactive form adiciona validação com classes css
      if (!this.onChangePropagate) {
        this.inputEl.nativeElement.addEventListener('keyup', this.listener);
      }
    });
    super.ngAfterViewInit();
  }

  ngOnDestroy() {
    if (!this.onChangePropagate) {
      this.inputEl.nativeElement.removeEventListener('keyup', this.listener);
    }
  }

  extraValidation(c: AbstractControl): { [key: string]: any } {
    return null;
  }
}
