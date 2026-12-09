import { ChangeDetectorRef, Directive, ElementRef } from '@angular/core';

import { PoInputGeneric } from '../po-input-generic/po-input-generic';

@Directive()
export abstract class PoNumberBaseComponent extends PoInputGeneric {
  type = 'number';

  protected invalidInputValueOnBlur = false;

  // Último texto do campo antes da edição atual. Usado para desfazer uma inserção que resulta em texto
  // inválido (ex.: '1-'), independentemente da tecla que a gerou.
  protected lastText = '';

  // Indica se a edição atual substitui todo o texto do campo (texto totalmente selecionado).
  private replacesAllText = false;

  /* istanbul ignore next */
  constructor(elementRef: ElementRef, cd: ChangeDetectorRef) {
    super(elementRef, cd);
  }

  eventOnInput(e: any) {
    if (!this.mask) {
      // Desfaz a inserção quando o texto resultante é um número inválido (ex.: '1-'), pois o campo nativo
      // devolve valor vazio nesse caso e o limite de caracteres deixaria de ser aplicado. Não depende da tecla
      // pressionada (teclados virtuais podem informar `key` como 'Unidentified').
      const previousText = this.lastText;
      const replacesAllText = this.replacesAllText;
      this.replacesAllText = false;

      if (
        previousText &&
        !replacesAllText &&
        this.isInsertion(e?.inputType) &&
        this.inputEl.nativeElement.validity.badInput
      ) {
        this.inputEl.nativeElement.value = previousText;
        return;
      }

      let value = e.target.value;
      const valueMaxlength = this.validMaxLength(this.maxlength, value);
      this.invalidInputValueOnBlur = false;

      if (value !== valueMaxlength) {
        value = valueMaxlength;

        this.inputEl.nativeElement.value = value;
      }

      this.lastText = value;
      this.callOnChange(this.formatNumber(value));
      if (this.errorAsyncProperties?.triggerMode === 'changeModel') {
        this.verifyErrorAsync();
      }
    }
  }

  // Registra o texto e a seleção antes da edição e bloqueia '+' e '-' inválido, sem depender de `event.key`.
  onBeforeInput(event: InputEvent) {
    const text: string = this.inputEl.nativeElement.value;

    this.lastText = text;
    this.replacesAllText = !!text && this.getSelectedText() === text;

    const data = event.data ?? '';
    if (event.cancelable && (data.includes('+') || (data.includes('-') && this.isTextInvalid()))) {
      event.preventDefault();
    }
  }

  onBlur(event: any) {
    const target = event.target;
    this.invalidInputValueOnBlur = target.value === '' && !target.validity.valid;

    if (this.invalidInputValueOnBlur) {
      this.callOnChange('Valor Inválido');
    }

    this.eventOnBlur(event);
  }

  onKeyDown(event) {
    const isFieldFocused = document.activeElement === this.inputEl.nativeElement;

    if (!this.isKeyAllowed(event) || this.isSignKeyBlocked(event)) {
      event.stopPropagation();
      event.preventDefault();
    }

    if (isFieldFocused) {
      this.keydown.emit(event);
    }
  }

  validMaxLength(maxlength: number, value: string) {
    // O sinal de negativo não conta no limite de caracteres.
    const sign = value.startsWith('-') ? '-' : '';
    const unsignedValue = value.substring(sign.length);

    if (maxlength && unsignedValue.length > maxlength) {
      const substringValue = unsignedValue.substring(0, maxlength);

      if (substringValue && this.isEndWithDot(substringValue)) {
        return sign + substringValue.substring(0, maxlength - 1);
      }

      return sign + substringValue;
    }

    return value;
  }

  // O sinal de negativo não conta no limite de caracteres validado.
  protected override getMaxlengthValue() {
    const screenValue = this.getScreenValue();

    return typeof screenValue === 'number' ? Math.abs(screenValue) : screenValue;
  }

  writeValueModel(value) {
    if (this.inputEl) {
      if (value || value === 0) {
        if (this.mask) {
          this.inputEl.nativeElement.value = this.objMask.controlFormatting(String(value));

          // Se o model for definido como formatado, então precisa atualizá-lo no primeiro acesso
          if (this.objMask.formatModel) {
            this.onChangePropagate(this.objMask.valueToModel);
          }
        } else {
          this.inputEl.nativeElement.value = value;
        }
      } else {
        // Se for o valor for undefined, deve limpar o campo
        this.inputEl.nativeElement.value = '';
      }

      this.lastText = this.inputEl.nativeElement.value;
    }

    // Emite evento quando o model é atualizado, inclusive a primeira vez

    this.changeModel.emit(value);
    this.verifyErrorAsync();
  }

  // '+' nunca é aceito e '-' não é aceito quando o texto atual já é um número inválido.
  private isSignKeyBlocked(event): boolean {
    if (event.ctrlKey || event.metaKey) {
      return false;
    }

    return event.key === '+' || (event.key === '-' && this.isTextInvalid());
  }

  private isTextInvalid(): boolean {
    return this.inputEl.nativeElement.validity.badInput;
  }

  // Campos `type="number"` não expõem `selectionStart`/`selectionEnd`; o texto selecionado vem da API de seleção.
  private getSelectedText(): string {
    return window.getSelection?.()?.toString() ?? '';
  }

  private isInsertion(inputType?: string): boolean {
    return !inputType || inputType.startsWith('insert');
  }

  private isEndWithDot(value: string) {
    return value && value.lastIndexOf('.') === value.length - 1;
  }

  private formatNumber(value) {
    return value ? Number(value) : null;
  }

  private isKeyAllowed(event): boolean {
    return this.isShortcut(event) || this.isControlKeys(event) || !this.isInvalidKey(event.key);
  }

  private isInvalidKey(key) {
    const validatesKey = new RegExp(/[a-zA-Z:;=_´`^~"'?!@#$%¨&*()><{}çÇ\[\]/\\|]+/);
    return validatesKey.test(key);
  }

  private isShortcut(event): boolean {
    const key = event.keyCode;
    const ctrl = event.ctrlKey || event.metaKey;
    const keyA = key === 65;
    const keyC = key === 67;
    const keyX = key === 88;
    const keyV = key === 86;

    return (ctrl && keyC) || (ctrl && keyV) || (ctrl && keyA) || (ctrl && keyX);
  }

  private isControlKeys(event) {
    const controlKeys = [
      'Backspace',
      'ArrowLeft',
      'ArrowRight',
      'ArrowUp',
      'ArrowDown',
      'Left',
      'Right',
      'Up',
      'Down',
      'Tab',
      'Delete',
      'Home',
      'End',
      'Enter'
    ];

    return controlKeys.indexOf(event.key) !== -1;
  }
}
