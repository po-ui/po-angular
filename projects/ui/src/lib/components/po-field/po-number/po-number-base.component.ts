import { ChangeDetectorRef, Directive, ElementRef } from '@angular/core';

import { PoInputGeneric } from '../po-input-generic/po-input-generic';

@Directive()
export abstract class PoNumberBaseComponent extends PoInputGeneric {
  type = 'number';

  protected invalidInputValueOnBlur = false;

  // Último texto do campo antes da edição atual. Usado para desfazer uma inserção que resulta em texto
  // inválido (ex.: '1-'), independentemente da tecla que a gerou.
  protected lastText = '';

  // Indica que o componente está inserindo um caractere de teste no campo (ver `isSignOnlyText`).
  private probing = false;

  // Texto do campo antes de um '-' aceito sobre texto selecionado. Enquanto não nulo, a pilha de desfazer do
  // navegador contém o dígito de teste de `isSignOnlyText`, então desfazer e refazer são tratados pelo componente.
  private textBeforeProbe: string | null = null;

  /* istanbul ignore next */
  constructor(elementRef: ElementRef, cd: ChangeDetectorRef) {
    super(elementRef, cd);
  }

  eventOnInput(e: any) {
    if (!this.mask && !this.probing) {
      if (this.textBeforeProbe && this.isHistory(e?.inputType)) {
        this.restoreTextBeforeProbe();
        return;
      }

      // Desfaz a inserção quando o texto resultante é um número inválido (ex.: '1-'), pois o campo nativo
      // devolve valor vazio nesse caso e o limite de caracteres deixaria de ser aplicado. Não depende da tecla
      // pressionada (teclados virtuais podem informar `key` como 'Unidentified').
      const previousText = this.lastText;

      if (
        previousText &&
        this.isInsertion(e?.inputType) &&
        this.inputEl.nativeElement.validity.badInput &&
        !this.isSignOnlyText()
      ) {
        this.inputEl.nativeElement.value = previousText;
        this.textBeforeProbe = null;
        return;
      }

      let value = e.target.value;
      const valueMaxlength = this.validMaxLength(this.maxlength, value);
      this.invalidInputValueOnBlur = false;

      if (value !== valueMaxlength) {
        value = valueMaxlength;

        this.inputEl.nativeElement.value = value;
        this.textBeforeProbe = null;
      }

      this.lastText = value;
      this.callOnChange(this.formatNumber(value));
      if (this.errorAsyncProperties?.triggerMode === 'changeModel') {
        this.verifyErrorAsync();
      }
    }
  }

  // Registra o texto antes da edição e bloqueia '+' e '-' inválido, sem depender de `event.key`.
  onBeforeInput(event: InputEvent) {
    if (this.probing) {
      return;
    }

    if (this.textBeforeProbe && this.isHistory(event.inputType)) {
      // O desfazer e o refazer nativos exibiriam o dígito de teste (ex.: '-0'). Quando o evento não é
      // cancelável, `eventOnInput` restaura o texto.
      if (event.cancelable) {
        event.preventDefault();

        if (event.inputType === 'historyUndo') {
          this.restoreTextBeforeProbe();
        }
      }
      return;
    }

    this.lastText = this.inputEl.nativeElement.value;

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
      this.textBeforeProbe = null;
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

  // Identifica o texto que o campo nativo ainda considera inválido, mas que é apenas o início de um número
  // (ex.: '-' digitado sobre todo o texto selecionado). Campos `type="number"` não expõem o texto, a seleção
  // (`selectionStart` é `null`, e `window.getSelection()` retorna vazio no Firefox) nem o cursor quando o
  // texto é inválido. Por isso insere-se um dígito e verifica-se se o texto passa a ser um número válido,
  // removendo o dígito em seguida. Se a inserção não for possível, o texto é tratado como inválido.
  private isSignOnlyText(): boolean {
    const input: HTMLInputElement = this.inputEl.nativeElement;
    let isSignOnly = false;

    this.probing = true;
    try {
      if (document.execCommand('insertText', false, '0')) {
        isSignOnly = !input.validity.badInput && !/e/i.test(input.value);
        document.execCommand('delete');

        if (isSignOnly) {
          this.textBeforeProbe = this.lastText;
        }
      }
    } finally {
      this.probing = false;
    }

    return isSignOnly;
  }

  private isHistory(inputType?: string): boolean {
    return !!inputType && inputType.startsWith('history');
  }

  // Devolve o texto anterior ao '-' e descarta a pilha de desfazer (atribuir `value` a limpa), sem expor o '0' de teste.
  private restoreTextBeforeProbe() {
    const text = this.textBeforeProbe;

    this.textBeforeProbe = null;
    this.inputEl.nativeElement.value = text;
    this.invalidInputValueOnBlur = false;
    this.lastText = text;
    this.callOnChange(this.formatNumber(text));
    if (this.errorAsyncProperties?.triggerMode === 'changeModel') {
      this.verifyErrorAsync();
    }
  }

  // A composição (IME) é ignorada: o texto em composição é provisório e não deve ser desfeito.
  private isInsertion(inputType?: string): boolean {
    return inputType !== 'insertCompositionText' && (!inputType || inputType.startsWith('insert'));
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
