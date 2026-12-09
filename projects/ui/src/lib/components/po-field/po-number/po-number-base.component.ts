import { ChangeDetectorRef, Directive, ElementRef } from '@angular/core';

import { PoInputGeneric } from '../po-input-generic/po-input-generic';

@Directive()
export abstract class PoNumberBaseComponent extends PoInputGeneric {
  type = 'number';

  protected invalidInputValueOnBlur = false;

  // Texto do campo antes da inserção de um sinal ('-') ou de um texto colado/arrastado.
  // Usado para desfazer a inserção quando o sinal é digitado fora do início do número.
  protected valueBeforeSign: string | undefined;

  /* istanbul ignore next */
  constructor(elementRef: ElementRef, cd: ChangeDetectorRef) {
    super(elementRef, cd);
  }

  eventOnInput(e: any) {
    if (!this.mask) {
      // Desfaz a inserção quando o texto resultante é um número inválido (ex.: '1-'), pois o campo nativo
      // devolve valor vazio nesse caso e o limite de caracteres deixaria de ser aplicado.
      const previousValue = this.valueBeforeSign;
      this.valueBeforeSign = undefined;

      if (previousValue && this.inputEl.nativeElement.validity.badInput) {
        this.inputEl.nativeElement.value = previousValue;
        return;
      }

      let value = e.target.value;
      const valueMaxlength = this.validMaxLength(this.maxlength, value);
      this.invalidInputValueOnBlur = false;

      if (value !== valueMaxlength) {
        value = valueMaxlength;

        this.inputEl.nativeElement.value = value;
      }

      this.callOnChange(this.formatNumber(value));
      if (this.errorAsyncProperties?.triggerMode === 'changeModel') {
        this.verifyErrorAsync();
      }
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
    } else if (event.key === '-') {
      this.valueBeforeSign = this.inputEl.nativeElement.value;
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

    return event.key === '+' || (event.key === '-' && this.inputEl.nativeElement.validity.badInput);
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
