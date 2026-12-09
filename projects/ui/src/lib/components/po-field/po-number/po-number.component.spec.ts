import { SimpleChange } from '@angular/core';
import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { NG_VALIDATORS, NG_VALUE_ACCESSOR, UntypedFormControl } from '@angular/forms';

import { expectSettersMethod, configureTestSuite } from '../../../util-test/util-expect.spec';
import { PoLanguageService } from '../../../services/po-language/po-language.service';
import { poNumberLiteralsDefault } from './po-number.literals';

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

  describe('p-mask:', () => {
    it('should warn in console if `p-mask` is informed', () => {
      spyOn(console, 'warn');

      component.ngOnChanges({ setMask: new SimpleChange(undefined, '999', true) });

      expect(console.warn).toHaveBeenCalledWith('PoNumberComponent: p-mask is not supported.');
    });

    it('should not warn in console if `p-mask` is empty', () => {
      spyOn(console, 'warn');

      component.ngOnChanges({ setMask: new SimpleChange('999', '', false) });

      expect(console.warn).not.toHaveBeenCalled();
    });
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

    it('should set native min, max and step adjusted to integers if `p-integer` is true', () => {
      fixture.componentRef.setInput('p-integer', true);
      fixture.componentRef.setInput('p-min', 0.5);
      fixture.componentRef.setInput('p-max', 10.7);
      fixture.componentRef.setInput('p-step', '0.5');
      fixture.detectChanges();

      const input: HTMLInputElement = nativeElement.querySelector('input');

      expect(input.getAttribute('min')).toBe('1');
      expect(input.getAttribute('max')).toBe('10');
      expect(input.getAttribute('step')).toBe('1');
    });

    it('should keep native min, max and step if `p-integer` is false', () => {
      fixture.componentRef.setInput('p-min', 0.5);
      fixture.componentRef.setInput('p-max', 10.7);
      fixture.componentRef.setInput('p-step', '0.5');
      fixture.detectChanges();

      const input: HTMLInputElement = nativeElement.querySelector('input');

      expect(input.getAttribute('min')).toBe('0.5');
      expect(input.getAttribute('max')).toBe('10.7');
      expect(input.getAttribute('step')).toBe('0.5');
    });
  });

  describe('p-integer:', () => {
    const fakeTextEvent = (text: string, property: 'clipboardData' | 'dataTransfer') =>
      ({ [property]: { getData: () => text }, preventDefault: jasmine.createSpy('preventDefault') }) as any;

    const enableInteger = () => {
      fixture.componentRef.setInput('p-integer', true);
      fixture.detectChanges();
    };

    it('should be `false` by default', () => {
      expect(component.integer()).toBeFalse();
    });

    it('should convert string values to boolean', () => {
      fixture.componentRef.setInput('p-integer', 'true');
      expect(component.integer()).toBeTrue();

      fixture.componentRef.setInput('p-integer', 'false');
      expect(component.integer()).toBeFalse();
    });

    it('ngOnChanges: should call `validateModel` if `integer` changes', () => {
      spyOn(component as any, 'validateModel');

      component.ngOnChanges({ integer: new SimpleChange(false, true, false) });

      expect(component['validateModel']).toHaveBeenCalled();
    });

    it('ngOnChanges: shouldn`t call `validateModel` if `integer` doesn`t change', () => {
      spyOn(component as any, 'validateModel');

      component.ngOnChanges({ label: new SimpleChange('', 'Label', false) });

      expect(component['validateModel']).not.toHaveBeenCalled();
    });

    describe('onKeyDown:', () => {
      ['.', ','].forEach(key => {
        it(`should prevent the key "${key}" if \`p-integer\` is true`, () => {
          enableInteger();
          const event = new KeyboardEvent('keydown', { key, cancelable: true });

          component.onKeyDown(event);

          expect(event.defaultPrevented).toBeTrue();
        });

        it(`shouldn't prevent the key "${key}" if \`p-integer\` is false`, () => {
          fixture.detectChanges();
          const event = new KeyboardEvent('keydown', { key, cancelable: true });

          component.onKeyDown(event);

          expect(event.defaultPrevented).toBeFalse();
        });
      });

      it('shouldn`t prevent digits and minus sign if `p-integer` is true', () => {
        enableInteger();
        const digit = new KeyboardEvent('keydown', { key: '5', cancelable: true });
        const minus = new KeyboardEvent('keydown', { key: '-', cancelable: true });

        component.onKeyDown(digit);
        component.onKeyDown(minus);

        expect(digit.defaultPrevented).toBeFalse();
        expect(minus.defaultPrevented).toBeFalse();
      });

      it('should emit `p-keydown` even if the key is prevented', () => {
        enableInteger();
        spyOn(component.keydown, 'emit');
        spyOnProperty(document, 'activeElement', 'get').and.returnValue(component.inputEl.nativeElement);
        const event = new KeyboardEvent('keydown', { key: ',', cancelable: true });

        component.onKeyDown(event);

        expect(component.keydown.emit).toHaveBeenCalledWith(event);
      });
    });

    describe('onPaste:', () => {
      ['12,5', '12.5', '1.000', '1e3', 'abc', ''].forEach(text => {
        it(`should prevent pasting "${text}" if \`p-integer\` is true`, () => {
          enableInteger();
          const event = fakeTextEvent(text, 'clipboardData');

          component.onPaste(event);

          expect(event.preventDefault).toHaveBeenCalled();
        });
      });

      ['42', '-7', ' 15 '].forEach(text => {
        it(`shouldn't prevent pasting "${text}" if \`p-integer\` is true`, () => {
          enableInteger();
          const event = fakeTextEvent(text, 'clipboardData');

          component.onPaste(event);

          expect(event.preventDefault).not.toHaveBeenCalled();
        });
      });

      it('should prevent pasting if `clipboardData` is undefined and `p-integer` is true', () => {
        enableInteger();
        const event = { preventDefault: jasmine.createSpy('preventDefault') } as any;

        component.onPaste(event);

        expect(event.preventDefault).toHaveBeenCalled();
      });

      it('shouldn`t prevent pasting decimals if `p-integer` is false', () => {
        const event = fakeTextEvent('12,5', 'clipboardData');

        component.onPaste(event);

        expect(event.preventDefault).not.toHaveBeenCalled();
      });
    });

    describe('onDrop:', () => {
      it('should prevent dropping decimals if `p-integer` is true', () => {
        enableInteger();
        const event = fakeTextEvent('12,5', 'dataTransfer');

        component.onDrop(event);

        expect(event.preventDefault).toHaveBeenCalled();
      });

      it('shouldn`t prevent dropping integers if `p-integer` is true', () => {
        enableInteger();
        const event = fakeTextEvent('42', 'dataTransfer');

        component.onDrop(event);

        expect(event.preventDefault).not.toHaveBeenCalled();
      });

      it('shouldn`t prevent dropping decimals if `p-integer` is false', () => {
        const event = fakeTextEvent('12,5', 'dataTransfer');

        component.onDrop(event);

        expect(event.preventDefault).not.toHaveBeenCalled();
      });
    });

    describe('extraValidation:', () => {
      it('should return `integer` error if the value is decimal and `p-integer` is true', () => {
        enableInteger();

        expect(component.validate(new UntypedFormControl(12.7))).toEqual({ integer: { valid: false } });
        expect(component.validate(new UntypedFormControl('-3.5'))).toEqual({ integer: { valid: false } });
      });

      it('should return null if the value is integer or empty and `p-integer` is true', () => {
        enableInteger();

        expect(component.validate(new UntypedFormControl(12))).toBeNull();
        expect(component.validate(new UntypedFormControl(0))).toBeNull();
        expect(component.validate(new UntypedFormControl(null))).toBeNull();
        expect(component.validate(new UntypedFormControl(''))).toBeNull();
      });

      it('should return `number` error instead of `integer` if the value is invalid on blur', () => {
        enableInteger();
        component['invalidInputValueOnBlur'] = true;

        expect(component.validate(new UntypedFormControl('Valor Inválido'))).toEqual({ number: { valid: false } });
      });

      it('should return `integer` error before `max` error', () => {
        enableInteger();
        component.max = 12;

        expect(component.validate(new UntypedFormControl(12.7))).toEqual({ integer: { valid: false } });
      });

      it('should call `markForCheck` while the value is decimal and once it becomes valid', () => {
        enableInteger();
        const markForCheck = spyOn(component['cd'], 'markForCheck');

        component.validate(new UntypedFormControl(12.7));
        component.validate(new UntypedFormControl(12));

        expect(markForCheck).toHaveBeenCalledTimes(2);

        markForCheck.calls.reset();
        component.validate(new UntypedFormControl(13));

        expect(markForCheck).not.toHaveBeenCalled();
      });

      it('should return null for decimal values if `p-integer` is false', () => {
        expect(component.validate(new UntypedFormControl(12.7))).toBeNull();
      });
    });

    describe('getErrorPatternMessage:', () => {
      const setInvalidState = () => {
        component.inputEl.nativeElement.value = '12.7';
        component.el.nativeElement.classList.add('ng-invalid', 'ng-dirty');
      };

      it('should return the default literal if the value is decimal and `p-error-pattern` is empty', () => {
        enableInteger();
        component.errorPattern = '';
        component.validate(new UntypedFormControl(12.7));
        setInvalidState();

        expect(component.getErrorPatternMessage()).toBe(component.literals.integer);
      });

      it('should return `p-error-pattern` if it is defined and the value is decimal', () => {
        enableInteger();
        component.errorPattern = 'Somente inteiros';
        component.validate(new UntypedFormControl(12.7));
        setInvalidState();

        expect(component.getErrorPatternMessage()).toBe('Somente inteiros');
      });

      it('should return empty string if the value is decimal but the field is not invalid', () => {
        enableInteger();
        component.errorPattern = '';
        component.validate(new UntypedFormControl(12.7));

        expect(component.getErrorPatternMessage()).toBe('');
      });

      it('should return empty string after the value becomes integer', () => {
        enableInteger();
        component.errorPattern = '';
        component.validate(new UntypedFormControl(12.7));
        component.validate(new UntypedFormControl(12));
        setInvalidState();

        expect(component.getErrorPatternMessage()).toBe('');
      });
    });

    describe('literals:', () => {
      it('should use the literals of the active language', () => {
        spyOn(TestBed.inject(PoLanguageService), 'getShortLanguage').and.returnValue('en');

        const englishComponent = TestBed.createComponent(PoNumberComponent).componentInstance;

        expect(englishComponent.literals).toEqual(poNumberLiteralsDefault.en);
      });

      it('should use portuguese literals if the active language is `pt`', () => {
        spyOn(TestBed.inject(PoLanguageService), 'getShortLanguage').and.returnValue('pt');

        const portugueseComponent = TestBed.createComponent(PoNumberComponent).componentInstance;

        expect(portugueseComponent.literals).toEqual(poNumberLiteralsDefault.pt);
      });
    });

    describe('native attributes:', () => {
      it('nativeMin: should round up `p-min` if `p-integer` is true', () => {
        enableInteger();

        component.min = 0.5;
        expect(component['nativeMin']).toBe(1);

        component.min = -1.5;
        expect(component['nativeMin']).toBe(-1);

        component.min = '2.1' as any;
        expect(component['nativeMin']).toBe(3);
      });

      it('nativeMax: should round down `p-max` if `p-integer` is true', () => {
        enableInteger();

        component.max = 10.7;
        expect(component['nativeMax']).toBe(10);

        component.max = -1.5;
        expect(component['nativeMax']).toBe(-2);
      });

      it('nativeMin and nativeMax: should keep empty limits if `p-integer` is true', () => {
        enableInteger();

        [undefined, null, ''].forEach(limit => {
          component.min = limit as any;
          component.max = limit as any;

          expect(component['nativeMin']).toBe(limit as any);
          expect(component['nativeMax']).toBe(limit as any);
        });
      });

      it('nativeMin and nativeMax: should keep the values if `p-integer` is false', () => {
        component.min = 0.5;
        component.max = 10.7;

        expect(component['nativeMin']).toBe(0.5);
        expect(component['nativeMax']).toBe(10.7);
      });

      it('nativeStep: should round up decimal steps with minimum 1 if `p-integer` is true', () => {
        enableInteger();
        const steps = { '0.5': '1', '2.5': '3', '5': '5', '11': '11', 'any': '1', '0': '1', '-2': '1' };

        Object.entries(steps).forEach(([step, expected]) => {
          component.step = step;
          expect(component['nativeStep']).toBe(expected);
        });

        component.step = undefined;
        expect(component['nativeStep']).toBe('1');
      });

      it('nativeStep: should keep `p-step` if `p-integer` is false', () => {
        component.step = '0.5';

        expect(component['nativeStep']).toBe('0.5');
      });
    });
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
      let execCommandSpy: jasmine.Spy;

      const beforeInput = (data: string | null, cancelable = true) => {
        const event = new InputEvent('beforeinput', { data, inputType: 'insertText', cancelable, bubbles: true });
        input.dispatchEvent(event);
        return event;
      };

      const typeInsertion = (text: string, inputType = 'insertText') => {
        input.value = text;
        input.dispatchEvent(new InputEvent('input', { inputType, data: '-' }));
      };

      // Simula o campo nativo: a inserção do dígito de teste só torna o texto válido quando o texto era apenas '-'.
      const mockProbe = (isSignOnly: boolean, valueAfterProbe = '-0') => {
        execCommandSpy.and.callFake((command: string) => {
          if (command === 'insertText') {
            // Eventos disparados pela inserção de teste devem ser ignorados pelo componente.
            beforeInput('0');
            input.dispatchEvent(new InputEvent('input', { inputType: 'insertText', data: '0' }));
            mockBadInput(!isSignOnly);
            input.value = isSignOnly ? valueAfterProbe : '';
          } else {
            mockBadInput(true);
            input.value = '';
          }
          return true;
        });
      };

      beforeEach(() => {
        execCommandSpy = spyOn(document, 'execCommand').and.returnValue(false);
      });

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

      it('should keep "-" typed over the fully selected text (the probe digit makes the text valid) and allow the following digit', () => {
        input.value = '5';
        beforeInput('-');
        mockProbe(true);
        mockBadInput(true);

        typeInsertion('');

        expect(execCommandSpy).toHaveBeenCalledWith('insertText', false, '0');
        expect(execCommandSpy).toHaveBeenCalledWith('delete');
        expect(input.value).toBe('');
        expect(onChange).toHaveBeenCalledTimes(1);
        expect(onChange).toHaveBeenCalledWith(null);

        execCommandSpy.and.returnValue(false);
        mockBadInput(false);
        type('-3');

        expect(input.value).toBe('-3');
        expect(onChange).toHaveBeenCalledWith(-3);
      });

      describe('undo and redo after "-" over the selected text (the probe digit must not leak):', () => {
        const history = (inputType: string, cancelable = true) => {
          const event = new InputEvent('beforeinput', { inputType, cancelable, bubbles: true });
          input.dispatchEvent(event);
          return event;
        };

        const signOverSelectedText = () => {
          input.value = '5';
          beforeInput('-');
          mockProbe(true);
          mockBadInput(true);
          typeInsertion('');
          execCommandSpy.and.returnValue(false);
          onChange.calls.reset();
        };

        it('should cancel the undo, restore the text before the "-" and update the model', () => {
          signOverSelectedText();

          const event = history('historyUndo');

          expect(event.defaultPrevented).toBeTrue();
          expect(input.value).toBe('5');
          expect(onChange).toHaveBeenCalledOnceWith(5);
          expect(component['textBeforeProbe']).toBeNull();
        });

        it('should restore the text after typing digits and then undoing', () => {
          signOverSelectedText();
          mockBadInput(false);
          beforeInput('3');
          type('-3');

          history('historyUndo');

          expect(input.value).toBe('5');
          expect(onChange).toHaveBeenCalledWith(5);
        });

        it('should verify the async error when the undo restores the text and the trigger mode is `changeModel`', () => {
          component.errorAsyncProperties = { errorAsync: () => null, triggerMode: 'changeModel' } as any;
          spyOn(component, 'verifyErrorAsync');
          signOverSelectedText();

          history('historyUndo');

          expect(component.verifyErrorAsync).toHaveBeenCalled();
        });

        it('should cancel the redo without changing the field nor the model, and keep handling the undo', () => {
          signOverSelectedText();

          const event = history('historyRedo');

          expect(event.defaultPrevented).toBeTrue();
          expect(input.value).toBe('');
          expect(onChange).not.toHaveBeenCalled();

          history('historyUndo');

          expect(input.value).toBe('5');
          expect(onChange).toHaveBeenCalledOnceWith(5);
        });

        it('should never emit "-0" nor 0 when the undo is canceled', () => {
          signOverSelectedText();

          history('historyUndo');

          expect(onChange).not.toHaveBeenCalledWith(-0);
          expect(onChange).not.toHaveBeenCalledWith(0);
          expect(input.value).not.toContain('0');
        });

        it('should restore the text on `input` when the history event isn`t cancelable (undo and redo)', () => {
          signOverSelectedText();

          expect(history('historyUndo', false).defaultPrevented).toBeFalse();
          expect(input.value).toBe('');

          input.value = '-0';
          input.dispatchEvent(new InputEvent('input', { inputType: 'historyUndo' }));

          expect(input.value).toBe('5');
          expect(onChange).toHaveBeenCalledOnceWith(5);
        });

        it('should restore the text on `input` for a redo that wasn`t canceled', () => {
          signOverSelectedText();

          input.value = '-0';
          input.dispatchEvent(new InputEvent('input', { inputType: 'historyRedo' }));

          expect(input.value).toBe('5');
          expect(onChange).toHaveBeenCalledOnceWith(5);
        });

        it('shouldn`t intercept undo and redo when the probe wasn`t used', () => {
          input.value = '5';
          beforeInput('3');

          expect(history('historyUndo').defaultPrevented).toBeFalse();
          expect(history('historyRedo').defaultPrevented).toBeFalse();

          input.value = '7';
          input.dispatchEvent(new InputEvent('input', { inputType: 'historyUndo' }));

          expect(input.value).toBe('7');
          expect(onChange).toHaveBeenCalledWith(7);
        });

        it('shouldn`t intercept `input` events without `inputType` after the probe', () => {
          signOverSelectedText();

          input.value = '4';
          input.dispatchEvent(new Event('input'));

          expect(input.value).toBe('4');
          expect(component['textBeforeProbe']).toBe('5');
        });

        it('should stop intercepting the history when the field value is written by the model', () => {
          signOverSelectedText();

          component.writeValueModel(9);

          expect(component['textBeforeProbe']).toBeNull();
          expect(history('historyUndo').defaultPrevented).toBeFalse();
        });

        it('should stop intercepting the history when the component reverts the text', () => {
          signOverSelectedText();
          input.value = '5';
          beforeInput('-');
          mockBadInput(true);

          typeInsertion('');

          expect(component['textBeforeProbe']).toBeNull();
        });

        it('should stop intercepting the history when the text is cut by `p-maxlength`', () => {
          signOverSelectedText();
          component.maxlength = 2;
          mockBadInput(false);

          type('-123');

          expect(input.value).toBe('-12');
          expect(component['textBeforeProbe']).toBeNull();
        });
      });

      it('should revert "-" when the probe digit doesn`t make the text valid (partial selection or "-" after digits)', () => {
        input.value = '15';
        beforeInput('-');
        mockProbe(false);
        mockBadInput(true);

        typeInsertion('');

        expect(execCommandSpy).toHaveBeenCalledWith('delete');
        expect(input.value).toBe('15');
        expect(onChange).not.toHaveBeenCalled();
      });

      it('should revert when the probe digit makes the text valid only because of an exponent (ex.: "1e")', () => {
        input.value = '1';
        beforeInput('e');
        mockProbe(true, '11e0');
        mockBadInput(true);

        typeInsertion('');

        expect(input.value).toBe('1');
        expect(onChange).not.toHaveBeenCalled();
      });

      it('should revert and not remove any text when the probe digit can`t be inserted', () => {
        input.value = '5';
        beforeInput('-');
        mockBadInput(true);

        typeInsertion('');

        expect(execCommandSpy).toHaveBeenCalledOnceWith('insertText', false, '0');
        expect(input.value).toBe('5');
      });

      it('should restore the probe state even if inserting the probe digit throws', () => {
        input.value = '5';
        beforeInput('-');
        execCommandSpy.and.throwError('execCommand failed');
        mockBadInput(true);

        expect(() => component.eventOnInput({ inputType: 'insertText', target: input })).toThrowError(
          'execCommand failed'
        );

        execCommandSpy.and.returnValue(false);
        mockBadInput(false);
        beforeInput('1');
        type('51');

        expect(onChange).toHaveBeenCalledWith(51);
      });

      it('shouldn`t consider the previous text when the field is empty', () => {
        beforeInput('-');

        mockBadInput(true);
        typeInsertion('');

        expect(execCommandSpy).not.toHaveBeenCalled();
        expect(onChange).toHaveBeenCalledWith(null);
      });

      it('shouldn`t revert nor probe an IME composition (`insertCompositionText`)', () => {
        input.value = '15';
        beforeInput('-');

        mockBadInput(true);
        typeInsertion('', 'insertCompositionText');

        expect(execCommandSpy).not.toHaveBeenCalled();
        expect(onChange).toHaveBeenCalledWith(null);
      });

      it('should still revert the committed IME text (`insertFromComposition`)', () => {
        input.value = '15';
        beforeInput('-');

        mockBadInput(true);
        typeInsertion('', 'insertFromComposition');

        expect(input.value).toBe('15');
        expect(onChange).not.toHaveBeenCalled();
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

      it('shouldn`t register the text nor prevent the event while the probe digit is inserted', () => {
        input.value = '15';
        beforeInput('-');
        mockBadInput(true);

        component['probing'] = true;
        input.value = '99';

        expect(beforeInput('+').defaultPrevented).toBeFalse();
        expect(component['lastText']).toBe('15');
      });
    });

    // Eventos reais do navegador (`beforeinput`/`input` gerados por `execCommand`, sem simular `validity`).
    // O navegador recusa um `execCommand` aninhado em outro (o dígito de teste inserido pelo componente durante o
    // `input` gerado aqui). Por isso o '-' sobre o texto selecionado (que depende do dígito de teste) é coberto no
    // teste com `execCommand` simulado e no app de exemplo, com teclas reais.
    describe('real browser events:', () => {
      const insert = (text: string) => document.execCommand('insertText', false, text);

      beforeEach(() => {
        document.body.appendChild(fixture.nativeElement);
        input.focus();
      });

      afterEach(() => fixture.nativeElement.remove());

      it('should keep "-" typed in an empty field and accept the following digits', () => {
        insert('-');

        expect(input.validity.badInput).toBeTrue();
        expect(onChange).toHaveBeenCalledOnceWith(null);

        insert('3');

        expect(input.value).toBe('-3');
        expect(onChange).toHaveBeenCalledWith(-3);
      });

      it('should revert "-" typed after the digits', () => {
        component.writeValueModel(15);
        document.getSelection().collapse(input.parentNode, 0);
        input.focus();
        onChange.calls.reset();

        insert('-');

        expect(input.value).toBe('15');
        expect(input.validity.badInput).toBeFalse();
        expect(onChange).not.toHaveBeenCalled();
      });

      it('should revert a partially selected text replaced by "-"', () => {
        component.writeValueModel(15);
        input.focus();
        const selection = document.getSelection();

        (selection as any).modify('extend', 'backward', 'character');
        onChange.calls.reset();
        insert('-');

        expect(input.value).toBe('15');
        expect(input.validity.badInput).toBeFalse();
        expect(onChange).not.toHaveBeenCalled();
      });

      it('should prevent "+" and keep the text', () => {
        component.writeValueModel(5);
        input.select();

        insert('+');

        expect(input.value).toBe('5');
      });

      it('should limit the digits after "-" to `p-maxlength`, not counting the sign', () => {
        component.maxlength = 3;
        input.select();

        insert('-');
        insert('1234');

        expect(input.value).toBe('-123');
        expect(onChange).toHaveBeenCalledWith(-123);
      });
    });
  });
});
