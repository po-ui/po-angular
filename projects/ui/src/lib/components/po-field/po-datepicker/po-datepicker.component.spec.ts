import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, SimpleChanges, ViewChild } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';

import { PoUtils as UtilsFunctions } from '../../../utils/util';
import { PoPickerMouseDownGuard } from '../../../utils/po-picker-mouse-down-guard';

import { PoCalendarService } from '../../po-calendar/services/po-calendar.service';
import { PoCalendarLangService } from '../../po-calendar/services/po-calendar.lang.service';

import { PoDatepickerComponent } from './po-datepicker.component';
import { PoDatepickerIsoFormat } from './enums/po-datepicker-iso-format.enum';

import { PoDatepickerModule } from './po-datepicker.module';
import { of, Subscription } from 'rxjs';
import { PoKeyCodeEnum } from '../../../enums/po-key-code.enum';
import { PoButtonComponent } from '../../po-button';

function keyboardEvents(event: string, keyCode: number) {
  const eventKeyBoard = document.createEvent('KeyboardEvent');
  eventKeyBoard.initEvent(event, true, true);
  Object.defineProperty(eventKeyBoard, 'keyCode', { 'value': keyCode, configurable: true });
  return eventKeyBoard;
}

describe('PoDatepickerComponent:', () => {
  let component: PoDatepickerComponent;
  let fixture: ComponentFixture<PoDatepickerComponent>;
  const fakeSubscription = <any>{ unsubscribe: () => {} };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PoDatepickerModule],
      providers: [PoCalendarService, PoCalendarLangService]
    }).compileComponents();

    fixture = TestBed.createComponent(PoDatepickerComponent);
    component = fixture.componentInstance;
    component.label = 'Label de teste';
    component.help = 'Help de teste';
    component.locale = 'pt';
    component.autoFocus = true;
    component.clean = true;
    component.minDate = new Date(2017, 1, 1);
    component.maxDate = new Date(2017, 11, 10);
    component.date = new Date();
  });

  describe('Properties:', () => {
    it('autocomplete: should return `off` if `noAutocomplete` is true', () => {
      component.noAutocomplete = true;

      expect(component.autocomplete).toBe('off');
    });

    it('autocomplete: should return `on` if `noAutocomplete` is false', () => {
      component.noAutocomplete = false;

      expect(component.autocomplete).toBe('on');
    });
  });

  it('should have american format (dd/mm/yyyy) because of locale is different of "en"', () => {
    expect(component.format).toBe('dd/mm/yyyy');
  });

  it('should call write value when pass Date', () => {
    component.writeValue(new Date(2017, 7, 5));

    expect(component.hour.toString().substring(0, 9)).toBe('T00:00:00');
  });

  it('should call write value when pass string with month and day less then 10', () => {
    component.writeValue('2017-05-05T00:00:00-03:00');

    expect(component.hour).toBe('T00:00:00-03:00');
  });

  it('should set `` to Date in WriteValue, because it`s an invalid value', () => {
    component.inputEl.nativeElement.value = '12/12/2000';

    component.writeValue('2017-ABC-15T00:00:00-03:00');
    expect(component.date).toBeUndefined();

    component.writeValue('2017-05-05T');
    expect(component.date).toBeUndefined();

    component.writeValue('2018-02-11T11:46Z');
    expect(component.date).toBeUndefined();

    fixture.detectChanges();
    expect(component.inputEl.nativeElement.value).toBe('');
  });

  it('should do nothing when inputEl is not defined', () => {
    component.inputEl = undefined as any;

    const initialDate = new Date(2020, 1, 1);
    component.date = initialDate;

    const spyControlModel = spyOn(component as any, 'controlModel');
    const spyVerifyError = spyOn(component as any, 'verifyErrorAsync');
    const spyCallOnChange = spyOn(component as any, 'callOnChange');

    component.writeValue('2017-05-05');

    expect(component.date).toBe(initialDate);
    expect(spyControlModel).not.toHaveBeenCalled();
    expect(spyVerifyError).not.toHaveBeenCalled();
    expect(spyCallOnChange).not.toHaveBeenCalled();
  });

  it('should be pass the date when you are within the period', () => {
    const input = fixture.debugElement.nativeElement.querySelector('input');
    input.value = '02/02/2017';
    component.format = 'dd/mm/aaaa';
    component['objMask'].valueToModel = '02/02/2017';

    spyOn(component, 'callOnChange');

    input.dispatchEvent(keyboardEvents('keypress', 13));
    input.dispatchEvent(keyboardEvents('keydown', 13));
    input.dispatchEvent(keyboardEvents('keyup', 13));

    expect(component.callOnChange).toHaveBeenCalled();
  });

  it('should be dated below period', () => {
    const input = fixture.debugElement.nativeElement.querySelector('input');
    input.value = '01/01/2000';
    component.format = 'dd/mm/aaaa';
    component['objMask'].valueToModel = '01/01/2000';

    spyOn(component, 'callOnChange');

    input.dispatchEvent(keyboardEvents('keypress', 13));
    input.dispatchEvent(keyboardEvents('keydown', 13));
    input.dispatchEvent(keyboardEvents('keyup', 13));

    expect(component.callOnChange).toHaveBeenCalled();
  });

  it('should be date above period', () => {
    const input = fixture.debugElement.nativeElement.querySelector('input');
    input.value = '01/01/2018';
    component.format = 'dd/mm/aaaa';
    component['objMask'].valueToModel = '01/01/2018';

    spyOn(component, 'callOnChange');

    input.dispatchEvent(keyboardEvents('keypress', 13));
    input.dispatchEvent(keyboardEvents('keydown', 13));
    input.dispatchEvent(keyboardEvents('keyup', 13));

    expect(component.callOnChange).toHaveBeenCalled();
  });

  it('simulate click out behavior the datepicker field read-only', () => {
    component.dialogPicker = undefined;

    spyOn(fixture.nativeElement, 'contains');

    component.wasClickedOnPicker(null);

    expect(fixture.nativeElement.contains).not.toHaveBeenCalled();
  });

  // Testes de mobile

  it('should call eventOnClick when have mobile', () => {
    spyOn(component, 'verifyMobile').and.returnValue(['Android']);

    const fakeEvent = {
      keyCode: 10,
      target: {
        blur: function (e: any) {},
        selectionStart: 0
      }
    };

    spyOn(fakeEvent.target, 'blur');
    component.eventOnClick.call(component, fakeEvent);
    expect(fakeEvent.target.blur).toHaveBeenCalled();
  });

  it('should call eventOnClick when not have mobile', () => {
    spyOn(component, 'verifyMobile').and.returnValue(undefined);

    const fakeEvent = {
      keyCode: 10,
      target: {
        value: ''
      }
    };
    fixture.detectChanges();

    spyOn(component['objMask'], 'click');
    component.eventOnClick.call(component, fakeEvent);
    expect(component['objMask'].click).toHaveBeenCalled();
  });

  it('should call onBlur emit', () => {
    component['onTouchedModel'] = () => {};

    spyOn(component.onblur, 'emit');
    spyOn(component, <any>'onTouchedModel');

    const fakeEvent = {
      keyCode: 10,
      target: {
        value: ''
      }
    };
    fixture.detectChanges();
    component.eventOnBlur(fakeEvent);

    expect(component['onTouchedModel']).toHaveBeenCalled();
    expect(component.onblur.emit).toHaveBeenCalled();
  });

  describe('hasInvalidClass', () => {
    it('should handle all validation scenarios', () => {
      const nativeElement = component.el.nativeElement;

      nativeElement.classList.add('ng-invalid', 'ng-dirty');
      component.inputEl.nativeElement.value = 'valor';
      component.showErrorMessageRequired = false;

      expect(component.hasInvalidClass()).toBeTrue();

      nativeElement.classList.remove('ng-invalid');
      expect(component.hasInvalidClass()).toBeFalse();

      nativeElement.classList.add('ng-invalid');
      nativeElement.classList.remove('ng-dirty');
      expect(component.hasInvalidClass()).toBeFalse();

      nativeElement.classList.add('ng-dirty');
      component.inputEl.nativeElement.value = '';
      component.showErrorMessageRequired = false;
      expect(component.hasInvalidClass()).toBeFalse();

      component.showErrorMessageRequired = true;
      component.required = true;
      component['hasValidatorRequired'] = false;
      expect(component.hasInvalidClass()).toBeTrue();

      component.required = false;
      component['hasValidatorRequired'] = true;
      expect(component.hasInvalidClass()).toBeTrue();

      component.required = false;
      component['hasValidatorRequired'] = false;
      expect(component.hasInvalidClass()).toBeFalse();
    });
  });

  it('should get error pattern with no error pattern', () => {
    const fakeThis = {
      errorPattern: '',
      hasInvalidClass: () => {}
    };

    expect(component.getErrorPattern.call(fakeThis)).toBe('');
    expect(fixture.debugElement.nativeElement.querySelector('.po-field-container-bottom-text-error')).toBeNull();
  });

  it('should get error pattern with error pattern', () => {
    const fakeThis = {
      errorPattern: 'erro',
      hasInvalidClass: () => true
    };

    expect(component.getErrorPattern.call(fakeThis)).toBe('erro');

    component.errorPattern = 'MENSAGEM DE ERRO';
    component.hasInvalidClass = () => true;
    fixture.detectChanges();
    const content = fixture.debugElement.nativeElement
      .querySelector('.po-field-container-bottom-text-error')
      .innerHTML.toString();

    expect(content.indexOf('MENSAGEM DE ERRO') > -1).toBeTruthy();
  });

  describe('Methods:', () => {
    const poCalendarContentOffset = 8;

    const fakeEvent = {
      target: {
        value: undefined
      }
    };

    it('should set displayAdditionalHelp to false when label changes', () => {
      component.displayAdditionalHelp = true;

      const changes: SimpleChanges = {
        label: {
          currentValue: 'New label',
          previousValue: 'Old label',
          firstChange: false,
          isFirstChange: () => false
        }
      };

      component.ngOnChanges(changes);

      expect(component.displayAdditionalHelp).toBeFalse();
    });

    it('should not change displayAdditionalHelp when label is not in changes', () => {
      component.displayAdditionalHelp = true;

      const changes: SimpleChanges = {
        otherInput: {
          currentValue: 'value',
          previousValue: 'old',
          firstChange: false,
          isFirstChange: () => false
        }
      };

      component.ngOnChanges(changes);

      expect(component.displayAdditionalHelp).toBeTrue();
    });

    it('ngOnDestroy: should call `removeListeners`.', () => {
      const removeListener = spyOn(component, <any>'removeListeners');
      component.ngOnDestroy();
      expect(removeListener).toHaveBeenCalled();
    });

    it('ngOnDestroy: should unsubscribe `subscriptionValidator` on destroy', () => {
      component['subscriptionValidator'] = fakeSubscription;

      spyOn(component['subscriptionValidator'], <any>'unsubscribe');

      component.ngOnDestroy();

      expect(component['subscriptionValidator'].unsubscribe).toHaveBeenCalled();
    });

    describe('emitAdditionalHelp:', () => {
      it('should emit additionalHelp when isAdditionalHelpEventTriggered returns true', () => {
        spyOn(component.additionalHelp, 'emit');
        spyOn(component as any, 'isAdditionalHelpEventTriggered').and.returnValue(true);

        component.emitAdditionalHelp();

        expect(component.additionalHelp.emit).toHaveBeenCalled();
      });

      it('should not emit additionalHelp when isAdditionalHelpEventTriggered returns false', () => {
        spyOn(component.additionalHelp, 'emit');
        spyOn(component as any, 'isAdditionalHelpEventTriggered').and.returnValue(false);

        component.emitAdditionalHelp();

        expect(component.additionalHelp.emit).not.toHaveBeenCalled();
      });

      it('should include additionalHelp when event is triggered', () => {
        spyOn(component as any, 'isAdditionalHelpEventTriggered').and.returnValue(true);
        component.additionalHelp = new EventEmitter<any>();

        const result = component.setHelper('label', 'tooltip');

        expect(result).toBeDefined();
      });
    });

    it('focus: should call `focus` of datepicker', () => {
      component.inputEl = {
        nativeElement: {
          focus: () => {}
        }
      };

      spyOn(component.inputEl.nativeElement, 'focus');

      component.focus();

      expect(component.inputEl.nativeElement.focus).toHaveBeenCalled();
    });

    it('focus: should`t call `focus` of datepicker if `disabled`', () => {
      component.inputEl = {
        nativeElement: {
          focus: () => {}
        }
      };
      component.disabled = true;

      spyOn(component.inputEl.nativeElement, 'focus');

      component.focus();

      expect(component.inputEl.nativeElement.focus).not.toHaveBeenCalled();
    });

    describe('getAdditionalHelpTooltip:', () => {
      it('should return null when isAdditionalHelpEventTriggered returns true', () => {
        spyOn(component as any, 'isAdditionalHelpEventTriggered').and.returnValue(true);

        const result = component.getAdditionalHelpTooltip();

        expect(result).toBeNull();
      });

      it('should return additionalHelpTooltip when isAdditionalHelpEventTriggered returns false', () => {
        const tooltip = 'Test Tooltip';
        component.additionalHelpTooltip = tooltip;
        spyOn(component as any, 'isAdditionalHelpEventTriggered').and.returnValue(false);

        const result = component.getAdditionalHelpTooltip();

        expect(result).toBe(tooltip);
      });

      it('should return undefined when additionalHelpTooltip is undefined and isAdditionalHelpEventTriggered returns false', () => {
        component.additionalHelpTooltip = undefined;
        spyOn(component as any, 'isAdditionalHelpEventTriggered').and.returnValue(false);

        const result = component.getAdditionalHelpTooltip();

        expect(result).toBeUndefined();
      });
    });

    it(`clear: should update model to 'undefined', update 'valueBeforeChange' with 'formatToDate' return,
      call 'controlModel' and 'formatToDate'.`, () => {
      const dateMock = new Date(2018, 0, 1);
      component.date = dateMock;

      spyOn(component, <any>'controlChangeEmitter');
      spyOn(component, <any>'formatToDate').and.returnValue('2018/01/01');
      spyOn(component, 'controlModel');

      component.clear();

      expect(component.date).toBe(undefined);
      expect(component['valueBeforeChange']).toBe('2018/01/01');
      expect(component.controlModel).toHaveBeenCalledWith(undefined);
      expect(component['controlChangeEmitter']).toHaveBeenCalled();
      expect(component['formatToDate']).toHaveBeenCalledWith(dateMock);
    });

    describe('clearAndFocus', () => {
      it('should call clear method and focus on input element', fakeAsync(() => {
        const clearSpy = spyOn(component, 'clear');
        const focusSpy = spyOn(component, 'focus');

        component.clearAndFocus();

        expect(clearSpy).toHaveBeenCalled();

        tick(200);

        expect(focusSpy).toHaveBeenCalled();
      }));
    });

    describe('onKeyup', () => {
      let mockEvent: any;

      beforeEach(() => {
        mockEvent = { target: component.inputEl.nativeElement };

        spyOn(component['objMask'], 'keyup');
        spyOn(component, 'controlModel');
        spyOn(component, 'getDateFromString').and.returnValue(new Date('2024-01-01'));
      });

      it('should return early when readonly is true or target is different', () => {
        component.readonly = true;
        component.onKeyup(mockEvent);
        expect(component['objMask'].keyup).not.toHaveBeenCalled();
        expect(component.controlModel).not.toHaveBeenCalled();

        component.readonly = false;
        component.onKeyup({ target: document.createElement('div') });
        expect(component['objMask'].keyup).not.toHaveBeenCalled();
        expect(component.controlModel).not.toHaveBeenCalled();
      });

      it('should call keyup and update model when valueToModel has length >= 10', () => {
        component['objMask'].valueToModel = '25/12/2024';
        component.inputEl.nativeElement.value = '25/12/2024';
        const expectedDate = new Date('2024-01-01');

        component.onKeyup(mockEvent);

        expect(component['objMask'].keyup).toHaveBeenCalledWith(mockEvent);
        expect(component.getDateFromString).toHaveBeenCalledWith('25/12/2024');
        expect(component.controlModel).toHaveBeenCalledWith(expectedDate);
        expect(component.date).toEqual(expectedDate);
      });

      it('should set date to undefined when valueToModel has length < 10', () => {
        component['objMask'].valueToModel = '25/12/2';
        component.date = new Date();
        component.inputEl.nativeElement.value = '25/12/2';

        component.onKeyup(mockEvent);

        expect(component['objMask'].keyup).toHaveBeenCalledWith(mockEvent);
        expect(component.date).toBeUndefined();
        expect(component.controlModel).toHaveBeenCalledWith(undefined);
      });

      it('should set date to undefined when valueToModel is empty string', () => {
        component['objMask'].valueToModel = '';
        component.date = new Date();

        component.onKeyup(mockEvent);

        expect(component['objMask'].keyup).toHaveBeenCalledWith(mockEvent);
        expect(component.date).toBeUndefined();
        expect(component.controlModel).toHaveBeenCalledWith(undefined);
      });

      it('should set date to undefined when valueToModel is null', () => {
        component['objMask'].valueToModel = null;
        component.date = new Date();

        component.onKeyup(mockEvent);

        expect(component['objMask'].keyup).toHaveBeenCalledWith(mockEvent);
        expect(component.date).toBeUndefined();
        expect(component.controlModel).not.toHaveBeenCalled();
      });
    });

    describe('onKeydown', () => {
      let fakeEvent: KeyboardEvent;
      let mockObjMask: { keydown: jasmine.Spy };

      beforeEach(() => {
        fakeEvent = new KeyboardEvent('keydown', { key: 'Enter' });
        mockObjMask = { keydown: jasmine.createSpy() };
        component['objMask'] = mockObjMask;
      });

      it('should do nothing if readonly is true', () => {
        component.readonly = true;
        spyOn(component, 'togglePicker');

        component.onKeydown(fakeEvent);

        expect(component.togglePicker).not.toHaveBeenCalled();
        expect(mockObjMask.keydown).not.toHaveBeenCalled();
      });

      describe('when Escape key is pressed and visible is true', () => {
        beforeEach(() => {
          component.visible = true;
          const mockTarget = document.createElement('div');
          fakeEvent = new KeyboardEvent('keydown', { key: 'Escape' });
          Object.defineProperty(fakeEvent, 'target', { value: mockTarget, configurable: true });
        });

        it('should call togglePicker(false) and preventDefault', () => {
          spyOn(fakeEvent, 'preventDefault');
          spyOn(fakeEvent, 'stopPropagation');
          spyOn(component, 'togglePicker');
          component.onKeydown(fakeEvent);
          expect(component.togglePicker).toHaveBeenCalledWith(false);
          expect(fakeEvent.preventDefault).toHaveBeenCalled();
          expect(fakeEvent.stopPropagation).toHaveBeenCalled();
        });
      });

      it('should call togglePicker() on Tab + Shift in an input element', () => {
        component.visible = true;
        fakeEvent = new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true });
        const mockInputElement = document.createElement('input');
        spyOn(component, 'togglePicker');

        Object.defineProperty(fakeEvent, 'target', { value: mockInputElement, configurable: true });

        component.onKeydown(fakeEvent);

        expect(component.togglePicker).toHaveBeenCalled();
      });

      it('should emit event when field is focused', () => {
        const fakeEvent = new KeyboardEvent('keydown', { key: 'Enter' });

        spyOn(component.keydown, 'emit');
        spyOnProperty(document, 'activeElement', 'get').and.returnValue(component.inputEl.nativeElement);

        component.onKeyDown(fakeEvent);

        expect(component.keydown.emit).toHaveBeenCalled();
      });
    });

    describe('ngAfterViewInit:', () => {
      it('should not throw error when iconDatepicker is undefined', () => {
        component.iconDatepicker = undefined;

        spyOn(component, 'focus');
        spyOn(component as any, 'setDialogPickerStyleDisplay');

        const fnCall = () => component.ngAfterViewInit();

        expect(fnCall).not.toThrow();
      });

      it('should not call renderer.setAttribute when iconDatepicker is undefined', () => {
        component.iconDatepicker = undefined;

        spyOn(component, 'focus');
        spyOn(component as any, 'setDialogPickerStyleDisplay');
        const setAttributeSpy = spyOn(component['renderer'], 'setAttribute');

        component.ngAfterViewInit();

        expect(setAttributeSpy).not.toHaveBeenCalled();
      });

      it('should call renderer.setAttribute with aria-label when iconDatepicker is defined', () => {
        component.iconDatepicker = {
          buttonElement: {
            nativeElement: document.createElement('button')
          }
        } as any;

        spyOn(component, 'focus');
        spyOn(component as any, 'setDialogPickerStyleDisplay');
        const setAttributeSpy = spyOn(component['renderer'], 'setAttribute');

        component.ngAfterViewInit();

        expect(setAttributeSpy).toHaveBeenCalledWith(
          component.iconDatepicker.buttonElement.nativeElement,
          'aria-label',
          component.literals.open
        );
      });

      it('should call focus when autoFocus is true', () => {
        component.autoFocus = true;
        component.iconDatepicker = {
          buttonElement: {
            nativeElement: document.createElement('button')
          }
        } as any;

        spyOn(component, 'focus');
        spyOn(component as any, 'setDialogPickerStyleDisplay');
        spyOn(component['renderer'], 'setAttribute');

        component.ngAfterViewInit();

        expect(component.focus).toHaveBeenCalled();
      });

      it('should not call focus when autoFocus is false', () => {
        component.autoFocus = false;
        component.iconDatepicker = {
          buttonElement: {
            nativeElement: document.createElement('button')
          }
        } as any;

        spyOn(component, 'focus');
        spyOn(component as any, 'setDialogPickerStyleDisplay');
        spyOn(component['renderer'], 'setAttribute');

        component.ngAfterViewInit();

        expect(component.focus).not.toHaveBeenCalled();
      });
    });

    it('togglePicker: should keep the component invisible when `disabled` and `readonly` is true', () => {
      component.disabled = true;
      component.readonly = true;

      component.togglePicker();

      expect(component.visible).toBeFalse();
    });

    it('togglePicker: should call `closeCalendar` when `disabled`, `readonly` is false and `visible` is true', () => {
      component.disabled = false;
      component.readonly = false;
      component.visible = true;

      component.iconDatepicker = {
        buttonElement: {
          nativeElement: document.createElement('button')
        }
      } as PoButtonComponent;

      spyOn(component, <any>'closeCalendar');
      component.togglePicker();

      expect(component['closeCalendar']).toHaveBeenCalled();
    });

    describe('eventOnBlur:', () => {
      let setupTest;

      beforeEach(() => {
        setupTest = (tooltip: string, displayHelp: boolean, additionalHelpEvent: any) => {
          component.additionalHelpTooltip = tooltip;
          component.displayAdditionalHelp = displayHelp;
          component.additionalHelp = additionalHelpEvent;
          spyOn(component, 'showAdditionalHelp');
        };
      });

      it('should not call showAdditionalHelp when tooltip is not displayed', () => {
        setupTest('Mensagem de apoio adicional.', false, { observed: false });
        const fakeEvent = { target: { value: '' } };

        component.eventOnBlur(fakeEvent);
        expect(component.showAdditionalHelp).not.toHaveBeenCalled();
      });

      it('should not call showAdditionalHelp when additionalHelp event is true', () => {
        setupTest('Mensagem de apoio adicional.', true, { observed: true });
        const fakeEvent = { target: { value: '' } };

        component.eventOnBlur(fakeEvent);
        expect(component.showAdditionalHelp).not.toHaveBeenCalled();
      });

      it('should call `controlModel` if have a `objMask.valueToModel equal or greater than 10`', () => {
        fakeEvent.target.value = '06/11/2019';
        component.date = new Date(2017, 5, 2);
        component.inputEl.nativeElement.value = '06/11/2019';
        component['onTouchedModel'] = () => {};
        fixture.detectChanges();
        spyOn(component, <any>'verifyMobile').and.returnValue(false);
        spyOn(component, 'controlModel');
        spyOn(component, <any>'controlChangeEmitter');
        spyOn(component, <any>'onTouchedModel');

        component.eventOnBlur(fakeEvent);

        expect(component['onTouchedModel']).toHaveBeenCalled();
        expect(component.controlModel).toHaveBeenCalled();
        expect(component['controlChangeEmitter']).toHaveBeenCalled();
      });

      it('shouldn`t call `controlModel` if not have a `objMask.valueToModel`', () => {
        fakeEvent.target.value = undefined;
        component.date = new Date(2017, 5, 2);
        component.inputEl.nativeElement.value = '06/11/2019';
        component['onTouchedModel'] = () => {};
        fixture.detectChanges();

        spyOn(component, <any>'verifyMobile').and.returnValue(false);
        spyOn(component, 'controlModel');
        spyOn(component, <any>'onTouchedModel');

        component.eventOnBlur(fakeEvent);

        expect(component['onTouchedModel']).toHaveBeenCalled();
        expect(component.controlModel).not.toHaveBeenCalled();
      });

      it(`should call 'controlModel' with null if 'objMask.valueToModel.length' is lower than 10`, () => {
        fakeEvent.target.value = '05/02/20';
        component.date = new Date(2017, 5, 2);
        component.inputEl.nativeElement.value = '06/11/2019';
        component['onTouchedModel'] = () => {};
        fixture.detectChanges();
        spyOn(component, <any>'verifyMobile').and.returnValue(false);
        spyOn(component, 'controlModel');
        spyOn(component, <any>'onTouchedModel');

        component.eventOnBlur(fakeEvent);

        expect(component['onTouchedModel']).toHaveBeenCalled();
        expect(component.controlModel).toHaveBeenCalledWith(null);
      });

      it('shouldn´t throw error if onTouchedModel is falsy', () => {
        component['onTouchedModel'] = null;

        const fnError = () => component.eventOnBlur(fakeEvent);
        fixture.detectChanges();

        expect(fnError).not.toThrow();
      });
    });

    it('refreshDate: should call formatToDate when have a value', () => {
      spyOn(component, 'formatToDate');

      component.refreshValue(new Date(2018, 0, 1));

      expect(component.formatToDate).toHaveBeenCalled();
    });

    it('refreshDate: shouldn`t call formatToDate when not have a value', () => {
      spyOn(component, 'formatToDate');

      component.refreshValue(undefined);

      expect(component.formatToDate).not.toHaveBeenCalled();
    });

    describe('dateSelected:', () => {
      it('should clear, emit undefined and close calendar when event is empty string', fakeAsync(() => {
        const clearSpy = spyOn(component, 'clear');
        const closeSpy = spyOn(component as any, 'closeCalendar');
        const emitSpy = spyOn(component.onchange, 'emit');

        component.dateSelected('');

        expect(clearSpy).toHaveBeenCalled();
        expect(emitSpy).toHaveBeenCalledWith(undefined);

        expect(closeSpy).not.toHaveBeenCalled();

        tick(200);

        expect(closeSpy).toHaveBeenCalled();
      }));

      it('should set `calendar.visible` to false', () => {
        component.visible = true;
        component['onTouchedModel'] = () => {};

        spyOn(component, <any>'onTouchedModel');
        spyOn(component, <any>'togglePicker');

        component.dateSelected();

        expect(component['onTouchedModel']).toHaveBeenCalled();
        expect(component['togglePicker']).toHaveBeenCalled();
      });

      it('should call `controlModel` and `controlChangeEmitter`', () => {
        spyOn(component, 'controlModel');
        spyOn(component, <any>'controlChangeEmitter');

        component.dateSelected();

        expect(component.controlModel).toHaveBeenCalled();
        expect(component['controlChangeEmitter']).toHaveBeenCalled();
      });

      it('should call ´focus´ if ´verifyMobile´ returns ´false´.', () => {
        spyOn(component, 'verifyMobile').and.returnValue(<any>false);
        const spyInputFocus = spyOn(component.inputEl.nativeElement, 'focus');

        component.dateSelected();

        expect(spyInputFocus).toHaveBeenCalled();
      });

      it('shouldn´t call ´focus´ if ´verifyMobile´ returns ´true´.', () => {
        spyOn(component, 'verifyMobile').and.returnValue(<any>true);
        const spyInputFocus = spyOn(component.inputEl.nativeElement, 'focus');

        component.dateSelected();

        expect(spyInputFocus).not.toHaveBeenCalled();
      });

      it('should set input value to empty string when formatToDate returns null', () => {
        spyOn(component, 'formatToDate').and.returnValue(null);
        spyOn(component, 'controlModel');
        spyOn(component as any, 'controlChangeEmitter');
        spyOn(component as any, 'togglePicker');
        spyOn(component, 'verifyMobile').and.returnValue(<any>true);

        component.inputEl.nativeElement.value = 'old value';

        component.dateSelected();

        expect(component.inputEl.nativeElement.value).toBe('');
      });
    });

    it('formatToDate: should call `formatYear` with date year', () => {
      const date = new Date();
      spyOn(UtilsFunctions, 'formatYear');

      component.formatToDate(date);

      expect(UtilsFunctions.formatYear).toHaveBeenCalledWith(date.getFullYear());
    });

    it('formatToDate: shouldn`t call `formatYear` with date year', () => {
      component.format = 'dd/mm/yyyy';
      const newDate: Date = new Date(2019, 2, 28);
      const expectedData: any = '28/02/2019';

      spyOn(UtilsFunctions, 'formatYear').and.returnValue('2019');
      spyOn(UtilsFunctions, <any>'replaceFormatSeparator').and.returnValue('28/02/2019');

      const formattedDate = component.formatToDate(newDate);
      expect(formattedDate).toBe(expectedData);
    });

    it('formatToDate: should return `undefined` if `value` is undefined', () => {
      const value = undefined;

      expect(component.formatToDate(value)).toBeUndefined();
    });

    describe('showAdditionalHelp:', () => {
      let helperEl: any;
      beforeEach(() => {
        helperEl = {
          openHelperPopover: jasmine.createSpy('openHelperPopover'),
          closeHelperPopover: jasmine.createSpy('closeHelperPopover'),
          helperIsVisible: jasmine.createSpy('helperIsVisible').and.returnValue(false)
        };
      });

      it('should call closeHelperPopover and return early when helperIsVisible is true', () => {
        (component as any).label = '';
        component.additionalHelpTooltip = undefined;
        component.displayAdditionalHelp = false;

        helperEl.helperIsVisible.and.returnValue(true);
        component.helperEl = helperEl;
        spyOn(component as any, 'poHelperComponent').and.returnValue({});
        spyOn(component as any, 'isAdditionalHelpEventTriggered').and.returnValue(false);
        spyOn(component.additionalHelp, 'emit');

        const result = component.showAdditionalHelp();

        expect((component as any).poHelperComponent).toHaveBeenCalled();
        expect(component.helperEl.helperIsVisible).toHaveBeenCalled();
        expect(component.helperEl.closeHelperPopover).toHaveBeenCalledTimes(1);
        expect(component.helperEl.openHelperPopover).not.toHaveBeenCalled();
        expect(component.additionalHelp.emit).not.toHaveBeenCalled();
        expect(result).toBeUndefined();
        expect(component.displayAdditionalHelp).toBeTrue();
      });

      it('should emit additionalHelp and return early when isAdditionalHelpEventTriggered is true', () => {
        (component as any).label = '';
        component.displayAdditionalHelp = false;

        helperEl.helperIsVisible.and.returnValue(false);
        component.helperEl = helperEl;
        spyOn(component as any, 'poHelperComponent').and.returnValue({});
        spyOn(component as any, 'isAdditionalHelpEventTriggered').and.returnValue(true);
        spyOn(component.additionalHelp, 'emit');

        const result = component.showAdditionalHelp();

        expect((component as any).poHelperComponent).toHaveBeenCalled();
        expect(component.additionalHelp.emit).toHaveBeenCalledTimes(1);
        expect(component.helperEl.openHelperPopover).toHaveBeenCalled();
        expect(component.helperEl.closeHelperPopover).not.toHaveBeenCalled();
        expect(result).toBeUndefined();
        expect(component.displayAdditionalHelp).toBeTrue();
      });

      it('should call helper.eventOnClick and return early when helper has eventOnClick function', () => {
        (component as any).label = '';
        component.displayAdditionalHelp = false;
        helperEl.helperIsVisible.and.returnValue(false);
        component.helperEl = helperEl;
        const helperMock = { eventOnClick: jasmine.createSpy('eventOnClick') };
        spyOn(component as any, 'poHelperComponent').and.returnValue(helperMock);
        spyOn(component as any, 'isAdditionalHelpEventTriggered').and.returnValue(false);
        spyOn(component.additionalHelp, 'emit');

        const result = component.showAdditionalHelp();

        expect((component as any).poHelperComponent).toHaveBeenCalled();
        expect(helperMock.eventOnClick).toHaveBeenCalledTimes(1);
        expect(component.additionalHelp.emit).not.toHaveBeenCalled();
        expect(component.helperEl.helperIsVisible).not.toHaveBeenCalled();
        expect(component.helperEl.closeHelperPopover).not.toHaveBeenCalled();
        expect(component.helperEl.openHelperPopover).not.toHaveBeenCalled();
        expect(result).toBeUndefined();
        expect(component.displayAdditionalHelp).toBeTrue();
      });

      it('should enter the block via additionalHelpTooltip when helper is falsy and isHelpEvt is false, then open popover', () => {
        (component as any).label = '';
        component.displayAdditionalHelp = false;

        helperEl.helperIsVisible.and.returnValue(false);
        component.helperEl = helperEl;
        spyOn(component as any, 'poHelperComponent').and.returnValue(undefined);
        component.additionalHelpTooltip = 'any text';
        spyOn(component as any, 'isAdditionalHelpEventTriggered').and.returnValue(false);
        spyOn(component.additionalHelp, 'emit');

        const result = component.showAdditionalHelp();

        expect((component as any).poHelperComponent).toHaveBeenCalled();
        expect(component.helperEl.helperIsVisible).toHaveBeenCalled();
        expect(component.helperEl.openHelperPopover).toHaveBeenCalledTimes(1);
        expect(component.helperEl.closeHelperPopover).not.toHaveBeenCalled();
        expect(component.additionalHelp.emit).not.toHaveBeenCalled();
        expect(result).toBeUndefined();
        expect(component.displayAdditionalHelp).toBeTrue();
      });

      it('should enter the block via isHelpEvt when helper and tooltip are falsy, emit and then open popover', () => {
        (component as any).label = '';
        component.displayAdditionalHelp = false;

        helperEl.helperIsVisible.and.returnValue(false);
        component.helperEl = helperEl;
        spyOn(component as any, 'poHelperComponent').and.returnValue(undefined);
        component.additionalHelpTooltip = undefined;
        spyOn(component as any, 'isAdditionalHelpEventTriggered').and.returnValue(true);
        spyOn(component.additionalHelp, 'emit');

        const result = component.showAdditionalHelp();

        expect((component as any).poHelperComponent).toHaveBeenCalled();
        expect(component.additionalHelp.emit).toHaveBeenCalledTimes(1);
        expect(component.helperEl.openHelperPopover).toHaveBeenCalledTimes(1);
        expect(component.helperEl.closeHelperPopover).not.toHaveBeenCalled();
        expect(result).toBeUndefined();
        expect(component.displayAdditionalHelp).toBeTrue();
      });

      it('should toggle `displayAdditionalHelp` from false to true', () => {
        component.displayAdditionalHelp = false;

        const result = component.showAdditionalHelp();

        expect(result).toBeTrue();
        expect(component.displayAdditionalHelp).toBeTrue();
      });

      it('should toggle `displayAdditionalHelp` from true to false', () => {
        component.displayAdditionalHelp = true;

        const result = component.showAdditionalHelp();

        expect(result).toBeFalse();
        expect(component.displayAdditionalHelp).toBeFalse();
      });
    });

    it('writeValue: should call `setYearFrom0To100`', () => {
      const date = '0001-01-01T00:00:01-00:00';
      spyOn(UtilsFunctions, 'setYearFrom0To100');

      component.writeValue(date);

      expect(UtilsFunctions.setYearFrom0To100).toHaveBeenCalled();
    });

    it(`writeValue: should update 'valueBeforeChange' with 'formatToDate' return and call 'formatToDate'
      with 'this.date'`, () => {
      const date = '12/03/2018';
      component['valueBeforeChange'] = undefined;

      spyOn(component, 'formatToDate').and.returnValue(date);
      component.writeValue(undefined);

      expect(component['valueBeforeChange']).toBe(date);
      expect(component.formatToDate).toHaveBeenCalledWith(component.date);
    });

    describe('wasClickedOnPicker: ', () => {
      function getFakeThis(dialogPickerContains, iconDatepickerContains, hasOverlayClass, hasAttrCalendar) {
        return {
          dialogPicker: {
            nativeElement: {
              contains: () => dialogPickerContains
            }
          },
          iconDatepicker: {
            buttonElement: {
              nativeElement: {
                contains: () => iconDatepickerContains
              }
            }
          },
          hasOverlayClass: () => hasOverlayClass,
          hasAttrCalendar: () => hasAttrCalendar,
          mouseDownGuard: new PoPickerMouseDownGuard(() => true),
          closeCalendar: () => {},
          calendar: {
            visible: true
          }
        };
      }

      it('shouldn`t close calendar when not have a dialogPicker', () => {
        component.dialogPicker = undefined;

        spyOn(component, 'hasOverlayClass');

        component.wasClickedOnPicker(undefined);

        expect(component.hasOverlayClass).not.toHaveBeenCalled();
      });

      it('shouldn`t close calendar when not have a `iconDatepicker`', () => {
        component.iconDatepicker = undefined;

        spyOn(component, 'hasOverlayClass');

        component.wasClickedOnPicker(undefined);

        expect(component.hasOverlayClass).not.toHaveBeenCalled();
      });

      describe('hasOverlayClass', () => {
        it('should return true when element contains overlay class', () => {
          const element = {
            classList: {
              contains: jasmine.createSpy().and.returnValue(true)
            }
          };

          const result = component.hasOverlayClass(element);

          expect(result).toBeTrue();
          expect(element.classList.contains).toHaveBeenCalledWith('po-datepicker-calendar-overlay');
        });

        it('should return false when element does not contain overlay class', () => {
          const element = {
            classList: {
              contains: jasmine.createSpy().and.returnValue(false)
            }
          };

          const result = component.hasOverlayClass(element);

          expect(result).toBeFalse();
        });
      });

      it('should call `closeCalendar` when click in overlay', () => {
        const fakeThis = getFakeThis(true, false, true, false);

        spyOn(fakeThis, 'closeCalendar');

        component.wasClickedOnPicker.call(fakeThis, fakeEvent);

        expect(fakeThis.closeCalendar).toHaveBeenCalled();
      });

      it('shouldn`t call `closeCalendar` when not click in `iconDatepicker`', () => {
        const fakeThis = getFakeThis(false, true, false, false);

        spyOn(fakeThis, 'closeCalendar');

        component.wasClickedOnPicker.call(fakeThis, fakeEvent);

        expect(fakeThis.closeCalendar).not.toHaveBeenCalled();
      });

      it('shouldn`t call `closeCalendar` when `hasAttrCalendar` is true', () => {
        const fakeThis = getFakeThis(false, false, false, true);

        spyOn(fakeThis, 'closeCalendar');

        component.wasClickedOnPicker.call(fakeThis, fakeEvent);

        expect(fakeThis.closeCalendar).not.toHaveBeenCalled();
      });

      it('shouldn`t call `closeCalendar` when the clicked element was removed from DOM but `composedPath` contains `dialogPicker`', () => {
        const fakeThis = getFakeThis(false, false, false, false);
        const eventWithComposedPath = { ...fakeEvent, composedPath: () => [fakeThis.dialogPicker.nativeElement] };

        spyOn(fakeThis, 'closeCalendar');

        component.wasClickedOnPicker.call(fakeThis, eventWithComposedPath);

        expect(fakeThis.closeCalendar).not.toHaveBeenCalled();
      });

      it('should call `closeCalendar` when click outside and `composedPath` doesn`t contain `dialogPicker`', () => {
        const fakeThis = getFakeThis(false, false, false, false);
        const eventWithComposedPath = { ...fakeEvent, composedPath: () => [] };

        spyOn(fakeThis, 'closeCalendar');

        component.wasClickedOnPicker.call(fakeThis, eventWithComposedPath);

        expect(fakeThis.closeCalendar).toHaveBeenCalled();
      });

      it('shouldn`t call `closeCalendar` when the mouse was pressed on picker and released outside', () => {
        const fakeThis: any = getFakeThis(false, false, false, false);
        fakeThis.mouseDownGuard.register(document.createElement('div'));

        spyOn(fakeThis, 'closeCalendar');

        component.wasClickedOnPicker.call(fakeThis, fakeEvent);

        expect(fakeThis.closeCalendar).not.toHaveBeenCalled();
        expect(fakeThis.mouseDownGuard.consume()).toBeFalse();
      });

      it('should call `closeCalendar` on the next click outside after ignoring the mouse released outside', () => {
        const fakeThis: any = getFakeThis(false, false, false, false);
        fakeThis.mouseDownGuard.register(document.createElement('div'));

        spyOn(fakeThis, 'closeCalendar');

        component.wasClickedOnPicker.call(fakeThis, fakeEvent);
        component.wasClickedOnPicker.call(fakeThis, fakeEvent);

        expect(fakeThis.closeCalendar).toHaveBeenCalledTimes(1);
      });
    });

    describe('isInsidePicker:', () => {
      it('should return true when the target is inside picker', () => {
        component.dialogPicker = { nativeElement: { contains: () => true } } as any;
        spyOn(component, 'hasOverlayClass').and.returnValue(false);

        expect(component['isInsidePicker'](document.createElement('div'))).toBeTrue();
      });

      it('should return false when the target is the overlay', () => {
        component.dialogPicker = { nativeElement: { contains: () => true } } as any;
        spyOn(component, 'hasOverlayClass').and.returnValue(true);

        expect(component['isInsidePicker'](document.createElement('div'))).toBeFalse();
      });

      it('should return false when the target is outside picker', () => {
        component.dialogPicker = { nativeElement: { contains: () => false } } as any;

        expect(component['isInsidePicker'](document.createElement('div'))).toBeFalse();
      });

      it('should return false when not have a `dialogPicker`', () => {
        component.dialogPicker = undefined;

        expect(component['isInsidePicker'](document.createElement('div'))).toBeFalse();
      });

      it('should be used by `mouseDownGuard` to register the mousedown target', () => {
        const target = document.createElement('div');
        spyOn(component as any, 'isInsidePicker').and.returnValue(true);

        component['mouseDownGuard'].register(target);

        expect(component['isInsidePicker']).toHaveBeenCalledWith(target);
        expect(component['mouseDownGuard'].consume()).toBeTrue();
      });
    });

    it('hasAttrCalendar: should return true when element contain `attr-calendar` atribute', () => {
      const fakeElement = {
        hasAttribute: () => 'attr-calendar',
        parentElement: {
          hasAttribute: () => {}
        }
      };

      expect(component['hasAttrCalendar'](fakeElement)).toBeTruthy();
    });

    it('hasAttrCalendar: should return true when parent element contain `attr-calendar` atribute', () => {
      const fakeElement = {
        hasAttribute: () => {},
        parentElement: {
          hasAttribute: () => 'attr-calendar'
        }
      };

      expect(component['hasAttrCalendar'](fakeElement)).toBeTruthy();
    });

    it('hasAttrCalendar: should return false when element and parent element not contain `attr-calendar` atribute', () => {
      const fakeElement = {
        hasAttribute: () => {},
        parentElement: {
          hasAttribute: () => {}
        }
      };

      expect(component['hasAttrCalendar'](fakeElement)).toBeFalsy();
    });

    it(`controlChangeEmitter: should update 'valueBeforeChange', call 'formatToDate' and emit value if 'valueBeforeChange'
      is different of date model formatted`, fakeAsync(() => {
      const value = '30/08/2018';

      const fakeThis = {
        valueBeforeChange: '',
        timeOutChange: () => {},
        formatToDate: () => {},
        onchange: { emit: arg => {} },
        verifyErrorAsync: () => {}
      };

      spyOn(fakeThis.onchange, 'emit');
      spyOn(fakeThis, <any>'formatToDate').and.returnValue(value);

      component['controlChangeEmitter'].call(fakeThis);
      tick(250);

      expect(fakeThis.onchange.emit).toHaveBeenCalledWith(value);
      expect(fakeThis.formatToDate).toHaveBeenCalled();
      expect(fakeThis.valueBeforeChange).toBe(value);
    }));

    it('controlChangeEmitter: should not emit value if is same value', () => {
      const value = '30/08/2018';

      const fakeThis = {
        valueBeforeChange: value,
        formatToDate: () => {},
        onchange: { emit: () => {} },
        verifyErrorAsync: () => {}
      };

      spyOn(fakeThis, <any>'formatToDate').and.returnValue(value);
      spyOn(fakeThis.onchange, 'emit');

      component['controlChangeEmitter'].call(fakeThis);

      expect(fakeThis.onchange.emit).not.toHaveBeenCalled();
    });

    it('isValidDateIso: should return `true` if value format is `yyyy-mm-dd`.', () => {
      const expectedValue = true;
      const isoDate = '2018-09-29';

      expect(component.isValidDateIso(isoDate)).toBe(expectedValue);
    });

    it('isValidDateIso: should return `false` if have a timezone.', () => {
      const expectedValue = false;
      const isoDate = '2018-09-18T16:26:05-03:00';

      expect(component.isValidDateIso(isoDate)).toBe(expectedValue);
    });

    it('isValidDateIso: should return `false` if value format is `dd/mm/yyyy`.', () => {
      const expectedValue = false;
      const isoDate = '25/02/2018';

      expect(component.isValidDateIso(isoDate)).toBe(expectedValue);
    });

    it('isValidExtendedIso: should return `true` if timezone is `-03:00`.', () => {
      const expectedValue = true;
      const isoDate = '2018-09-18T16:26:05-03:00';

      expect(component.isValidExtendedIso(isoDate)).toBe(expectedValue);
    });

    it('isValidExtendedIso: should return `false` if timezone is `-000:00`.', () => {
      const expectedValue = false;
      const isoDate = '2018-09-18T16:26:05-000:00';

      expect(component.isValidExtendedIso(isoDate)).toBe(expectedValue);
    });

    it('initializeListeners: should initialize listeners and call `listen` of mouseDownGuard, `wasClickedOnPicker`, `closeCalendar` and `addEventListener`.', () => {
      const mouseDownGuardListen = spyOn(component['mouseDownGuard'], 'listen');
      const wasClickedOnPicker = spyOn(component, 'wasClickedOnPicker');
      const closeCalendar = spyOn(component, <any>'closeCalendar');
      const addEventListener = spyOn(window, 'addEventListener');
      const listen = spyOn(component['renderer'], <any>'listen').and.callFake((target, eventName, callback) =>
        callback()
      );

      component['initializeListeners']();

      expect(mouseDownGuardListen).toHaveBeenCalledWith(component['renderer']);
      expect(wasClickedOnPicker).toHaveBeenCalled();
      expect(closeCalendar).toHaveBeenCalled();
      expect(addEventListener).toHaveBeenCalled();
      expect(listen).toHaveBeenCalled();
    });

    it('should call controlPosition methods', () => {
      component.visible = true;
      component.dialogPicker = {
        nativeElement: document.createElement('div')
      } as any;

      component.dialogPicker.nativeElement.innerHTML = '<div class="po-calendar"></div>';

      spyOn(globalThis, 'requestAnimationFrame').and.callFake((cb: FrameRequestCallback) => {
        cb(0);
        return 0;
      });

      const setElements = spyOn(component['controlPosition'], 'setElements');
      const adjustPosition = spyOn(component['controlPosition'], 'adjustPosition');

      component['adjustCalendarPosition']();

      expect(setElements).toHaveBeenCalled();
      expect(adjustPosition).toHaveBeenCalled();
    });

    it('should use scrollHeight and scrollWidth from .po-calendar when it exists', () => {
      component.visible = true;

      const calendarMock = {
        scrollHeight: 500,
        scrollWidth: 300
      };

      const nativeElementMock: any = {
        querySelector: jasmine.createSpy().and.returnValue(calendarMock),
        scrollHeight: 100,
        scrollWidth: 100,
        style: {
          height: '',
          width: '',
          setProperty: jasmine.createSpy()
        }
      };

      component.dialogPicker = {
        nativeElement: nativeElementMock
      } as any;

      Object.defineProperty(component, 'controlPosition', {
        value: {
          setElements: jasmine.createSpy(),
          adjustPosition: jasmine.createSpy()
        } as any
      });

      spyOn(globalThis, 'requestAnimationFrame').and.callFake((cb: FrameRequestCallback) => {
        cb(0);
        return 0;
      });

      component['adjustCalendarPosition']();

      expect(nativeElementMock.style.height).toBe('500px');
      expect(nativeElementMock.style.width).toBe('300px');
    });

    it('should fallback to nativeElement scrollHeight and scrollWidth when .po-calendar does not exist', () => {
      component.visible = true;

      const nativeElementMock: any = {
        querySelector: jasmine.createSpy().and.returnValue(null),
        scrollHeight: 200,
        scrollWidth: 150,
        style: {
          height: '',
          width: '',
          setProperty: jasmine.createSpy()
        }
      };

      component.dialogPicker = {
        nativeElement: nativeElementMock
      } as any;

      Object.defineProperty(component, 'controlPosition', {
        value: {
          setElements: jasmine.createSpy(),
          adjustPosition: jasmine.createSpy()
        } as any
      });

      spyOn(window, 'requestAnimationFrame').and.callFake((cb: FrameRequestCallback) => {
        cb(0);
        return 0;
      });

      component['adjustCalendarPosition']();

      expect(nativeElementMock.style.height).toBe('200px');
      expect(nativeElementMock.style.width).toBe('150px');
    });

    it('onScroll: should call `controlPosition.adjustPosition()`.', () => {
      spyOn(component['controlPosition'], 'adjustPosition');

      component['onScroll']();

      expect(component['controlPosition'].adjustPosition).toHaveBeenCalled();
    });

    it('setDialogPickerStyleDisplay: should change style display.', () => {
      component.dialogPicker = {
        nativeElement: document.createElement('div')
      };

      component['setDialogPickerStyleDisplay']('none');
      expect(component.dialogPicker.nativeElement.style.display).toBe('none');

      component['setDialogPickerStyleDisplay']('block');
      expect(component.dialogPicker.nativeElement.style.display).toBe('block');
    });

    it('writeValue: should set `isExtendedISO` with `false` if `isoFormat` is `undefined` and `isValidExtendedIso` is `false`', () => {
      component['isExtendedISO'] = false;
      const date = '2019-11-21';

      component.writeValue(date);

      expect(component['isExtendedISO']).toBeFalsy();
    });

    it('writeValue: should set `isExtendedISO` with `true` if `isoFormat` is `undefined` and `isValidExtendedIso` is `true`', () => {
      component['isExtendedISO'] = false;
      const date = '2019-11-21T16:26:05-03:00';

      component.writeValue(date);

      expect(component['isExtendedISO']).toBeTruthy();
    });

    it('writeValue: shouldn`t change `isExtendedISO` value if `isoFormat` has a valid value', () => {
      component.isoFormat = PoDatepickerIsoFormat.Basic;
      const date = '2019-11-21';

      component.writeValue(date);

      expect(component['isExtendedISO']).toBeFalsy();
    });

    it('writeValue: should set `hour` value if date is an extended iso format', () => {
      component.writeValue('2019-11-21T00:00:00-03:00');

      expect(component.hour).toBe('T00:00:00-03:00');
    });

    it('writeValue: should keep `hour` with it`s default value if date isn`t an extended iso format and set other timezone', () => {
      component.formatTimezoneAndHour(-180);
      component.writeValue('2019-11-21');

      expect(component.hour).toBe('T00:00:00+03:00');
    });

    it('should call togglePicker when Escape is pressed and visible is true', () => {
      component.readonly = false;
      component.visible = true;

      const event = {
        key: 'Escape',
        preventDefault: jasmine.createSpy(),
        stopPropagation: jasmine.createSpy()
      } as any;

      spyOn(component, 'togglePicker');

      component.onKeydown(event);

      expect(component.togglePicker).toHaveBeenCalledWith(false);
      expect(event.preventDefault).toHaveBeenCalled();
      expect(event.stopPropagation).toHaveBeenCalled();
    });

    it(`onKeyPress: should call 'focus' on input if typed key is shift+tab.`, () => {
      const event = {
        key: 'Tab',
        keyCode: PoKeyCodeEnum.tab,
        shiftKey: true,
        preventDefault: jasmine.createSpy(),
        stopPropagation: jasmine.createSpy()
      } as unknown as KeyboardEvent;
      component.visible = false;

      spyOn(component, 'focus');

      component.onKeyPress(event);

      expect(component.focus).toHaveBeenCalled();
      expect(event.preventDefault).toHaveBeenCalled();
      expect(event.stopPropagation).toHaveBeenCalled();
    });

    it(`onKeyPress: should focus iconClean when shift+tab, not visible, clean and input has value`, () => {
      const event = {
        key: 'Tab',
        shiftKey: true,
        preventDefault: jasmine.createSpy(),
        stopPropagation: jasmine.createSpy()
      } as any;

      component.visible = false;
      component.clean = true;

      component.inputEl = {
        nativeElement: {
          value: 'some value'
        }
      } as any;

      component.iconClean = {
        nativeElement: {
          focus: jasmine.createSpy('focus')
        }
      } as any;

      spyOn(component, 'focus');

      component.onKeyPress(event);

      expect(component.iconClean.nativeElement.focus).toHaveBeenCalled();
      expect(event.preventDefault).toHaveBeenCalled();
      expect(component.focus).not.toHaveBeenCalled();
    });

    it('togglePicker: should not call initializeListeners if component.disabled is true', () => {
      component.disabled = true;

      spyOn(component, <any>'removeListeners');
      spyOn(component, <any>'initializeListeners');

      component['togglePicker']();

      expect(component['removeListeners']).not.toHaveBeenCalled();
      expect(component['initializeListeners']).not.toHaveBeenCalled();
    });

    it('togglePicker: should not call initializeListeners if component.readonly is true', () => {
      component.readonly = true;

      spyOn(component, <any>'removeListeners');
      spyOn(component, <any>'initializeListeners');

      component['togglePicker']();

      expect(component['removeListeners']).not.toHaveBeenCalled();
      expect(component['initializeListeners']).not.toHaveBeenCalled();
    });

    it('togglePicker: should call initializeListeners and setCalendarPosition if component.visible is falsy', () => {
      component.readonly = false;
      component.disabled = false;

      component.iconDatepicker = {
        buttonElement: {
          nativeElement: document.createElement('button')
        }
      } as PoButtonComponent;

      spyOn(component, <any>'setCalendarPosition');
      spyOn(component, <any>'initializeListeners');

      component['togglePicker']();

      expect(component['setCalendarPosition']).toHaveBeenCalled();
      expect(component['initializeListeners']).toHaveBeenCalled();
    });

    it('togglePicker: should call `scrollToSelectedYear` of calendar when opening', () => {
      component.readonly = false;
      component.disabled = false;
      component.visible = false;
      component.iconDatepicker = {
        buttonElement: {
          nativeElement: document.createElement('button')
        }
      } as PoButtonComponent;
      component.calendar = jasmine.createSpyObj('calendar', ['scrollToSelectedYear']);

      spyOn(component, <any>'setCalendarPosition');
      spyOn(component, <any>'initializeListeners');

      component.togglePicker();

      expect(component.calendar.scrollToSelectedYear).toHaveBeenCalled();
    });

    it('setCalendarPosition: should call setDialogPickerStyleDisplay and adjustCalendarPosition', () => {
      const setDialogPickerStyleDisplaySpy = spyOn<any>(component, 'setDialogPickerStyleDisplay');
      const adjustCalendarPositionSpy = spyOn<any>(component, 'adjustCalendarPosition');

      component['setCalendarPosition']();

      expect(setDialogPickerStyleDisplaySpy).toHaveBeenCalledWith('block');
      expect(adjustCalendarPositionSpy).toHaveBeenCalled();
    });

    describe('isFocusOnFirstCombo', () => {
      it('should return true when first combo is the active element', () => {
        const fakeElement = {} as Element;

        component.dialogPicker = {
          nativeElement: {
            querySelector: jasmine.createSpy().and.returnValue(fakeElement)
          }
        } as any;

        spyOnProperty(document, 'activeElement', 'get').and.returnValue(fakeElement);

        const result = (component as any).isFocusOnFirstCombo();

        expect(result).toBeTrue();
      });

      it('should return false when first combo is not the active element', () => {
        const fakeElement = {} as Element;
        const anotherElement = {} as Element;

        component.dialogPicker = {
          nativeElement: {
            querySelector: jasmine.createSpy().and.returnValue(fakeElement)
          }
        } as any;

        spyOnProperty(document, 'activeElement', 'get').and.returnValue(anotherElement);

        const result = (component as any).isFocusOnFirstCombo();

        expect(result).toBeFalse();
      });
    });

    it('togglePicker: should call removeListeners if component.visible is truthy', () => {
      component.visible = true;
      component.readonly = false;
      component.disabled = false;

      component.iconDatepicker = {
        buttonElement: {
          nativeElement: document.createElement('button')
        }
      } as PoButtonComponent;

      spyOn(component, <any>'removeListeners');

      component['togglePicker']();

      expect(component['removeListeners']).toHaveBeenCalled();
    });

    describe('verifyErrorAsync', () => {
      beforeEach(() => {
        component['cd'] = { detectChanges: () => {} } as any;
        component['inputEl'] = { nativeElement: { value: 'test' } } as ElementRef;
        component['el'] = { nativeElement: document.createElement('div') } as ElementRef;

        component.errorPattern = 'Erro de exemplo';
        component.errorAsync = jasmine.createSpy('errorAsync').and.returnValue(of(true));

        component['subscriptionValidator'] = new Subscription();
      });

      afterEach(() => {
        component['subscriptionValidator'].unsubscribe();
      });

      it('should add ng-invalid and ng-dirty classes when error is true', () => {
        spyOn(component['cd'], 'detectChanges');
        component['verifyErrorAsync']('test');

        expect(component.errorAsync).toHaveBeenCalledWith('test');
        expect(component['el'].nativeElement.classList.contains('ng-invalid')).toBeTrue();
        expect(component['el'].nativeElement.classList.contains('ng-dirty')).toBeTrue();
        expect(component['cd'].detectChanges).toHaveBeenCalled();
      });

      it('should remove ng-invalid class when error is false and isInvalid is false', () => {
        spyOn(component['cd'], 'detectChanges');
        component.errorAsync = jasmine.createSpy('errorAsync').and.returnValue(of(false));
        component['el'].nativeElement.classList.add('ng-invalid');
        component['el'].nativeElement.classList.add('ng-dirty');
        component['isInvalid'] = false;

        component['verifyErrorAsync']('test');

        expect(component.errorAsync).toHaveBeenCalledWith('test');
        expect(component['el'].nativeElement.classList.contains('ng-invalid')).toBeFalse();
        expect(component['cd'].detectChanges).toHaveBeenCalled();
      });

      it('must cancel the previous subscription from subscriptionValidator', () => {
        const unsubscribeSpy = spyOn(component['subscriptionValidator'], 'unsubscribe');

        component['verifyErrorAsync']('value');

        expect(unsubscribeSpy).toHaveBeenCalled();
      });
    });

    describe('shouldHandleTab:', () => {
      it('should return true when visible, appendBox are true and not shiftKey', () => {
        component.visible = true;
        component.appendBox = true;
        const event = { shiftKey: false } as KeyboardEvent;

        expect(component['shouldHandleTab'](event)).toBeTrue();
      });

      it('should return false when visible is false', () => {
        component.visible = false;
        component.appendBox = true;
        const event = { shiftKey: false } as KeyboardEvent;

        expect(component['shouldHandleTab'](event)).toBeFalse();
      });

      it('should return false when shiftKey is pressed', () => {
        component.visible = true;
        component.appendBox = true;
        const event = { shiftKey: true } as KeyboardEvent;

        expect(component['shouldHandleTab'](event)).toBeFalse();
      });
    });

    describe('handleCleanKeyboardTab:', () => {
      it('should call focusCalendar when shouldHandleTab returns true', () => {
        const event = { preventDefault: jasmine.createSpy(), shiftKey: false } as unknown as KeyboardEvent;
        component.visible = true;
        component.appendBox = true;

        spyOn(component as any, 'shouldHandleTab').and.returnValue(true);
        spyOn(component as any, 'focusCalendar');

        component.handleCleanKeyboardTab(event);

        expect(component['focusCalendar']).toHaveBeenCalled();
      });

      it('should not call focusCalendar when shouldHandleTab returns false', () => {
        const event = { preventDefault: jasmine.createSpy(), shiftKey: false } as unknown as KeyboardEvent;
        component.visible = false;

        spyOn(component as any, 'shouldHandleTab').and.returnValue(false);
        spyOn(component as any, 'focusCalendar');

        component.handleCleanKeyboardTab(event);

        expect(component['focusCalendar']).not.toHaveBeenCalled();
      });
    });

    describe('focusCalendar:', () => {
      let event: KeyboardEvent;

      beforeEach(() => {
        event = { preventDefault: jasmine.createSpy(), shiftKey: false } as unknown as KeyboardEvent;
      });

      it('should focus on first combo when isFocusOnFirstCombo() returns true', () => {
        const mockFocus = jasmine.createSpy();
        const mockElement = { focus: mockFocus } as unknown as HTMLElement;

        spyOn(component as any, 'isFocusOnFirstCombo').and.returnValue(true);

        component.dialogPicker = {
          nativeElement: {
            querySelector: () => mockElement
          }
        } as ElementRef;

        component['focusCalendar'](event);

        expect(event.preventDefault).toHaveBeenCalled();
        expect(mockFocus).toHaveBeenCalled();
      });

      it('should call togglePicker when isFocusOnFirstCombo() returns false', () => {
        spyOn(component as any, 'isFocusOnFirstCombo').and.returnValue(false);
        spyOn(component as any, 'togglePicker');

        component.dialogPicker = {
          nativeElement: {
            querySelector: () => null
          }
        } as ElementRef;

        component['focusCalendar'](event);

        expect(event.preventDefault).not.toHaveBeenCalled();
        expect(component['togglePicker']).toHaveBeenCalledWith(false);
      });
      it('should return early when dialogPicker is not present', () => {
        spyOn(component as any, 'isFocusOnFirstCombo');

        component.dialogPicker = null;

        component['focusCalendar'](event);

        expect(component['isFocusOnFirstCombo']).not.toHaveBeenCalled();
        expect(event.preventDefault).not.toHaveBeenCalled();
      });

      it('should call togglePicker when no focusable element is found', () => {
        const event = { preventDefault: jasmine.createSpy(), shiftKey: false } as unknown as KeyboardEvent;
        spyOn(component as any, 'togglePicker');
        component.dialogPicker = {
          nativeElement: {
            querySelector: () => null
          }
        } as ElementRef;

        component['focusCalendar'](event);

        expect(event.preventDefault).not.toHaveBeenCalled();
        expect(component['togglePicker']).toHaveBeenCalled();
      });

      it('should return immediately if dialogPicker or nativeElement is undefined', () => {
        const event = { preventDefault: jasmine.createSpy(), shiftKey: false } as unknown as KeyboardEvent;

        component.dialogPicker = undefined;
        component['focusCalendar'](event);
        expect(event.preventDefault).not.toHaveBeenCalled();

        component.dialogPicker = { nativeElement: undefined } as ElementRef;
        component['focusCalendar'](event);
        expect(event.preventDefault).not.toHaveBeenCalled();

        component.dialogPicker = null;
        component['focusCalendar'](event);
        expect(event.preventDefault).not.toHaveBeenCalled();
      });
    });

    describe('onCalendarKeyDown:', () => {
      it('should do nothing when calendar is not visible', () => {
        component.visible = false;

        const event = {
          key: 'Escape',
          preventDefault: jasmine.createSpy(),
          stopPropagation: jasmine.createSpy()
        } as any;

        spyOn(component as any, 'closeCalendar');

        component.onCalendarKeyDown(event);

        expect(component['closeCalendar']).not.toHaveBeenCalled();
        expect(event.preventDefault).not.toHaveBeenCalled();
      });

      it('should close calendar on Escape key', () => {
        component.visible = true;

        const event = {
          key: 'Escape',
          preventDefault: jasmine.createSpy(),
          stopPropagation: jasmine.createSpy()
        } as any;

        component.iconDatepicker = {
          buttonElement: {
            nativeElement: {
              focus: jasmine.createSpy('focus')
            }
          }
        } as any;

        spyOn(component as any, 'closeCalendar');

        component.onCalendarKeyDown(event);

        expect(event.preventDefault).toHaveBeenCalled();
        expect(event.stopPropagation).toHaveBeenCalled();
        expect(component.iconDatepicker.buttonElement.nativeElement.focus).toHaveBeenCalled();
        expect(component['closeCalendar']).toHaveBeenCalledWith(false);
      });

      it('should close calendar on Shift+Tab when focus is on first combo', () => {
        component.visible = true;

        const event = {
          key: 'Tab',
          shiftKey: true,
          preventDefault: jasmine.createSpy(),
          stopPropagation: jasmine.createSpy()
        } as any;

        spyOn(component as any, 'isFocusOnFirstCombo').and.returnValue(true);

        component.iconDatepicker = {
          buttonElement: {
            nativeElement: {
              focus: jasmine.createSpy('focus')
            }
          }
        } as any;

        component.dialogPicker = {
          nativeElement: {
            querySelector: jasmine.createSpy().and.returnValue(document.activeElement)
          }
        } as any;

        spyOn(component as any, 'closeCalendar');

        component.onCalendarKeyDown(event);

        expect(event.preventDefault).toHaveBeenCalled();
        expect(event.stopPropagation).toHaveBeenCalled();
        expect(component.iconDatepicker.buttonElement.nativeElement.focus).toHaveBeenCalled();
        expect(component['closeCalendar']).toHaveBeenCalledWith(false);
      });

      it('should not close calendar on Shift+Tab when focus is not on first combo', () => {
        component.visible = true;

        const event = {
          key: 'Tab',
          shiftKey: true,
          preventDefault: jasmine.createSpy(),
          stopPropagation: jasmine.createSpy()
        } as any;

        spyOn(component as any, 'isFocusOnFirstCombo').and.returnValue(false);
        spyOn(component as any, 'closeCalendar');

        component.dialogPicker = {
          nativeElement: {
            querySelector: jasmine.createSpy().and.returnValue(document.activeElement)
          }
        } as any;

        component.onCalendarKeyDown(event);

        expect(component['closeCalendar']).not.toHaveBeenCalled();
      });
    });

    describe('closeCalendar', () => {
      beforeEach(() => {
        spyOn(component, <any>'removeListeners').and.callThrough();
        spyOn(component, <any>'setDialogPickerStyleDisplay');
        spyOn(component, 'focus');
      });

      describe('removeListeners', () => {
        beforeEach(() => {
          spyOn(component, <any>'verifyMobile').and.returnValue(false);
        });

        it('should focus iconDatepicker when focusInput is false, clean is true and input has value', fakeAsync(() => {
          const iconFocusSpy = jasmine.createSpy('focus');

          component.clean = true;
          component.inputEl = { nativeElement: { value: '2024-01-01' } } as ElementRef;
          component.iconDatepicker = { focus: iconFocusSpy } as any;

          component['closeCalendar'](false);
          tick();

          expect(iconFocusSpy).toHaveBeenCalled();
        }));

        it('should call clickListener when it exists', () => {
          const clickListenerSpy = jasmine.createSpy('clickListener');
          component['clickListener'] = clickListenerSpy;

          component['closeCalendar']();

          expect(clickListenerSpy).toHaveBeenCalledTimes(1);
        });

        it('should call `destroy` of mouseDownGuard', () => {
          const destroySpy = spyOn(component['mouseDownGuard'], 'destroy');

          component['closeCalendar']();

          expect(destroySpy).toHaveBeenCalledTimes(1);
        });

        it('should focus iconDatepicker buttonElement via requestAnimationFrame', () => {
          const focusSpy = jasmine.createSpy('focus');

          component.iconDatepicker = {
            buttonElement: {
              nativeElement: {
                focus: focusSpy
              }
            }
          } as any;

          spyOn(window, 'requestAnimationFrame').and.callFake((cb: FrameRequestCallback) => {
            cb(0);
            return 0;
          });

          component['closeCalendar']();

          expect(focusSpy).toHaveBeenCalled();
        });

        it('should call eventResizeListener when it exists', () => {
          const resizeListenerSpy = jasmine.createSpy('resizeListener');
          component['eventResizeListener'] = resizeListenerSpy;

          component['closeCalendar']();

          expect(resizeListenerSpy).toHaveBeenCalledTimes(1);
        });

        it('should remove scroll listener from window', () => {
          spyOn(globalThis, 'removeEventListener');

          component['closeCalendar']();

          expect(globalThis.removeEventListener).toHaveBeenCalledWith('scroll', component['onScroll'], true);
        });

        it('should handle undefined listeners gracefully', () => {
          component['clickListener'] = undefined;
          component['eventResizeListener'] = undefined;

          expect(() => {
            component['closeCalendar']();
          }).not.toThrow();
        });
      });

      describe('when focusInput is true (default) and not mobile', () => {
        beforeEach(() => {
          spyOn(component, <any>'verifyMobile').and.returnValue(false);
          component['closeCalendar']();
        });

        it('should set visible to false', () => {
          expect(component.visible).toBeFalse();
        });

        it('should call removeListeners', () => {
          expect(component['removeListeners']).toHaveBeenCalled();
        });

        it('should hide the dialog', () => {
          expect(component['setDialogPickerStyleDisplay']).toHaveBeenCalledWith('none');
        });

        it('should call focus()', () => {
          expect(component.focus).toHaveBeenCalled();
        });
      });

      describe('when focusInput is false and not mobile', () => {
        beforeEach(() => {
          spyOn(component, <any>'verifyMobile').and.returnValue(false);
          component['closeCalendar'](false);
        });

        it('should NOT call focus()', () => {
          expect(component.focus).not.toHaveBeenCalled();
        });
      });

      describe('when focusInput is true but is mobile', () => {
        beforeEach(() => {
          spyOn(component, <any>'verifyMobile').and.returnValue(true);
          component['closeCalendar'](true);
        });

        it('should NOT call focus() even if focusInput is true', () => {
          expect(component.focus).not.toHaveBeenCalled();
        });
      });
    });
  });

  describe('Templates:', () => {
    it('should contain the `po-datepicker-popup-calendar` class if `verifyMobile` is false', () => {
      spyOn(component, <any>'verifyMobile').and.returnValue(false);

      fixture.detectChanges();

      const poupCalendar = fixture.debugElement.nativeElement.querySelector('.po-datepicker-popup-calendar');

      expect(poupCalendar).toBeTruthy();
    });

    it('should not contain the `po-datepicker-popup-calendar` class if `verifyMobile` is true', () => {
      spyOn(component, <any>'verifyMobile').and.returnValue(true);

      fixture.detectChanges();

      const poupCalendar = fixture.debugElement.nativeElement.querySelector('.po-datepicker-popup-calendar');

      expect(poupCalendar).toBeFalsy();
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
  });

  describe('Month-Year and Year mode:', () => {
    afterEach(() => {
      clearTimeout(component['timeoutChange']);
    });

    describe('writeValue:', () => {
      [
        { mode: 'year' as const, value: '2025.5' },
        { mode: 'year' as const, value: '9999x' },
        { mode: 'month-year' as const, value: '01/9999x' }
      ].forEach(({ mode, value }) => {
        it(`should reject the strictly invalid ${mode} value "${value}" without propagating it`, () => {
          const onChange = jasmine.createSpy('onChange');
          component.mode = mode;
          component.date = undefined;
          fixture.detectChanges();
          component.registerOnChange(onChange);

          component.writeValue(value);

          expect(component.inputEl.nativeElement.value).toBe('');
          expect(component.date).toBeUndefined();
          expect(onChange).not.toHaveBeenCalled();
        });
      });

      [
        { value: '0000', year: 0 },
        { value: '9999', year: 9999 }
      ].forEach(({ value, year }) => {
        it(`should preserve and propagate the year boundary "${value}"`, () => {
          const onChange = jasmine.createSpy('onChange');
          component.mode = 'year';
          fixture.detectChanges();
          component.registerOnChange(onChange);

          component.writeValue(value);

          expect(component.inputEl.nativeElement.value).toBe(value);
          expect(component.date.getFullYear()).toBe(year);
          expect(onChange).toHaveBeenCalledOnceWith(value);
        });
      });

      [
        { value: '01/0000', month: 0, year: 0 },
        { value: '12/9999', month: 11, year: 9999 }
      ].forEach(({ value, month, year }) => {
        it(`should preserve and propagate the month-year boundary "${value}"`, () => {
          const onChange = jasmine.createSpy('onChange');
          component.mode = 'month-year';
          fixture.detectChanges();
          component.registerOnChange(onChange);

          component.writeValue(value);

          expect(component.inputEl.nativeElement.value).toBe(value);
          expect(component.date.getMonth()).toBe(month);
          expect(component.date.getFullYear()).toBe(year);
          expect(onChange).toHaveBeenCalledOnceWith(value);
        });
      });

      [null, undefined, ''].forEach(value => {
        it(`should reset state and call callOnChange for empty value ${String(value)}`, () => {
          component.mode = 'year';
          component.date = new Date(2025, 0, 1);
          component.inputEl.nativeElement.value = '2025';
          spyOn(component, 'callOnChange').and.callThrough();
          fixture.detectChanges();

          component.writeValue(value);

          expect(component.inputEl.nativeElement.value).toBe('');
          expect(component.date).toBeUndefined();
          expect(component.callOnChange).toHaveBeenCalledWith(undefined, false);
        });
      });
    });

    describe('handleMonthYearKeyup:', () => {
      it('should call callOnChange with parsed value when input is complete MM/YYYY', () => {
        component.mode = 'month-year';
        component.ngOnInit();
        fixture.detectChanges();

        spyOn(component, 'callOnChange');
        component.inputEl.nativeElement.value = '03/2025';
        component['objMask'] = { valueToModel: '03/2025', keyup: () => {}, blur: () => {} } as any;

        component['handleMonthYearKeyup']();

        expect(component.callOnChange).toHaveBeenCalledWith('03/2025');
      });

      it('should call callOnChange with empty string when input is incomplete', () => {
        component.mode = 'month-year';
        component.ngOnInit();
        fixture.detectChanges();

        spyOn(component, 'callOnChange');
        component.inputEl.nativeElement.value = '03/20';
        component['objMask'] = { valueToModel: '03/20', keyup: () => {}, blur: () => {} } as any;

        component['handleMonthYearKeyup']();

        expect(component.callOnChange).toHaveBeenCalledWith('');
      });

      it('should call callOnChange with invalid date message for invalid month', () => {
        component.mode = 'month-year';
        component.ngOnInit();
        fixture.detectChanges();

        spyOn(component, 'callOnChange');
        component.inputEl.nativeElement.value = '13/2025';
        component['objMask'] = { valueToModel: '13/2025', keyup: () => {}, blur: () => {} } as any;

        component['handleMonthYearKeyup']();

        expect(component.callOnChange).toHaveBeenCalledWith('Data inválida');
      });
    });

    describe('handleYearKeyup:', () => {
      it('should call callOnChange with year string when input is complete', () => {
        component.mode = 'year';
        component.ngOnInit();
        fixture.detectChanges();

        spyOn(component, 'callOnChange');
        component.inputEl.nativeElement.value = '2025';
        component['objMask'] = { valueToModel: '2025', keyup: () => {}, blur: () => {} } as any;

        component['handleYearKeyup']();

        expect(component.callOnChange).toHaveBeenCalledWith('2025');
      });

      it('should call callOnChange with empty string when input is incomplete', () => {
        component.mode = 'year';
        component.ngOnInit();
        fixture.detectChanges();

        spyOn(component, 'callOnChange');
        component.inputEl.nativeElement.value = '202';
        component['objMask'] = { valueToModel: '202', keyup: () => {}, blur: () => {} } as any;

        component['handleYearKeyup']();

        expect(component.callOnChange).toHaveBeenCalledWith('');
      });

      it('should call callOnChange with year 0 formatted with 4 digits', () => {
        component.mode = 'year';
        component.ngOnInit();
        fixture.detectChanges();

        spyOn(component, 'callOnChange');
        component.inputEl.nativeElement.value = '0000';
        component['objMask'] = { valueToModel: '0000', keyup: () => {}, blur: () => {} } as any;

        component['handleYearKeyup']();

        expect(component.callOnChange).toHaveBeenCalledWith('0000');
      });

      it('should call callOnChange with invalid date message for non-numeric year', () => {
        component.mode = 'year';
        component.ngOnInit();
        fixture.detectChanges();

        spyOn(component, 'callOnChange');
        component.inputEl.nativeElement.value = 'abcd';
        component['objMask'] = { valueToModel: 'abcd', keyup: () => {}, blur: () => {} } as any;

        component['handleYearKeyup']();

        expect(component.callOnChange).toHaveBeenCalledWith('Data inválida');
      });
    });

    describe('handleMonthYearBlur:', () => {
      it('should call callOnChange with parsed value on blur for valid MM/YYYY', () => {
        component.mode = 'month-year';
        component.ngOnInit();
        fixture.detectChanges();

        spyOn(component, 'callOnChange');
        component.inputEl.nativeElement.value = '06/2024';

        component['handleMonthYearBlur']();

        expect(component.callOnChange).toHaveBeenCalledWith('06/2024');
      });

      it('should call callOnChange with invalid date on blur for invalid month', () => {
        component.mode = 'month-year';
        component.ngOnInit();
        fixture.detectChanges();

        spyOn(component, 'callOnChange');
        component.inputEl.nativeElement.value = '15/2024';

        component['handleMonthYearBlur']();

        expect(component.callOnChange).toHaveBeenCalledWith('Data inválida');
      });

      it('should call callOnChange with empty string on blur when input is empty', () => {
        component.mode = 'month-year';
        component.ngOnInit();
        fixture.detectChanges();

        spyOn(component, 'callOnChange');
        component.inputEl.nativeElement.value = '';

        component['handleMonthYearBlur']();

        expect(component.callOnChange).toHaveBeenCalledWith('');
      });
    });

    describe('handleYearBlur:', () => {
      it('should call callOnChange with year string on blur for valid year', () => {
        component.mode = 'year';
        component.ngOnInit();
        fixture.detectChanges();

        spyOn(component, 'callOnChange');
        component.inputEl.nativeElement.value = '2024';

        component['handleYearBlur']();

        expect(component.callOnChange).toHaveBeenCalledWith('2024');
      });

      it('should call callOnChange with invalid date on blur for incomplete year', () => {
        component.mode = 'year';
        component.ngOnInit();
        fixture.detectChanges();

        spyOn(component, 'callOnChange');
        component.inputEl.nativeElement.value = '20';

        component['handleYearBlur']();

        expect(component.callOnChange).toHaveBeenCalledWith('Data inválida');
      });

      it('should call callOnChange with empty string on blur when input is empty', () => {
        component.mode = 'year';
        component.ngOnInit();
        fixture.detectChanges();

        spyOn(component, 'callOnChange');
        component.inputEl.nativeElement.value = '';

        component['handleYearBlur']();

        expect(component.callOnChange).toHaveBeenCalledWith('');
      });
    });

    describe('getDateFromMonthYearValue:', () => {
      [
        { value: '03/2025', month: 2, year: 2025 },
        { value: '03-2025', month: 2, year: 2025 },
        { value: '03/0000', month: 2, year: 0 },
        { value: new Date(2025, 3, 15), month: 3, year: 2025 }
      ].forEach(({ value, month, year }) => {
        it(`should return the first day of the month for ${String(value)}`, () => {
          const date = component['getDateFromMonthYearValue'](value);

          expect(date.getFullYear()).toBe(year);
          expect(date.getMonth()).toBe(month);
          expect(date.getDate()).toBe(1);
        });
      });

      ['13/2025', '2025', '03/10000', 12345, new Date(10000, 0, 1)].forEach(value => {
        it(`should return undefined for ${String(value)}`, () => {
          expect(component['getDateFromMonthYearValue'](value)).toBeUndefined();
        });
      });
    });

    describe('getDateFromYearValue:', () => {
      [
        { value: '2025', year: 2025 },
        { value: 2025, year: 2025 },
        { value: '0', year: 0 },
        { value: new Date(2025, 5, 15), year: 2025 }
      ].forEach(({ value, year }) => {
        it(`should return January 1st for ${String(value)}`, () => {
          const date = component['getDateFromYearValue'](value);

          expect(date.getFullYear()).toBe(year);
          expect(date.getMonth()).toBe(0);
          expect(date.getDate()).toBe(1);
        });
      });

      ['abc', '10000', -1, 2025.5, Infinity, null, {}].forEach(value => {
        it(`should return undefined for ${String(value)}`, () => {
          expect(component['getDateFromYearValue'](value)).toBeUndefined();
        });
      });
    });

    describe('writeValueForMode:', () => {
      beforeEach(() => {
        component.locale = 'pt';
      });

      it('should write MM/YYYY and propagate the model without retry in month-year mode', () => {
        component.mode = 'month-year';
        fixture.detectChanges();
        spyOn(component, 'callOnChange');

        component['writeValueForMode']('03/2025');

        expect(component.inputEl.nativeElement.value).toBe('03/2025');
        expect(component['valueBeforeChange']).toBe('03/2025');
        expect(component.callOnChange).toHaveBeenCalledWith('03/2025', false);
      });

      it('should write YYYY with 4 digits in year mode', () => {
        component.mode = 'year';
        fixture.detectChanges();
        spyOn(component, 'callOnChange');

        component['writeValueForMode']('0');

        expect(component.inputEl.nativeElement.value).toBe('0000');
        expect(component.callOnChange).toHaveBeenCalledWith('0000', false);
      });

      it('should clear the input and not propagate an invalid value', () => {
        component.mode = 'month-year';
        fixture.detectChanges();
        component.inputEl.nativeElement.value = '01/2020';
        spyOn(component, 'callOnChange');

        component['writeValueForMode']('13/2025');

        expect(component.inputEl.nativeElement.value).toBe('');
        expect(component['valueBeforeChange']).toBe('');
        expect(component.callOnChange).not.toHaveBeenCalled();
      });

      it('should accept a Date in year mode without p-iso-format and propagate the year', () => {
        component.mode = 'year';
        fixture.detectChanges();
        spyOn(component, 'callOnChange');
        component['writeValueForMode'](new Date(2026, 5, 15));
        expect(component.inputEl.nativeElement.value).toBe('2026');
        expect(component['valueBeforeChange']).toBe('2026');
        expect(component.callOnChange).toHaveBeenCalledWith('2026', false);
      });
      it('should clear the input in year mode when the Date year is invalid', () => {
        component.mode = 'year';
        fixture.detectChanges();
        spyOn(component, 'callOnChange');
        component['writeValueForMode'](new Date(20000, 0, 1));
        expect(component.inputEl.nativeElement.value).toBe('');
        expect(component.callOnChange).not.toHaveBeenCalled();
      });
      it('getYearFromValue: should return the full year of a Date', () => {
        expect(component['getYearFromValue'](new Date(2031, 3, 2))).toBe(2031);
      });
      it('writeValue: should select the year and update the model when initialized with a Date in year mode', () => {
        component.mode = 'year';
        fixture.detectChanges();
        const onChange = jasmine.createSpy('onChange');
        component.registerOnChange(onChange);
        component.writeValue(new Date(2026, 5, 15));
        expect(component.inputEl.nativeElement.value).toBe('2026');
        expect(component.date.getFullYear()).toBe(2026);
        expect(onChange).toHaveBeenCalledWith('2026');
      });
      describe('with p-iso-format:', () => {
        [
          { mode: 'month-year' as const, value: '2026-10-01', display: '10/2026', model: '2026-10-01' },
          { mode: 'month-year' as const, value: '2026-10-15', display: '10/2026', model: '2026-10-15' },
          { mode: 'month-year' as const, value: '10/2026', display: '10/2026', model: '2026-10-01' },
          { mode: 'month-year' as const, value: new Date(2026, 9, 15), display: '10/2026', model: '2026-10-15' },
          { mode: 'year' as const, value: '2026-06-15', display: '2026', model: '2026-06-15' },
          { mode: 'year' as const, value: '2026', display: '2026', model: '2026-01-01' },
          { mode: 'year' as const, value: 2026, display: '2026', model: '2026-01-01' },
          { mode: 'year' as const, value: new Date(2026, 5, 15), display: '2026', model: '2026-06-15' }
        ].forEach(({ mode, value, display, model }) => {
          it(`should display ${display} and propagate ${model} for ${String(value)} in ${mode} with Basic`, () => {
            component.mode = mode;
            component.isoFormat = PoDatepickerIsoFormat.Basic;
            fixture.detectChanges();
            spyOn(component, 'callOnChange');

            component['writeValueForMode'](value);

            expect(component.inputEl.nativeElement.value).toBe(display);
            expect(component.callOnChange).toHaveBeenCalledWith(model, false);
          });
        });

        it('should keep the hour and timezone of an Extended value', () => {
          component.mode = 'month-year';
          component.isoFormat = PoDatepickerIsoFormat.Extended;
          fixture.detectChanges();
          spyOn(component, 'callOnChange');

          component['writeValueForMode']('2026-10-01T00:00:00Z');

          expect(component['hour']).toBe('T00:00:00Z');
          expect(component.inputEl.nativeElement.value).toBe('10/2026');
          expect(component.callOnChange).toHaveBeenCalledWith('2026-10-01T00:00:00Z', false);
        });

        it('should convert an ISO Basic value to Extended with the default hour', () => {
          component.mode = 'month-year';
          component.isoFormat = PoDatepickerIsoFormat.Extended;
          fixture.detectChanges();
          spyOn(component, 'callOnChange');

          component['writeValueForMode']('2026-10-01');

          expect(component.callOnChange).toHaveBeenCalledWith('2026-10-01' + component['hour'], false);
        });

        ['2026-13-01', '2026-10-01T10:00:00', 'abc', new Date(10000, 0, 1)].forEach(value => {
          it(`should clear the input for the invalid value ${String(value)}`, () => {
            component.mode = 'month-year';
            component.isoFormat = PoDatepickerIsoFormat.Basic;
            fixture.detectChanges();
            spyOn(component, 'callOnChange');

            component['writeValueForMode'](value);

            expect(component.inputEl.nativeElement.value).toBe('');
            expect(component.callOnChange).not.toHaveBeenCalled();
          });
        });
      });

      it('should not accept an ISO value without p-iso-format', () => {
        component.mode = 'month-year';
        fixture.detectChanges();

        component['writeValueForMode']('2026-10-01');

        expect(component.inputEl.nativeElement.value).toBe('');
      });
    });

    describe('getModelForMode:', () => {
      it('should return MM/YYYY in month-year mode without p-iso-format', () => {
        component.mode = 'month-year';

        expect(component['getModelForMode'](new Date(2026, 9, 15))).toBe('10/2026');
      });

      it('should return YYYY in year mode without p-iso-format', () => {
        component.mode = 'year';

        expect(component['getModelForMode'](new Date(2026, 9, 15))).toBe('2026');
      });

      it('should return ISO Basic with p-iso-format Basic', () => {
        component.mode = 'year';
        component.isoFormat = PoDatepickerIsoFormat.Basic;

        expect(component['getModelForMode'](new Date(2026, 0, 1))).toBe('2026-01-01');
      });

      it('should return ISO Extended with the current hour with p-iso-format Extended', () => {
        component.mode = 'month-year';
        component.isoFormat = PoDatepickerIsoFormat.Extended;
        component['hour'] = 'T00:00:00-03:00';

        expect(component['getModelForMode'](new Date(2026, 9, 1))).toBe('2026-10-01T00:00:00-03:00');
      });
    });

    describe('applyDateForMode:', () => {
      beforeEach(() => {
        component.locale = 'pt';
      });

      it('should propagate "Data inválida" for an invalid month-year value', () => {
        component.mode = 'month-year';
        fixture.detectChanges();
        spyOn(component, 'callOnChange');

        component['applyMonthYearValue']('13/2026');

        expect(component.callOnChange).toHaveBeenCalledWith('Data inválida');
      });

      it('should propagate "Data inválida" for an incomplete year on blur', () => {
        component.mode = 'year';
        fixture.detectChanges();
        spyOn(component, 'callOnChange');

        component['applyYearValue']('20', true);

        expect(component.callOnChange).toHaveBeenCalledWith('Data inválida');
      });

      it('should keep the loaded day when the period does not change', () => {
        component.mode = 'month-year';
        component.isoFormat = PoDatepickerIsoFormat.Basic;
        fixture.detectChanges();
        component.date = new Date(2026, 9, 15);
        spyOn(component, 'callOnChange');

        component['applyMonthYearValue']('10/2026');

        expect(component.date.getDate()).toBe(15);
        expect(component.callOnChange).toHaveBeenCalledWith('2026-10-15');
      });

      it('should use the first day when the period changes', () => {
        component.mode = 'month-year';
        component.isoFormat = PoDatepickerIsoFormat.Basic;
        fixture.detectChanges();
        component.date = new Date(2026, 9, 15);
        spyOn(component, 'callOnChange');

        component['applyMonthYearValue']('11/2026');

        expect(component.date.getDate()).toBe(1);
        expect(component.callOnChange).toHaveBeenCalledWith('2026-11-01');
      });

      it('should propagate the first day of the year with p-iso-format', () => {
        component.mode = 'year';
        component.isoFormat = PoDatepickerIsoFormat.Basic;
        fixture.detectChanges();
        component.date = undefined;
        spyOn(component, 'callOnChange');

        component['applyYearValue']('2027');

        expect(component.callOnChange).toHaveBeenCalledWith('2027-01-01');
      });
    });

    describe('isSamePeriod:', () => {
      it('should return false when there is no current date', () => {
        component.mode = 'month-year';
        component.date = undefined;

        expect(component['isSamePeriod'](new Date(2026, 9, 1))).toBeFalse();
      });

      it('should compare only the year in year mode', () => {
        component.mode = 'year';
        component.date = new Date(2026, 5, 15);

        expect(component['isSamePeriod'](new Date(2026, 0, 1))).toBeTrue();
      });
    });

    describe('setHourFromIsoValue:', () => {
      it('should not change the hour for an ISO Basic value', () => {
        component['hour'] = 'T00:00:00-03:00';

        component['setHourFromIsoValue']('2026-10-01');

        expect(component['hour']).toBe('T00:00:00-03:00');
      });
    });

    describe('onKeyup with month-year mode:', () => {
      it('should call handleMonthYearKeyup when mode is month-year', () => {
        component.mode = 'month-year';
        component.ngOnInit();
        fixture.detectChanges();

        spyOn<any>(component, 'handleMonthYearKeyup');
        const event = { target: component.inputEl.nativeElement, preventDefault: () => {} };
        component.onKeyup(event);

        expect(component['handleMonthYearKeyup']).toHaveBeenCalled();
      });

      it('should call handleYearKeyup when mode is year', () => {
        component.mode = 'year';
        component.ngOnInit();
        fixture.detectChanges();

        spyOn<any>(component, 'handleYearKeyup');
        const event = { target: component.inputEl.nativeElement, preventDefault: () => {} };
        component.onKeyup(event);

        expect(component['handleYearKeyup']).toHaveBeenCalled();
      });
    });

    describe('eventOnBlur with month-year mode:', () => {
      it('should call handleMonthYearBlur when mode is month-year', () => {
        component.mode = 'month-year';
        component.ngOnInit();
        fixture.detectChanges();

        spyOn<any>(component, 'handleMonthYearBlur');
        spyOn<any>(component, 'controlChangeEmitter');
        const event = { target: component.inputEl.nativeElement, preventDefault: () => {} };
        component.eventOnBlur(event);

        expect(component['handleMonthYearBlur']).toHaveBeenCalled();
        expect(component['controlChangeEmitter']).toHaveBeenCalled();
      });

      it('should call handleYearBlur when mode is year', () => {
        component.mode = 'year';
        component.ngOnInit();
        fixture.detectChanges();

        spyOn<any>(component, 'handleYearBlur');
        spyOn<any>(component, 'controlChangeEmitter');
        const event = { target: component.inputEl.nativeElement, preventDefault: () => {} };
        component.eventOnBlur(event);

        expect(component['handleYearBlur']).toHaveBeenCalled();
        expect(component['controlChangeEmitter']).toHaveBeenCalled();
      });
    });

    describe('writeValue with month-year/year mode:', () => {
      [
        { mode: 'month-year' as const, value: '03/2025' },
        { mode: 'year' as const, value: '2025' },
        { mode: 'year' as const, value: 2025 },
        { mode: 'month-year' as const, value: new Date(2025, 3, 1) }
      ].forEach(({ mode, value }) => {
        it(`should call writeValueForMode in ${mode} mode with ${String(value)}`, () => {
          component.mode = mode;
          fixture.detectChanges();
          spyOn<any>(component, 'writeValueForMode');

          component.writeValue(value);

          expect(component['writeValueForMode']).toHaveBeenCalledWith(value);
        });
      });

      it('should not call writeValueForMode without p-mode', () => {
        fixture.detectChanges();
        spyOn<any>(component, 'writeValueForMode');

        component.writeValue('2026-10-01');

        expect(component['writeValueForMode']).not.toHaveBeenCalled();
      });
    });

    describe('dateSelected with p-iso-format:', () => {
      it('should propagate the first day of the selected month in ISO Basic', () => {
        component.mode = 'month-year';
        component.isoFormat = PoDatepickerIsoFormat.Basic;
        component.locale = 'pt';
        fixture.detectChanges();
        spyOn(component, 'callOnChange');
        spyOn<any>(component, 'controlChangeEmitter');
        spyOn(component, 'togglePicker');

        component.dateSelected(new Date(2026, 10, 1));

        expect(component.inputEl.nativeElement.value).toBe('11/2026');
        expect(component.callOnChange).toHaveBeenCalledWith('2026-11-01');
      });
    });

    describe('dateSelected with month-year/year mode:', () => {
      it('should format and set input value for month-year mode with Date event', () => {
        component.mode = 'month-year';
        component.locale = 'pt';
        fixture.detectChanges();

        spyOn(component, 'callOnChange');
        spyOn<any>(component, 'controlChangeEmitter');
        spyOn(component, 'togglePicker');

        const dateEvent = new Date(2025, 2, 1);
        component.dateSelected(dateEvent);

        expect(component.inputEl.nativeElement.value).toBe('03/2025');
        expect(component.callOnChange).toHaveBeenCalledWith('03/2025');
        expect(component['controlChangeEmitter']).toHaveBeenCalled();
        expect(component.togglePicker).toHaveBeenCalled();
      });

      it('should set input value for year mode with Date event', () => {
        component.mode = 'year';
        fixture.detectChanges();

        spyOn(component, 'callOnChange');
        spyOn<any>(component, 'controlChangeEmitter');
        spyOn(component, 'togglePicker');

        const dateEvent = new Date(2025, 0, 1);
        component.dateSelected(dateEvent);

        expect(component.inputEl.nativeElement.value).toBe('2025');
        expect(component.callOnChange).toHaveBeenCalledWith('2025');
        expect(component['controlChangeEmitter']).toHaveBeenCalled();
        expect(component.togglePicker).toHaveBeenCalled();
      });

      it('should format year with 4 digits for month-year mode with Date event', () => {
        component.mode = 'month-year';
        component.locale = 'pt';
        fixture.detectChanges();

        spyOn(component, 'callOnChange');
        spyOn<any>(component, 'controlChangeEmitter');
        spyOn(component, 'togglePicker');

        const dateEvent = new Date(2025, 2, 1);
        dateEvent.setFullYear(50);
        component.dateSelected(dateEvent);

        expect(component.inputEl.nativeElement.value).toBe('03/0050');
        expect(component.callOnChange).toHaveBeenCalledWith('03/0050');
      });

      it('should format year with 4 digits for year mode with Date event', () => {
        component.mode = 'year';
        fixture.detectChanges();

        spyOn(component, 'callOnChange');
        spyOn<any>(component, 'controlChangeEmitter');
        spyOn(component, 'togglePicker');

        const dateEvent = new Date(2025, 0, 1);
        dateEvent.setFullYear(0);
        component.dateSelected(dateEvent);

        expect(component.inputEl.nativeElement.value).toBe('0000');
        expect(component.callOnChange).toHaveBeenCalledWith('0000');
      });
    });

    describe('isValidInputForMode:', () => {
      it('should return true for empty value', () => {
        component.mode = 'month-year';
        expect(component['isValidInputForMode']('')).toBeTrue();
      });

      it('should return true for valid month-year input', () => {
        component.mode = 'month-year';
        component.locale = 'pt';
        fixture.detectChanges();
        expect(component['isValidInputForMode']('06/2025')).toBeTrue();
      });

      it('should return false for invalid month in month-year input', () => {
        component.mode = 'month-year';
        component.locale = 'pt';
        fixture.detectChanges();
        expect(component['isValidInputForMode']('13/2025')).toBeFalse();
      });

      it('should return false for month-year input with wrong format', () => {
        component.mode = 'month-year';
        component.locale = 'pt';
        fixture.detectChanges();
        expect(component['isValidInputForMode']('2025')).toBeFalse();
      });

      it('should return true for valid year input', () => {
        component.mode = 'year';
        expect(component['isValidInputForMode']('2025')).toBeTrue();
      });

      it('should return true for year 0 input', () => {
        component.mode = 'year';
        expect(component['isValidInputForMode']('0000')).toBeTrue();
      });

      it('should return false for invalid year input', () => {
        component.mode = 'year';
        expect(component['isValidInputForMode']('abcd')).toBeFalse();
      });

      it('should return false for month-year input with year greater than 9999', () => {
        component.mode = 'month-year';
        component.locale = 'pt';
        fixture.detectChanges();
        expect(component['isValidInputForMode']('06/10000')).toBeFalse();
      });

      it('should return true for month-year input with year 0', () => {
        component.mode = 'month-year';
        component.locale = 'pt';
        fixture.detectChanges();
        expect(component['isValidInputForMode']('06/0000')).toBeTrue();
      });

      it('should return false for month-year input with incomplete year that results in 0', () => {
        component.mode = 'month-year';
        component.locale = 'pt';
        fixture.detectChanges();
        expect(component['isValidInputForMode']('06/00')).toBeFalse();
      });

      it('should return false for year input with wrong length', () => {
        component.mode = 'year';
        expect(component['isValidInputForMode']('25')).toBeFalse();
      });

      it('should return true when mode is not set', () => {
        component.mode = undefined;
        expect(component['isValidInputForMode']('anything')).toBeTrue();
      });
    });

    describe('controlChangeEmitter with invalid values:', () => {
      it('should not emit p-change for invalid month-year input', () => {
        component.mode = 'month-year';
        component.locale = 'pt';
        fixture.detectChanges();

        clearTimeout(component['timeoutChange']);

        component['valueBeforeChange'] = '';
        component.inputEl.nativeElement.value = '13/2025';

        spyOn(component.onchange, 'emit');
        component['controlChangeEmitter']();

        expect(component['isValidInputForMode']('13/2025')).toBeFalse();
        expect(component.onchange.emit).not.toHaveBeenCalled();
      });

      it('should emit p-change for valid month-year input', done => {
        component.mode = 'month-year';
        component.locale = 'pt';
        fixture.detectChanges();

        component['valueBeforeChange'] = '';
        component.inputEl.nativeElement.value = '06/2025';

        spyOn(component.onchange, 'emit');
        component['controlChangeEmitter']();

        setTimeout(() => {
          expect(component.onchange.emit).toHaveBeenCalledWith('06/2025');
          done();
        }, 300);
      });

      it('should not emit p-change for invalid year input', () => {
        component.mode = 'year';
        fixture.detectChanges();

        clearTimeout(component['timeoutChange']);

        component['valueBeforeChange'] = '';
        component.inputEl.nativeElement.value = '00';

        spyOn(component.onchange, 'emit');
        component['controlChangeEmitter']();

        expect(component['isValidInputForMode']('00')).toBeFalse();
        expect(component.onchange.emit).not.toHaveBeenCalled();
      });

      it('should emit p-change for valid year input', done => {
        component.mode = 'year';
        fixture.detectChanges();

        component['valueBeforeChange'] = '';
        component.inputEl.nativeElement.value = '2025';

        spyOn(component.onchange, 'emit');
        component['controlChangeEmitter']();

        setTimeout(() => {
          expect(component.onchange.emit).toHaveBeenCalledWith('2025');
          done();
        }, 300);
      });
    });

    describe('formatToDate for month-year/year modes:', () => {
      it('should return string value as-is for month-year mode', () => {
        component.mode = 'month-year';
        expect(component.formatToDate('04/2025')).toBe('04/2025');
      });

      it('should return string year for year mode', () => {
        component.mode = 'year';
        expect(component.formatToDate('2025')).toBe('2025');
      });

      it('should return string for numeric year in year mode', () => {
        component.mode = 'year';
        expect(component.formatToDate(2025)).toBe('2025');
      });

      it('should return undefined for non-Date non-string in default mode', () => {
        component.mode = undefined;
        expect(component.formatToDate(12345)).toBeUndefined();
      });
    });

    describe('focusCalendar fallback branches:', () => {
      let event: any;

      beforeEach(() => {
        event = { preventDefault: jasmine.createSpy('preventDefault'), shiftKey: false, key: 'Tab' } as any;
        component['visible'] = true;
      });

      it('should focus monthOptionSelected when no firstCombo exists', () => {
        const focusSpy = jasmine.createSpy('focus');
        component.dialogPicker = {
          nativeElement: {
            querySelector: (selector: string) => {
              if (selector.includes('po-combo-first')) return null;
              if (selector.includes('po-button-selected') && selector.includes('months')) return { focus: focusSpy };
              return null;
            }
          }
        } as any;

        component['focusCalendar'](event);
        expect(focusSpy).toHaveBeenCalled();
        expect(event.preventDefault).toHaveBeenCalled();
      });

      it('should focus monthOption when no firstCombo and no monthOptionSelected', () => {
        const focusSpy = jasmine.createSpy('focus');
        component.dialogPicker = {
          nativeElement: {
            querySelector: (selector: string) => {
              if (selector.includes('po-combo-first')) return null;
              if (selector.includes('po-button-selected')) return null;
              if (selector.includes('months') && selector.includes('.po-button')) return { focus: focusSpy };
              return null;
            }
          }
        } as any;

        component['focusCalendar'](event);
        expect(focusSpy).toHaveBeenCalled();
        expect(event.preventDefault).toHaveBeenCalled();
      });

      it('should focus yearOptionSelected when no combo and no month options', () => {
        const focusSpy = jasmine.createSpy('focus');
        component.dialogPicker = {
          nativeElement: {
            querySelector: (selector: string) => {
              if (selector.includes('po-combo-first')) return null;
              if (selector.includes('months')) return null;
              if (selector.includes('po-button-selected') && selector.includes('years')) return { focus: focusSpy };
              return null;
            }
          }
        } as any;

        component['focusCalendar'](event);
        expect(focusSpy).toHaveBeenCalled();
        expect(event.preventDefault).toHaveBeenCalled();
      });

      it('should focus yearOptionEnabled when no combo, no month, no yearSelected', () => {
        const focusSpy = jasmine.createSpy('focus');
        component.dialogPicker = {
          nativeElement: {
            querySelector: (selector: string) => {
              if (selector.includes('po-combo-first')) return null;
              if (selector.includes('months')) return null;
              if (selector.includes('po-button-selected')) return null;
              if (selector.includes('not([disabled])')) return { focus: focusSpy };
              return null;
            }
          }
        } as any;

        component['focusCalendar'](event);
        expect(focusSpy).toHaveBeenCalled();
        expect(event.preventDefault).toHaveBeenCalled();
      });

      describe('current year:', () => {
        const currentYear = new Date().getFullYear();
        let currentYearFocus: jasmine.Spy;
        let firstEnabledFocus: jasmine.Spy;
        let currentYearEnabled: boolean;

        beforeEach(() => {
          currentYearFocus = jasmine.createSpy('currentYearFocus');
          firstEnabledFocus = jasmine.createSpy('firstEnabledFocus');
          currentYearEnabled = true;

          component.dialogPicker = {
            nativeElement: {
              querySelector: (selector: string) => {
                if (selector.includes('nth-child(2)')) return currentYearEnabled ? { focus: currentYearFocus } : null;
                if (selector.includes('po-combo-first') || selector.includes('months')) return null;
                if (selector.includes('po-button-selected')) return null;
                if (selector.includes('not([disabled])')) return { focus: firstEnabledFocus };
                return null;
              }
            }
          } as any;
        });

        it('should focus the current year when no year is selected', () => {
          component.calendar = { displayYears: [currentYear - 1, currentYear] } as any;

          component['focusCalendar'](event);

          expect(currentYearFocus).toHaveBeenCalled();
          expect(firstEnabledFocus).not.toHaveBeenCalled();
        });

        it('should focus the first enabled year when the current year is disabled', () => {
          component.calendar = { displayYears: [currentYear - 1, currentYear] } as any;
          currentYearEnabled = false;

          component['focusCalendar'](event);

          expect(currentYearFocus).not.toHaveBeenCalled();
          expect(firstEnabledFocus).toHaveBeenCalled();
        });

        it('should focus the first enabled year when there is no calendar', () => {
          component.calendar = undefined;

          component['focusCalendar'](event);

          expect(currentYearFocus).not.toHaveBeenCalled();
          expect(firstEnabledFocus).toHaveBeenCalled();
        });
      });

      describe('current month:', () => {
        const currentMonthChild = `nth-child(${new Date().getMonth() + 1})`;
        let currentMonthFocus: jasmine.Spy;
        let firstMonthFocus: jasmine.Spy;
        let currentMonthEnabled: boolean;

        beforeEach(() => {
          currentMonthFocus = jasmine.createSpy('currentMonthFocus');
          firstMonthFocus = jasmine.createSpy('firstMonthFocus');
          currentMonthEnabled = true;

          component.dialogPicker = {
            nativeElement: {
              querySelector: (selector: string) => {
                if (selector.includes('po-combo-first') || selector.includes('po-button-selected')) return null;
                if (selector.includes('months') && selector.includes(currentMonthChild)) {
                  return currentMonthEnabled ? { focus: currentMonthFocus } : null;
                }
                if (selector.includes('months')) return { focus: firstMonthFocus };
                return null;
              }
            }
          } as any;
        });

        it('should focus the current month when no month is selected', () => {
          component['focusCalendar'](event);

          expect(currentMonthFocus).toHaveBeenCalled();
          expect(firstMonthFocus).not.toHaveBeenCalled();
        });

        it('should focus the first month when the current month is disabled', () => {
          currentMonthEnabled = false;

          component['focusCalendar'](event);

          expect(currentMonthFocus).not.toHaveBeenCalled();
          expect(firstMonthFocus).toHaveBeenCalled();
        });
      });
    });

    describe('handleMonthYearKeyup when objMask is falsy:', () => {
      it('should not call callOnChange when objMask is undefined', () => {
        component.mode = 'month-year';
        component['objMask'] = undefined;
        component.inputEl.nativeElement.value = '04/2025';

        spyOn(component, 'callOnChange' as any);
        component['handleMonthYearKeyup']();
        expect(component['callOnChange']).not.toHaveBeenCalled();
      });
    });

    describe('handleYearKeyup when objMask is falsy:', () => {
      it('should not call callOnChange when objMask is undefined', () => {
        component.mode = 'year';
        component['objMask'] = undefined;
        component.inputEl.nativeElement.value = '2025';

        spyOn(component, 'callOnChange' as any);
        component['handleYearKeyup']();
        expect(component['callOnChange']).not.toHaveBeenCalled();
      });
    });

    describe('controlChangeEmitter - no emit when value unchanged:', () => {
      it('should not emit p-change for month-year when value is unchanged', () => {
        component.mode = 'month-year';
        fixture.detectChanges();

        clearTimeout(component['timeoutChange']);

        component.inputEl.nativeElement.value = '04/2025';
        component['valueBeforeChange'] = '04/2025';

        spyOn(component.onchange, 'emit');
        component['controlChangeEmitter']();

        expect(component.onchange.emit).not.toHaveBeenCalled();
      });
    });

    describe('controlChangeEmitter - inputEl fallback to empty string:', () => {
      it('should use empty string when inputEl is undefined for month-year mode', done => {
        component.mode = 'month-year';
        component['valueBeforeChange'] = '04/2025';

        const originalInputEl = component.inputEl;
        component.inputEl = undefined;

        spyOn(component.onchange, 'emit');
        component['controlChangeEmitter']();

        setTimeout(() => {
          expect(component.onchange.emit).toHaveBeenCalledWith('');
          component.inputEl = originalInputEl;
          done();
        }, 300);
      });

      it('should use empty string when inputEl.nativeElement is undefined for year mode', done => {
        component.mode = 'year';
        component['valueBeforeChange'] = '2025';

        const originalInputEl = component.inputEl;
        component.inputEl = { nativeElement: undefined } as any;

        spyOn(component.onchange, 'emit');
        component['controlChangeEmitter']();

        setTimeout(() => {
          expect(component.onchange.emit).toHaveBeenCalledWith('');
          component.inputEl = originalInputEl;
          done();
        }, 300);
      });

      it('should use empty string when inputEl.nativeElement.value is null for month-year mode', done => {
        component.mode = 'month-year';
        component['valueBeforeChange'] = '04/2025';

        const originalInputEl = component.inputEl;
        component.inputEl = { nativeElement: { value: null } } as any;

        spyOn(component.onchange, 'emit');
        component['controlChangeEmitter']();

        setTimeout(() => {
          expect(component.onchange.emit).toHaveBeenCalledWith('');
          component.inputEl = originalInputEl;
          done();
        }, 300);
      });
    });
  });

  describe('invalid initial value followed by a valid value:', () => {
    it('should keep the valid value when it is sent in a timer created before the field was rendered', fakeAsync(() => {
      const onChangeModel = jasmine.createSpy('onChangeModel');

      setTimeout(() => component.writeValue('2999-12-31'));
      component.writeValue('12/31/2999');
      component.registerOnChange(onChangeModel);
      tick(50);

      expect(onChangeModel.calls.mostRecent().args[0]).toBe('2999-12-31');
    }));
  });
});

@Component({
  template: `
    <po-datepicker [formControl]="control" p-label="Data" p-min-date="2020-01-01" p-max-date="2030-12-31">
    </po-datepicker>
  `,
  standalone: false
})
class PoDatepickerReactiveTestComponent {
  @ViewChild(PoDatepickerComponent, { static: true }) datepicker: PoDatepickerComponent;
  control = new FormControl<any>('');
}

@Component({
  template: `
    <po-datepicker [(ngModel)]="value" name="date" p-label="Data" p-min-date="2020-01-01" p-max-date="2030-12-31">
    </po-datepicker>
  `,
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager
})
class PoDatepickerTemplateTestComponent {
  @ViewChild(PoDatepickerComponent, { static: true }) datepicker: PoDatepickerComponent;
  value: any = '';
}

describe('PoDatepickerComponent with Angular Forms:', () => {
  const errorSelector = '.po-field-container-bottom-text-error';

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormsModule, ReactiveFormsModule, PoDatepickerModule],
      declarations: [PoDatepickerReactiveTestComponent, PoDatepickerTemplateTestComponent],
      providers: [PoCalendarService, PoCalendarLangService]
    }).compileComponents();
  });

  describe('[formControl]:', () => {
    let fixture: ComponentFixture<PoDatepickerReactiveTestComponent>;
    let host: PoDatepickerReactiveTestComponent;

    beforeEach(() => {
      fixture = TestBed.createComponent(PoDatepickerReactiveTestComponent);
      host = fixture.componentInstance;
      fixture.detectChanges();
    });

    it('should remove the error message and icon from the OnPush view when a valid value is set', () => {
      host.control.setValue('2999-12-31');
      host.control.markAsDirty();
      fixture.detectChanges();

      expect(host.datepicker.getErrorPattern()).toBe('Data fora do período');
      expect(fixture.nativeElement.querySelector(errorSelector)).not.toBeNull();
      expect(fixture.nativeElement.querySelector('.po-field-error-message')).not.toBeNull();

      host.control.setValue('2025-01-01');
      fixture.detectChanges();

      expect(host.control.valid).toBeTrue();
      expect(host.datepicker.getErrorPattern()).toBe('');
      expect(fixture.nativeElement.querySelector(errorSelector)).toBeNull();
      expect(fixture.nativeElement.querySelector('.po-field-error-message')).toBeNull();
    });

    it('should propagate the value sent by the component to the control', () => {
      host.datepicker.callOnChange('2999-12-31');

      expect(host.control.value).toBe('2999-12-31');
    });

    it('should keep the last valid value when an invalid value was written right before it', fakeAsync(() => {
      host.control.setValue('12/31/2999');
      fixture.detectChanges();
      host.control.setValue('2999-12-31');
      fixture.detectChanges();
      tick(50);

      expect(host.control.value).toBe('2999-12-31');
    }));
  });

  describe('ngModel:', () => {
    let fixture: ComponentFixture<PoDatepickerTemplateTestComponent>;
    let host: PoDatepickerTemplateTestComponent;

    beforeEach(fakeAsync(() => {
      fixture = TestBed.createComponent(PoDatepickerTemplateTestComponent);
      host = fixture.componentInstance;
      fixture.detectChanges();
      tick();
    }));

    it('should remove the error message from the OnPush view when a valid value is set', fakeAsync(() => {
      host.value = '2999-12-31';
      fixture.detectChanges();
      tick();
      host.datepicker.el.nativeElement.classList.add('ng-dirty');
      fixture.detectChanges();

      expect(host.datepicker.getErrorPattern()).toBe('Data fora do período');
      expect(fixture.nativeElement.querySelector(errorSelector)).not.toBeNull();

      host.value = '2025-01-01';
      fixture.detectChanges();
      tick();
      fixture.detectChanges();

      expect(host.datepicker.getErrorPattern()).toBe('');
      expect(fixture.nativeElement.querySelector(errorSelector)).toBeNull();
    }));
  });
});

@Component({
  template: `
    <po-datepicker
      [formControl]="control"
      [p-mode]="mode"
      [p-iso-format]="isoFormat"
      p-clean
      (p-change-model)="changeModelValues.push($event)"
    ></po-datepicker>
  `,
  standalone: false
})
class PoDatepickerReactiveHostComponent {
  @ViewChild(PoDatepickerComponent, { static: true }) datepicker!: PoDatepickerComponent;

  changeModelValues: Array<string> = [];
  control: FormControl<string | null> = new FormControl<string | null>(null);
  isoFormat: PoDatepickerIsoFormat = PoDatepickerIsoFormat.Basic;
  mode: 'month-year' | 'year' | undefined = undefined;
}

describe('PoDatepickerComponent with Reactive Forms:', () => {
  let fixture: ComponentFixture<PoDatepickerReactiveHostComponent>;
  let host: PoDatepickerReactiveHostComponent;

  const cases: Array<{ description: string; mode: 'month-year' | 'year' | undefined; initialValue: string }> = [
    { description: 'without p-mode', mode: undefined, initialValue: '2026-10-15' },
    { description: 'with p-mode month-year', mode: 'month-year', initialValue: '2026-10-01' },
    { description: 'with p-mode year', mode: 'year', initialValue: '2026-01-01' }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PoDatepickerReactiveHostComponent],
      imports: [PoDatepickerModule, ReactiveFormsModule],
      providers: [PoCalendarService, PoCalendarLangService]
    }).compileComponents();

    fixture = TestBed.createComponent(PoDatepickerReactiveHostComponent);
    host = fixture.componentInstance;
  });

  function loadValue(mode: 'month-year' | 'year' | undefined, initialValue: string): void {
    host.mode = mode;
    host.control = new FormControl<string | null>(initialValue);
    fixture.detectChanges();
    tick(300);
    host.changeModelValues = [];
  }

  function blurInput(): void {
    host.datepicker.inputEl.nativeElement.dispatchEvent(new Event('blur'));
    tick(300);
  }

  cases.forEach(({ description, mode, initialValue }) => {
    describe(description, () => {
      it('should not emit p-change-model when the field loses focus without changes', fakeAsync(() => {
        loadValue(mode, initialValue);

        blurInput();

        expect(host.changeModelValues).toEqual([]);
        expect(host.control.value).toBe(initialValue);
      }));

      it('should keep the field empty when it is cleared right after losing focus', fakeAsync(() => {
        loadValue(mode, initialValue);

        blurInput();
        host.datepicker.clear();
        tick(300);

        expect(host.control.value).toBe('');
        expect(host.changeModelValues).toEqual(['']);
      }));
    });
  });
});
