import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  forwardRef,
  HostListener,
  Input,
  inject,
  input,
  OnChanges,
  SimpleChanges
} from '@angular/core';
import { AbstractControl, NG_VALIDATORS, NG_VALUE_ACCESSOR } from '@angular/forms';

import { maxFailed, minFailed } from '../validators';

import { PoNumberBaseComponent } from './po-number-base.component';
import { poNumberLiteralsDefault } from './po-number.literals';

import { PoLanguageService } from '../../../services/po-language/po-language.service';
import { convertToBoolean, uuid } from '../../../utils/util';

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
export class PoNumberComponent extends PoNumberBaseComponent implements OnChanges {
  /**
   * @optional
   *
   * @description
   *
   * Indica uma máscara para o campo, porém é incompatível com o `po-number`.
   * > **Componentes compatíveis:** `po-input`,`po-decimal`.
   *
   * > Quando informada, um aviso de incompatibilidade é exibido no console.
   *
   * @override
   */
  override mask?: string = '';

  /**
   * @optional
   *
   * @description
   *
   * Intervalo utilizado ao incrementar ou decrementar o valor com as setas do teclado.
   *
   * > Com `p-integer` habilitado, um intervalo decimal é arredondado para cima, com valor mínimo `1`,
   * para que as setas do teclado gerem apenas números inteiros.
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
   * Restringe o campo a números inteiros.
   *
   * Quando habilitado:
   * - os separadores decimais (`,` e `.`) não são aceitos na digitação;
   * - o conteúdo colado ou arrastado para o campo é recusado quando não for um número inteiro;
   * - os valores de `p-min` e `p-max` repassados ao campo nativo são ajustados ao inteiro válido mais próximo
   * (`p-min` arredondado para cima e `p-max` para baixo), para que as setas do teclado respeitem os limites.
   * A validação continua utilizando os valores informados;
   * - um valor decimal recebido pelo modelo, por exemplo via `setValue`, é exibido sem alteração e o campo
   * é marcado como inválido com o erro `integer`. A mensagem exibida é a definida em `p-error-pattern` ou,
   * na ausência dela, uma mensagem padrão.
   *
   * > O modelo continua sendo do tipo `number` e não é alterado pelo componente.
   *
   * @default `false`
   */
  integer = input<boolean, unknown>(false, { alias: 'p-integer', transform: convertToBoolean });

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
   * Com apenas parte do texto selecionada, o `-` que ficaria fora do início do número é desfeito
   * e o texto anterior é restaurado, com o cursor posicionado no fim do campo.
   *
   * > Depois de digitar `-` sobre o texto selecionado, o desfazer do navegador (`Ctrl+Z`) restaura o texto
   * anterior à seleção e o refazer (`Ctrl+Y`) não tem efeito.
   */
  @Input('p-maxlength') override set maxlength(value: number) {
    super.maxlength = value;
  }

  override get maxlength() {
    return super.maxlength;
  }

  id = `po-number[${uuid()}]`;

  literals = poNumberLiteralsDefault[inject(PoLanguageService).getShortLanguage()];

  private invalidIntegerValue = false;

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

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.label) {
      this.displayAdditionalHelp = false;
    }

    if (changes.integer) {
      this.validateModel();
    }

    if (changes.setMask?.currentValue) {
      console.warn('PoNumberComponent: p-mask is not supported.');
    }
  }

  override onKeyDown(event: KeyboardEvent) {
    if (this.integer() && this.isDecimalSeparator(event.key)) {
      event.stopPropagation();
      event.preventDefault();
    }

    super.onKeyDown(event);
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

    const wasInvalidInteger = this.invalidIntegerValue;
    this.invalidIntegerValue = this.integer() && this.isDecimalValue(abstractControl.value);

    if (this.invalidIntegerValue || wasInvalidInteger) {
      this.cd?.markForCheck();
    }

    if (this.invalidIntegerValue) {
      return {
        integer: {
          valid: false
        }
      };
    }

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
    const message = this.errorPattern || (this.invalidIntegerValue ? this.literals.integer : '');

    return message !== '' && this.containsInvalidClass() ? message : '';
  }

  protected get nativeMin(): number | undefined {
    return this.roundLimit(this.min, Math.ceil);
  }

  protected get nativeMax(): number | undefined {
    return this.roundLimit(this.max, Math.floor);
  }

  protected get nativeStep(): string | undefined {
    if (!this.integer()) {
      return this.step;
    }

    const step = Number(this.step);

    return Number.isFinite(step) && step > 0 ? String(Math.max(1, Math.ceil(step))) : '1';
  }

  private isDecimalSeparator(key: string): boolean {
    return [',', '.'].includes(key);
  }

  private isDecimalValue(value: unknown): boolean {
    const numberValue = Number(value);

    return Number.isFinite(numberValue) && !Number.isInteger(numberValue);
  }

  private roundLimit(limit: number | undefined, round: (value: number) => number): number | undefined {
    const hasLimit = limit !== null && limit !== undefined && String(limit) !== '';

    return this.integer() && hasLimit && Number.isFinite(Number(limit)) ? round(Number(limit)) : limit;
  }

  private preventInvalidText(event: Event, text = '') {
    const trimmedText = text.trim();
    const hasInvalidSign = trimmedText.includes('+') || trimmedText.lastIndexOf('-') > 0;

    if (hasInvalidSign || (this.integer() && !/^-?\d+$/.test(trimmedText))) {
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
