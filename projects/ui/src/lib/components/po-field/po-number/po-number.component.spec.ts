import { SimpleChange } from '@angular/core';
import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { NG_VALIDATORS, NG_VALUE_ACCESSOR, UntypedFormControl } from '@angular/forms';

import { expectSettersMethod, configureTestSuite } from '../../../util-test/util-expect.spec';

import { PoCleanComponent } from './../po-clean/po-clean.component';
import { PoFieldContainerBottomComponent } from './../po-field-container/po-field-container-bottom/po-field-container-bottom.component';
import { PoFieldContainerComponent } from '../po-field-container/po-field-container.component';
import { PoNumberComponent } from './po-number.component';

describe('PoNumberComponent:', () => {
  let component: PoNumberComponent;
  let fixture: ComponentFixture<PoNumberComponent>;
  let nativeElement: any;

  configureTestSuite(() => {
    TestBed.configureTestingModule({
      declarations: [PoNumberComponent, PoFieldContainerComponent, PoCleanComponent, PoFieldContainerBottomComponent]
    });
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PoNumberComponent);
    component = fixture.componentInstance;
    component.label = 'Label de teste';
    component.help = 'Help de teste';
    component.clean = true;

    nativeElement = fixture.debugElement.nativeElement;
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });

  it("ngAfterViewInit: should set appendBox true if contains class 'enable-append-box' and is inside components-form-custom-template", fakeAsync(() => {
    component.inputEl = {
      nativeElement: {
        classList: {
          contains: (cls: string) => cls === 'enable-append-box'
        },
        closest: (selector: string) => (selector === '.components-form-custom-template' ? {} : null)
      }
    };
    component.ngAfterViewInit();

    tick(300);

    expect(component.appendBox).toBeTrue();
  }));

  it('ngAfterViewInit: should not set appendBox if not inside components-form-custom-template', fakeAsync(() => {
    component.inputEl = {
      nativeElement: {
        classList: {
          contains: (cls: string) => cls === 'enable-append-box'
        },
        closest: (selector: string) => null
      }
    };
    component.appendBox = false;
    component.ngAfterViewInit();

    tick(300);

    expect(component.appendBox).toBeFalse();
  }));

  it('should create button clean', () => {
    fixture.detectChanges();
    expect(nativeElement.querySelector('po-clean')).not.toBeNull();
  });

  it('should have a Help', () => {
    fixture.detectChanges();
    expect(fixture.debugElement.nativeElement.innerHTML).toContain('Help de teste');
  });

  it('should be max and min', () => {
    expectSettersMethod(component, 'setMax', '', 'max', '');
    expectSettersMethod(component, 'setMax', 10, 'max', 10);

    expectSettersMethod(component, 'setMin', '', 'min', '');
    expectSettersMethod(component, 'setMin', 10, 'min', 10);
  });

  it('should set `min` and `max` as undefined when the value is NaN', () => {
    component.setMin = NaN;
    component.setMax = NaN;

    expect(component.min).toBeUndefined();
    expect(component.max).toBeUndefined();
  });

  it('should provide the component as `NG_VALUE_ACCESSOR` and `NG_VALIDATORS`', () => {
    const injector = fixture.debugElement.injector;

    expect(injector.get(NG_VALUE_ACCESSOR)).toContain(component);
    expect(injector.get(NG_VALIDATORS)).toContain(component);
  });

  it('should call minFailed', () => {
    component.min = 4;

    expect(component.validate(new UntypedFormControl('2'))).not.toBeNull();
  });

  it('should call maxFailed', () => {
    component.max = 5;

    expect(component.validate(new UntypedFormControl('10'))).not.toBeNull();
  });

  describe('Methods: ', () => {
    it('extraValidation: should invalidate number if invalidInputValueOnBlur is true and set errorPattern with a defined value', () => {
      component['invalidInputValueOnBlur'] = true;
      component.errorPattern = 'errorPattern';

      const expectedReturn = { number: { valid: false } };
      const result = component.validate(new UntypedFormControl('2e'));

      expect(result).toEqual(expectedReturn);
      expect(component.errorPattern).toBe('errorPattern');
    });

    it('extraValidation: should invalidate number if invalidInputValueOnBlur is true and set errorPattern with default value', () => {
      component['invalidInputValueOnBlur'] = true;
      component.errorPattern = 'Valor Inválido';

      const expectedReturn = { number: { valid: false } };
      const result = component.validate(new UntypedFormControl('2e'));

      expect(result).toEqual(expectedReturn);
      expect(component.errorPattern).toBe('Valor Inválido');
    });

    it('extraValidation: should return null in extraValidation()', () => {
      component.min = 0;
      component.max = 0;
      component['invalidInputValueOnBlur'] = false;

      expect(component.extraValidation(new UntypedFormControl(null))).toBeNull();
    });

    it('should return null stating that there is no validation error in the value between max and min in format decimal', () => {
      component.min = 0.6;
      component.max = 0.9;
      expect(component.validate(new UntypedFormControl(0.7))).toBeNull();
    });

    it('should not return null stating that there is a validation error in the value between max and min in decimal format', () => {
      component.min = 1.6;
      component.max = 3.9;
      expect(component.validate(new UntypedFormControl(5))).not.toBeNull();
    });

    it('containsInvalidClass: should return true in containsInvalidClass if showErrorMessageRequired and required is true', () => {
      component.el.nativeElement.classList.add('ng-invalid');
      component.el.nativeElement.classList.add('ng-dirty');
      component.inputEl.nativeElement.value = '';
      component.showErrorMessageRequired = true;
      component.required = true;
      expect(component['containsInvalidClass']()).toBeTruthy();
    });

    it('containsInvalidClass: should return true in containsInvalidClass if showErrorMessageRequired and hasValidatorRequired is true', () => {
      component.el.nativeElement.classList.add('ng-invalid');
      component.el.nativeElement.classList.add('ng-dirty');
      component.inputEl.nativeElement.value = '';
      component.showErrorMessageRequired = true;
      component.hasValidatorRequired = true;
      component.required = false;
      expect(component['containsInvalidClass']()).toBeTruthy();
    });

    describe('getErrorPatternMessage: ', () => {
      it('should return errorPattern value if errorPattern has value and containsInvalidClass returns true and show the properly message in template', () => {
        component.el.nativeElement.value = '1e';
        component.errorPattern = 'erro';
        component.el.nativeElement.classList.add('ng-invalid');
        component.el.nativeElement.classList.add('ng-dirty');
        component['invalidInputValueOnBlur'] = true;

        const expectedResult = component.getErrorPatternMessage();

        expect(expectedResult).toBe('erro');

        fixture.detectChanges();
        const content = fixture.debugElement.nativeElement
          .querySelector('.po-field-container-bottom-text-error')
          .innerHTML.toString();

        expect(content.indexOf('erro') > -1).toBeTruthy();
      });

      it('should return empty string if errorPattern is empty', () => {
        fixture.detectChanges();
        component.errorPattern = '';

        const expectedResult = component.getErrorPatternMessage();

        expect(expectedResult).toBe('');
        expect(fixture.debugElement.nativeElement.querySelector('.po-field-container-bottom-text-error')).toBeNull();
      });

      it('should return empty string if errorPattern has value but containsInvalidClass returns false', () => {
        component.el.nativeElement.value = '';
        component.errorPattern = 'error';
        component.el.nativeElement.classList.add('ng-invalid');
        component.el.nativeElement.classList.add('ng-dirty');
        component['invalidInputValueOnBlur'] = false;

        const expectedResult = component.getErrorPatternMessage();

        expect(expectedResult).toBe('');
        expect(fixture.debugElement.nativeElement.querySelector('.po-field-container-bottom-text-error')).toBeNull();
      });
    });
  });

  describe('Templates: ', () => {
    it('tabindex: should set tabindex to -1 when `po-number` is disabled.', () => {
      component.disabled = true;
      fixture.detectChanges();

      expect(nativeElement.querySelector('.po-input:disabled[tabindex="-1"]')).toBeTruthy();
    });

    it('tabindex: should set tabindex to 0 when `po-number` is enabled.', () => {
      component.disabled = false;
      fixture.detectChanges();

      expect(nativeElement.querySelector('.po-input[tabindex="0"]')).toBeTruthy();
    });

    it('should show po-clean if `clean` is true and `disabled` and `readonly` are false', () => {
      component.clean = true;
      component.disabled = false;
      component.readonly = false;

      fixture.detectChanges();

      expect(fixture.debugElement.nativeElement.querySelector('po-clean')).toBeTruthy();
    });

    it('shouldn`t show po-clean if `clean` is true and `disabled` is true', () => {
      component.clean = true;
      component.disabled = true;

      fixture.detectChanges();
      expect(fixture.debugElement.nativeElement.querySelector('po-clean')).toBe(null);
    });

    it('shouldn`t show po-clean if `clean` is true and `readonly` is true and `disabled` is false', () => {
      component.clean = true;
      component.disabled = false;
      component.readonly = true;

      fixture.detectChanges();
      expect(fixture.debugElement.nativeElement.querySelector('po-clean')).toBe(null);
    });

    it('shouldn`t show po-clean if `clean` is false', () => {
      component.clean = false;

      fixture.detectChanges();
      expect(fixture.debugElement.nativeElement.querySelector('po-clean')).toBe(null);
    });

    it('should avoid pattern on scroll event', () => {
      const event = new WheelEvent('wheel', { cancelable: true });
      component.onWheel(event);
      expect(event.defaultPrevented).toBeTruthy();
    });
  });

  it('shouldn`t prevent pasting if `clipboardData` is undefined', () => {
    const event = { preventDefault: jasmine.createSpy('preventDefault') } as any;

    component.onPaste(event);

    expect(event.preventDefault).not.toHaveBeenCalled();
  });

  it('ngOnChanges: should hide the additional help when `label` changes', () => {
    component.displayAdditionalHelp = true;

    component.ngOnChanges({ label: new SimpleChange(undefined, 'Label', false) });

    expect(component.displayAdditionalHelp).toBeFalse();
  });

  describe('Sign handling and p-maxlength (DTHFUI-14205):', () => {
    let input: HTMLInputElement;
    let onChange: jasmine.Spy;

    const fakeTextEvent = (text: string, property: 'clipboardData' | 'dataTransfer') =>
      ({ [property]: { getData: () => text }, preventDefault: jasmine.createSpy('preventDefault') }) as any;

    const mockBadInput = (badInput: boolean) =>
      Object.defineProperty(input, 'validity', { configurable: true, get: () => ({ badInput, valid: !badInput }) });

    const press = (key: string, options: KeyboardEventInit = {}) => {
      const event = new KeyboardEvent('keydown', { key, cancelable: true, bubbles: true, ...options });
      input.dispatchEvent(event);
      return event;
    };

    const type = (text: string) => {
      input.value = text;
      input.dispatchEvent(new Event('input'));
    };

    beforeEach(() => {
      fixture.detectChanges();
      input = component.inputEl.nativeElement;
      onChange = jasmine.createSpy('onChange');
      component.registerOnChange(onChange);
    });

    it('should keep the typed value and the model when "-" is typed after "1" with `p-maxlength` 1 (regression)', () => {
      component.maxlength = 1;

      type('1');
      expect(onChange).toHaveBeenCalledWith(1);
      onChange.calls.reset();

      const minus = press('-');
      expect(minus.defaultPrevented).toBeFalse();

      // O campo nativo devolve valor vazio quando o texto é inválido ('1-').
      mockBadInput(true);
      type('');

      expect(input.value).toBe('1');
      expect(onChange).not.toHaveBeenCalled();

      mockBadInput(false);
      type('12345');
      expect(input.value).toBe('1');
      expect(onChange).toHaveBeenCalledWith(1);
    });

    it('should revert the text when "-" is typed outside the start of a number without `p-maxlength`', () => {
      type('15');
      onChange.calls.reset();
      press('-');
      mockBadInput(true);
      type('');

      expect(input.value).toBe('15');
      expect(onChange).not.toHaveBeenCalled();
    });

    it('should keep "-" typed at the start of a number', () => {
      component.maxlength = 1;
      type('5');
      press('-');
      mockBadInput(false);
      type('-5');

      expect(input.value).toBe('-5');
      expect(onChange).toHaveBeenCalledWith(-5);
    });

    it('should keep "-" typed in an empty field', () => {
      expect(press('-').defaultPrevented).toBeFalse();
      mockBadInput(true);
      type('');

      expect(onChange).toHaveBeenCalledWith(null);
    });

    it('should prevent "-" when the current text is already an invalid number', () => {
      mockBadInput(true);

      expect(press('-').defaultPrevented).toBeTrue();
    });

    it('should prevent "+"', () => {
      expect(press('+').defaultPrevented).toBeTrue();
    });

    it('shouldn`t prevent "+" and "-" used with ctrl or meta (zoom shortcuts)', () => {
      mockBadInput(true);

      expect(press('+', { ctrlKey: true }).defaultPrevented).toBeFalse();
      expect(press('-', { metaKey: true }).defaultPrevented).toBeFalse();
    });

    it('shouldn`t count the negative sign in `p-maxlength` 1 when typing "-5"', () => {
      component.maxlength = 1;
      type('-5');

      expect(input.value).toBe('-5');
      expect(onChange).toHaveBeenCalledWith(-5);
    });

    it('should limit "-1234" to "-123" with `p-maxlength` 3', () => {
      component.maxlength = 3;
      type('-1234');

      expect(input.value).toBe('-123');
      expect(onChange).toHaveBeenCalledWith(-123);
    });

    it('shouldn`t return `maxlength` error for a negative value whose digits are within the limit', () => {
      component.maxlength = 1;
      input.value = '-5';

      expect(component.validate(new UntypedFormControl(-5))).toBeNull();
    });

    it('should return `maxlength` error when the digits exceed the limit', () => {
      component.maxlength = 1;
      input.value = '-52';

      expect(component.validate(new UntypedFormControl(-52))).toEqual({ maxlength: { valid: false } });
    });

    it('shouldn`t return `maxlength` error when the field is empty', () => {
      component.maxlength = 1;
      input.value = '';

      expect(component.validate(new UntypedFormControl(null))).toBeNull();
    });

    it('should return and update `maxlength`', () => {
      component.maxlength = 7;

      expect(component.maxlength).toBe(7);
    });

    ['1-2', '+5', '5+', '5-', '1 - 2'].forEach(text => {
      it(`should prevent pasting and dropping "${text}"`, () => {
        const paste = fakeTextEvent(text, 'clipboardData');
        const drop = fakeTextEvent(text, 'dataTransfer');

        component.onPaste(paste);
        component.onDrop(drop);

        expect(paste.preventDefault).toHaveBeenCalled();
        expect(drop.preventDefault).toHaveBeenCalled();
      });
    });

    ['-5', '5', '-1.5'].forEach(text => {
      it(`shouldn't prevent pasting "${text}"`, () => {
        const paste = fakeTextEvent(text, 'clipboardData');

        component.onPaste(paste);

        expect(paste.preventDefault).not.toHaveBeenCalled();
      });
    });

    it('should keep the previous value when a pasted "-5" results in an invalid number', () => {
      type('1');
      onChange.calls.reset();

      component.onPaste(fakeTextEvent('-5', 'clipboardData'));
      mockBadInput(true);
      type('');

      expect(input.value).toBe('1');
      expect(onChange).not.toHaveBeenCalled();
    });

    describe('beforeinput and input without a reliable `event.key` (virtual keyboards):', () => {
      const beforeInput = (data: string | null, cancelable = true) => {
        const event = new InputEvent('beforeinput', { data, inputType: 'insertText', cancelable, bubbles: true });
        input.dispatchEvent(event);
        return event;
      };

      const typeInsertion = (text: string, inputType = 'insertText') => {
        input.value = text;
        input.dispatchEvent(new InputEvent('input', { inputType, data: '-' }));
      };

      const selectText = (text: string) =>
        spyOn(window, 'getSelection').and.returnValue({ toString: () => text } as any);

      it('should revert to the last valid text when the input results in badInput without a prior keydown', () => {
        component.maxlength = 1;
        type('1');
        onChange.calls.reset();

        mockBadInput(true);
        typeInsertion('');

        expect(input.value).toBe('1');
        expect(onChange).not.toHaveBeenCalled();
      });

      it('should revert to the text registered on `beforeinput`', () => {
        input.value = '15';
        beforeInput('-');

        mockBadInput(true);
        typeInsertion('');

        expect(input.value).toBe('15');
        expect(onChange).not.toHaveBeenCalled();
      });

      it('should revert to the value written by the model', () => {
        component.writeValueModel(7);

        mockBadInput(true);
        typeInsertion('');

        expect(input.value).toBe('7');
      });

      it('should keep "-" typed over the fully selected text and allow the following digit', () => {
        input.value = '5';
        selectText('5');
        beforeInput('-');

        mockBadInput(true);
        typeInsertion('');

        expect(input.value).toBe('');
        expect(onChange).toHaveBeenCalledWith(null);

        mockBadInput(false);
        type('-3');

        expect(input.value).toBe('-3');
        expect(onChange).toHaveBeenCalledWith(-3);
      });

      it('should revert "-" when only part of the text is selected', () => {
        input.value = '15';
        selectText('1');
        beforeInput('-');

        mockBadInput(true);
        typeInsertion('');

        expect(input.value).toBe('15');
      });

      it('should revert "-" when the selection API is unavailable', () => {
        input.value = '5';
        spyOn(window, 'getSelection').and.returnValue(null);
        beforeInput('-');

        mockBadInput(true);
        typeInsertion('');

        expect(input.value).toBe('5');
      });

      it('shouldn`t consider the selection when the field is empty', () => {
        selectText('');
        beforeInput('-');

        mockBadInput(true);
        typeInsertion('');

        expect(onChange).toHaveBeenCalledWith(null);
      });

      it('shouldn`t revert on deletion, even if the remaining text is invalid (ex.: "-")', () => {
        type('-5');
        beforeInput(null);
        onChange.calls.reset();

        mockBadInput(true);
        typeInsertion('', 'deleteContentBackward');

        expect(input.value).toBe('');
        expect(onChange).toHaveBeenCalledWith(null);
      });

      it('should prevent "+" and "-" on `beforeinput` when the text is already invalid', () => {
        expect(beforeInput('+').defaultPrevented).toBeTrue();
        expect(beforeInput('-').defaultPrevented).toBeFalse();

        mockBadInput(true);
        expect(beforeInput('-').defaultPrevented).toBeTrue();
        expect(beforeInput('5').defaultPrevented).toBeFalse();
      });

      it('shouldn`t fail on `beforeinput` without data or when it is not cancelable', () => {
        mockBadInput(true);

        expect(beforeInput(null).defaultPrevented).toBeFalse();
        expect(beforeInput('-', false).defaultPrevented).toBeFalse();
      });
    });
  });
});
