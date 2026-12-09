import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  forwardRef,
  HostListener,
  Input,
  inject,
  AfterViewInit,
  OnChanges,
  SimpleChanges
} from '@angular/core';
import { AbstractControl, NG_VALIDATORS, NG_VALUE_ACCESSOR } from '@angular/forms';

import { maxFailed, minFailed } from '../validators';

import { PoNumberBaseComponent } from './po-number-base.component';

import { uuid } from '../../../utils/util';

/**
 * @docsExtends PoInputBaseComponent
 *
 * @description
 *
 * O `po-number` é um input específico para receber apenas números.
 * É possível configurar um valor mínimo, máximo e um step com p-min, p-max e p-step,
 * respectivamente.
 *
 * @example
 *
 * <example name="po-number-basic" title="PO Number Basic">
 *  <file name="sample-po-number-basic/sample-po-number-basic.component.html"> </file>
 *  <file name="sample-po-number-basic/sample-po-number-basic.component.ts"> </file>
 * </example>
 *
 * <example name="po-number-labs" title="PO Number Labs">
 *  <file name="sample-po-number-labs/sample-po-number-labs.component.html"> </file>
 *  <file name="sample-po-number-labs/sample-po-number-labs.component.ts"> </file>
 * </example>
 *
 * <example name="po-number-calculate" title="PO Number - Calculate">
 *  <file name="sample-po-number-calculate/sample-po-number-calculate.component.html"> </file>
 *  <file name="sample-po-number-calculate/sample-po-number-calculate.component.ts"> </file>
 * </example>
 */
@Component({
  selector: 'po-number',
  templateUrl: './po-number.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => PoNumberComponent),
      multi: true
    },
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => PoNumberComponent),
      multi: true
    }
  ],
  standalone: false
})
export class PoNumberComponent extends PoNumberBaseComponent implements AfterViewInit, OnChanges {
  /**
   * @optional
   *
   * @description
   *
   * Indica uma máscara para o campo, porém é incompatível com o `po-number`.
   * > **Componentes compatíveis:** `po-input`,`po-decimal`.
   *
   * @override
   */
  override mask?: string = '';

  /**
   * @optional
   *
   * @description
   *
   * Intervalo.
   *
   * @default 1
   */
  @Input('p-step') step?: string = '1';

  /** Valor mínimo.
   *
   * > Quando o valor mínimo for um número com decimais aconselha-se utilizar junto da propriedade `p-step` também passando a ela um valor decimal.
   */
  min?: number;
  @Input('p-min') set setMin(min: number) {
    this.min = !isNaN(min) ? min : undefined;
    this.validateModel();
  }

  /** Valor máximo.
   *
   * > Quando o valor máximo for um número com decimais aconselha-se utilizar junto da propriedade `p-step` também passando a ela um valor decimal.
   */
  max?: number;
  @Input('p-max') set setMax(max: number) {
    this.max = !isNaN(max) ? max : undefined;
    this.validateModel();
  }

  /**
   * @optional
   *
   * @description
   *
   * Indica a quantidade máxima de caracteres que o campo aceita.
   *
   * > O sinal de negativo (`-`) não conta no limite. Com `p-maxlength="3"`, por exemplo, é possível digitar `-123`.
   *
   * > O sinal de negativo só é aceito no início do número e o sinal de positivo (`+`) não é aceito.
   * Textos colados ou arrastados para o campo que contenham `-` fora do início ou `+` são recusados.
   *
   * > Para substituir o valor por um número negativo, selecione todo o texto do campo e digite `-`.
   * Com apenas parte do texto selecionada, o `-` digitado fora do início do número é desfeito.
   */
  @Input('p-maxlength') override set maxlength(value: number) {
    super.maxlength = value;
  }

  override get maxlength() {
    return super.maxlength;
  }

  id = `po-number[${uuid()}]`;

  /* istanbul ignore next */
  constructor() {
    const el = inject(ElementRef);
    const cd = inject(ChangeDetectorRef);

    super(el, cd);
  }

  @HostListener('wheel', ['$event'])
  onWheel(event: Event) {
    event.preventDefault();
  }

  ngAfterViewInit() {
    if (this.inputEl?.nativeElement?.closest('.components-form-custom-template')) {
      setTimeout(() => {
        if (this.inputEl?.nativeElement?.classList?.contains('enable-append-box')) {
          this.appendBox = true;
        }
      }, 300);
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.label) {
      this.displayAdditionalHelp = false;
    }
  }

  onPaste(event: ClipboardEvent) {
    this.preventInvalidText(event, event.clipboardData?.getData('text'));
  }

  onDrop(event: DragEvent) {
    this.preventInvalidText(event, event.dataTransfer?.getData('text'));
  }

  extraValidation(abstractControl: AbstractControl): { [key: string]: any } {
    // Verifica se já possui algum error pattern padrão.
    this.errorPattern = this.errorPattern !== 'Valor Inválido' ? this.errorPattern : '';

    if (minFailed(this.min, abstractControl.value)) {
      return {
        min: {
          valid: false
        }
      };
    }

    if (maxFailed(this.max, abstractControl.value)) {
      return {
        max: {
          valid: false
        }
      };
    }

    if (this.invalidInputValueOnBlur) {
      this.errorPattern = this.errorPattern || 'Valor Inválido';

      return {
        number: {
          valid: false
        }
      };
    }

    return null;
  }

  getErrorPatternMessage() {
    return this.errorPattern !== '' && this.containsInvalidClass() ? this.errorPattern : '';
  }

  private preventInvalidText(event: Event, text = '') {
    const trimmedText = text.trim();

    if (trimmedText.includes('+') || trimmedText.lastIndexOf('-') > 0) {
      event.preventDefault();
    }
  }

  private containsInvalidClass(): boolean {
    return (
      (this.el.nativeElement.classList.contains('ng-invalid') &&
        this.el.nativeElement.classList.contains('ng-dirty') &&
        (this.inputEl.nativeElement.value !== '' ||
          (this.showErrorMessageRequired && (this.required || this.hasValidatorRequired)))) ||
      this.invalidInputValueOnBlur
    );
  }
}
