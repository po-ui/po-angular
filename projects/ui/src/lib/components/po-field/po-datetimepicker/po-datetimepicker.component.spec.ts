import { Component, ViewChild } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';

import { PoDatetimepickerModule } from './po-datetimepicker.module';
import { PoDatetimepickerComponent } from './po-datetimepicker.component';

describe('PoDatetimepickerComponent:', () => {
  let component: PoDatetimepickerComponent;
  let fixture: ComponentFixture<PoDatetimepickerComponent>;
  let nativeElement: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormsModule, PoDatetimepickerModule]
    }).compileComponents();

    fixture = TestBed.createComponent(PoDatetimepickerComponent);
    component = fixture.componentInstance;
    nativeElement = fixture.nativeElement;

    // Diversos testes atribuem um `objMask` mockado parcial (ex.: apenas
    // `{ valueToModel }`), sem os métodos `blur`/`keyup`/`keydown`/`click`. Como o
    // ambiente roda com `teardown: { destroyAfterEach: false }`, a instância
    // permanece no DOM e o listener `(blur)` do template continua ativo; quando o
    // foco sai do input (de forma assíncrona, por outros specs ou pelo teardown
    // geral), `eventOnBlur` executa `this.objMask?.blur()` e lança
    // `TypeError: this.objMask?.blur is not a function`.
    //
    // Sem alterar o componente, interceptamos as atribuições de `objMask` para
    // garantir, de forma centralizada e à prova de timing, que os métodos usados
    // pelos handlers existam como no-op quando o mock não os fornecer. Mocks que
    // definem seus próprios métodos (ex.: spies) são preservados.
    let objMaskValue: any;
    Object.defineProperty(component, 'objMask', {
      configurable: true,
      get: () => objMaskValue,
      set: (value: any) => {
        if (value && typeof value === 'object') {
          for (const method of ['blur', 'keyup', 'keydown', 'click'] as const) {
            if (typeof value[method] !== 'function') {
              value[method] = () => {};
            }
          }
        }
        objMaskValue = value;
      }
    });

    fixture.componentRef.setInput('p-locale', 'pt');
    fixture.detectChanges();
  });

  afterEach(() => {
    // Garante o ngOnDestroy -> removeListeners() e remove o elemento (com seus
    // listeners) do DOM, evitando que listeners vazem entre os testes.
    fixture?.destroy();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('togglePicker:', () => {
    it('should open calendar when visible is false', () => {
      component.visible = false;
      component.togglePicker();

      expect(component.visible).toBe(true);
    });

    it('should close calendar when visible is true', () => {
      component.visible = true;
      component.togglePicker();

      expect(component.visible).toBe(false);
    });

    it('should not toggle when disabled', () => {
      component['_disabled'] = true;
      component.visible = false;
      component.togglePicker();

      expect(component.visible).toBe(false);
    });

    it('should not toggle when readonly', () => {
      component['_readonly'] = true;
      component.visible = false;
      component.togglePicker();

      expect(component.visible).toBe(false);
    });

    it('should call initAllColumnOffsets on timer when opening picker', fakeAsync(() => {
      component.visible = false;
      component.togglePicker();
      fixture.detectChanges();
      tick(16);

      // Close and reopen with spy
      component.closeCalendar();
      fixture.detectChanges();

      const timer = component.calendarComponent?.timerComponent;
      if (timer) {
        spyOn(timer, 'initAllColumnOffsets');
        component.togglePicker();
        tick(16);
        expect(timer.initAllColumnOffsets).toHaveBeenCalled();
      }
    }));

    it('should set hadValueOnOpen to false when field is empty on open', () => {
      component['date'] = undefined;
      component['timeValue'] = '';
      component.visible = false;
      component.togglePicker();

      expect(component['hadValueOnOpen']).toBe(false);
    });

    it('should set hadValueOnOpen to true when field has date and time on open', () => {
      component['date'] = new Date(2026, 4, 12);
      component['timeValue'] = '14:30';
      component.visible = false;
      component.togglePicker();

      expect(component['hadValueOnOpen']).toBe(true);
    });

    it('should set hadValueOnOpen to false when field has only date on open', () => {
      component['date'] = new Date(2026, 4, 12);
      component['timeValue'] = '';
      component.visible = false;
      component.togglePicker();

      expect(component['hadValueOnOpen']).toBe(false);
    });

    it('should sync date from input when opening calendar with partial date typed', () => {
      component['date'] = undefined;
      component['timeValue'] = '';
      component.inputEl.nativeElement.value = '10/10/2010 --:--';
      component.visible = false;
      component.togglePicker();

      expect(component['date']).toBeDefined();
      expect(component['date'].getFullYear()).toBe(2010);
      expect(component['date'].getMonth()).toBe(9);
      expect(component['date'].getDate()).toBe(10);
    });

    it('should sync full datetime from input when opening calendar with complete value typed', () => {
      component['date'] = undefined;
      component['timeValue'] = '';
      component.inputEl.nativeElement.value = '10/10/2010 14:30';
      component['objMask'] = { valueToModel: '101020101430' } as any;
      component.visible = false;
      component.togglePicker();

      expect(component['date']).toBeDefined();
      expect(component['date'].getFullYear()).toBe(2010);
      expect(component['timeValue']).toBe('14:30');
    });

    it('should not override date when it is already set on open', () => {
      const existingDate = new Date(2026, 4, 12);
      component['date'] = existingDate;
      component['timeValue'] = '10:00';
      component.inputEl.nativeElement.value = '12/05/2026 10:00';
      component.visible = false;
      component.togglePicker();

      expect(component['date']).toBe(existingDate);
    });
  });

  describe('closeCalendar:', () => {
    it('should set visible to false', () => {
      component.visible = true;
      component.closeCalendar();

      expect(component.visible).toBe(false);
    });
  });

  describe('focus:', () => {
    it('should focus the input element', () => {
      spyOn(component.inputEl.nativeElement, 'focus');
      component.focus();

      expect(component.inputEl.nativeElement.focus).toHaveBeenCalled();
    });

    it('should not focus when disabled', () => {
      component['_disabled'] = true;
      spyOn(component.inputEl.nativeElement, 'focus');
      component.focus();

      expect(component.inputEl.nativeElement.focus).not.toHaveBeenCalled();
    });
  });

  describe('onKeydown:', () => {
    it('should close calendar on Escape when visible', () => {
      component.visible = true;
      spyOn(component, 'togglePicker');

      const event = new KeyboardEvent('keydown', { key: 'Escape' });
      component.onKeydown(event);

      expect(component.togglePicker).toHaveBeenCalledWith(false);
    });

    it('should not close calendar on Escape when not visible', () => {
      component.visible = false;
      spyOn(component, 'togglePicker');

      const event = new KeyboardEvent('keydown', { key: 'Escape' });
      component.onKeydown(event);

      expect(component.togglePicker).not.toHaveBeenCalled();
    });

    it('should emit keydown event when target is input', () => {
      spyOn(component.keydown, 'emit');
      const event = new KeyboardEvent('keydown', { key: 'a' });
      Object.defineProperty(event, 'target', { value: component.inputEl.nativeElement });
      component.onKeydown(event);

      expect(component.keydown.emit).toHaveBeenCalledWith(event);
    });

    it('should emit keydown event when target is input even if readonly', () => {
      component['_readonly'] = true;
      spyOn(component.keydown, 'emit');
      const event = new KeyboardEvent('keydown', { key: 'F9' });
      Object.defineProperty(event, 'target', { value: component.inputEl.nativeElement });
      component.onKeydown(event);

      expect(component.keydown.emit).toHaveBeenCalledWith(event);
    });

    it('should not process Escape when readonly', () => {
      component['_readonly'] = true;
      component.visible = true;
      spyOn(component, 'togglePicker');
      const event = new KeyboardEvent('keydown', { key: 'Escape' });
      Object.defineProperty(event, 'target', { value: component.inputEl.nativeElement });
      component.onKeydown(event);

      expect(component.togglePicker).not.toHaveBeenCalled();
    });
  });

  describe('onTimeChange:', () => {
    it('should not process when time is empty', () => {
      spyOn(component, 'controlModel');
      component.onTimeChange('');

      expect(component.controlModel).not.toHaveBeenCalled();
    });

    it('should update timeValue', () => {
      component['date'] = new Date(2026, 4, 12);
      component.onTimeChange('14:30');

      expect(component['timeValue']).toBe('14:30');
    });

    it('should call controlModel when date is valid', () => {
      spyOn(component, 'controlModel');
      component['date'] = new Date(2026, 4, 12);
      component.onTimeChange('14:30');

      expect(component.controlModel).toHaveBeenCalled();
    });

    it('should not call controlModel when date is undefined', () => {
      spyOn(component, 'controlModel');
      component['date'] = undefined;
      component.onTimeChange('14:30');

      expect(component.controlModel).not.toHaveBeenCalled();
    });

    it('should close calendar when hadValueOnOpen is false (empty field)', () => {
      component['date'] = new Date(2026, 4, 12);
      component['hadValueOnOpen'] = false;
      spyOn(component, 'closeCalendar');
      component.onTimeChange('14:30');

      expect(component.closeCalendar).toHaveBeenCalledWith(true);
    });

    it('should NOT close calendar when hadValueOnOpen is true (editing existing value)', () => {
      component['date'] = new Date(2026, 4, 12);
      component['hadValueOnOpen'] = true;
      spyOn(component, 'closeCalendar');
      component.onTimeChange('14:30');

      expect(component.closeCalendar).not.toHaveBeenCalled();
    });
  });

  describe('onDateChange:', () => {
    it('should ignore null values when date exists and calendar is visible', () => {
      component['date'] = new Date(2026, 4, 12);
      component.visible = true;
      component.onDateChange(null);

      expect(component['date']).toBeDefined();
    });

    it('should clear values on empty string (Limpar)', () => {
      component['date'] = new Date(2026, 4, 12);
      component['timeValue'] = '14:30';
      component.visible = false;
      component.onDateChange('');

      expect(component['date']).toBeUndefined();
      expect(component['timeValue']).toBe('');
    });

    it('should set date from ISO string', () => {
      component.onDateChange('2026-05-12');

      expect(component['date']).toBeDefined();
      expect(component['date'].getFullYear()).toBe(2026);
      expect(component['date'].getMonth()).toBe(4);
      expect(component['date'].getDate()).toBe(12);
    });

    it('should ignore invalid date strings', () => {
      component['date'] = undefined;
      component.onDateChange('invalid');

      expect(component['date']).toBeUndefined();
    });
  });

  describe('onCalendarClose (preset close):', () => {
    it('should always close calendar regardless of hadValueOnOpen', () => {
      component.visible = true;
      component['hadValueOnOpen'] = true;
      spyOn(component, 'closeCalendar');

      component.onCalendarClose();

      expect(component.closeCalendar).toHaveBeenCalledWith(false);
    });

    it('should close calendar when hadValueOnOpen is false', () => {
      component.visible = true;
      component['hadValueOnOpen'] = false;
      spyOn(component, 'closeCalendar');

      component.onCalendarClose();

      expect(component.closeCalendar).toHaveBeenCalledWith(false);
    });

    it('should set isTodayPresetInProgress to true', () => {
      component.visible = true;
      component['isTodayPresetInProgress'] = false;

      component.onCalendarClose();

      expect(component['isTodayPresetInProgress']).toBe(true);
    });
  });

  describe('Today preset single emission:', () => {
    it('should emit p-change only once for Hoje preset flow', () => {
      component['date'] = new Date(2026, 4, 12);
      component['timeValue'] = '14:30';
      component['valueBeforeChange'] = '2026-05-12T14:30:00-03:00';
      component.visible = true;
      spyOn(component.onchange, 'emit');

      // Simula o fluxo: close → dateChange → timeChange
      component.onCalendarClose();
      component.onDateChange('2026-07-17');
      component.onTimeChange('10:25');

      expect(component.onchange.emit).toHaveBeenCalledTimes(1);
    });

    it('should skip emission in onDateChange when isTodayPresetInProgress is true', () => {
      component['date'] = new Date(2026, 4, 12);
      component['timeValue'] = '14:30';
      component['valueBeforeChange'] = '2026-05-12T14:30:00-03:00';
      component['isTodayPresetInProgress'] = true;
      spyOn(component.onchange, 'emit');

      component.onDateChange('2026-07-17');

      expect(component.onchange.emit).not.toHaveBeenCalled();
    });

    it('should reset isTodayPresetInProgress after onTimeChange', () => {
      component['date'] = new Date(2026, 6, 17);
      component['isTodayPresetInProgress'] = true;

      component.onTimeChange('10:25');

      expect(component['isTodayPresetInProgress']).toBe(false);
    });
  });

  describe('onDateChange - Limpar preset always closes:', () => {
    it('should close calendar with focusInput=false on Limpar (empty string)', () => {
      component['date'] = new Date(2026, 4, 12);
      component['timeValue'] = '14:30';
      component['hadValueOnOpen'] = true;
      component.visible = true;
      spyOn(component, 'closeCalendar');

      component.onDateChange('');

      expect(component.closeCalendar).toHaveBeenCalledWith(false);
    });
  });

  describe('clear:', () => {
    it('should clear date, timeValue and input', () => {
      component['date'] = new Date(2026, 4, 12);
      component['timeValue'] = '14:30';
      component.inputEl.nativeElement.value = '12/05/2026 14:30';

      component.clear();

      expect(component['date']).toBeUndefined();
      expect(component['timeValue']).toBe('');
      expect(component.inputEl.nativeElement.value).toBe('');
    });

    it('should emit change with empty string', () => {
      spyOn(component, 'callOnChange');
      component.clear();

      expect(component.callOnChange).toHaveBeenCalledWith('');
    });

    it('should reset objMask.valueToModel and valueToInput to prevent stale state', () => {
      component['objMask'] = { valueToModel: '120520261430', valueToInput: '12/05/2026 14:30' } as any;
      component.clear();

      expect(component['objMask'].valueToModel).toBe('');
      expect(component['objMask'].valueToInput).toBe('');
    });

    it('should not throw when objMask is null', () => {
      component['objMask'] = null;
      expect(() => component.clear()).not.toThrow();
    });
  });

  describe('eventOnBlur:', () => {
    it('should emit blur event', () => {
      spyOn(component.onblur, 'emit');
      component['objMask'] = { blur: jasmine.createSpy('blur') };
      const event = { target: component.inputEl.nativeElement };
      component.eventOnBlur(event);

      expect(component.onblur.emit).toHaveBeenCalled();
    });

    it('should clear values when input is empty', () => {
      component.inputEl.nativeElement.value = '';
      spyOn(component, 'callOnChange');
      const event = { target: component.inputEl.nativeElement };
      component.eventOnBlur(event);

      expect(component.callOnChange).toHaveBeenCalledWith('');
    });

    it('should not invalidate or clear state when calendar is open (selection in progress)', () => {
      component.visible = true;
      component['date'] = new Date(2026, 8, 15);
      component['timeValue'] = '';
      component['objMask'] = {
        blur: jasmine.createSpy('blur'),
        valueToModel: '15/09/2026'
      } as any;
      component.inputEl.nativeElement.value = '15/09/2026';

      spyOn(component, 'callOnChange');
      spyOn(component.onchange, 'emit');
      component.eventOnBlur({ target: component.inputEl.nativeElement });

      expect(component['date']).toEqual(new Date(2026, 8, 15));
      expect(component.callOnChange).not.toHaveBeenCalled();
      expect(component.onchange.emit).not.toHaveBeenCalled();
    });

    it('should not invalidate when focus moves into the calendar dialog (relatedTarget inside picker)', () => {
      component.visible = false;
      const dialogEl = document.createElement('div');
      const cell = document.createElement('button');
      dialogEl.appendChild(cell);
      component.dialogPicker = { nativeElement: dialogEl } as any;

      component['date'] = new Date(2026, 8, 15);
      component['timeValue'] = '';
      component['objMask'] = { blur: jasmine.createSpy('blur'), valueToModel: '15/09/2026' } as any;
      component.inputEl.nativeElement.value = '15/09/2026';

      spyOn(component, 'callOnChange');
      spyOn(component.onchange, 'emit');
      component.eventOnBlur({ target: component.inputEl.nativeElement, relatedTarget: cell });

      expect(component['date']).toEqual(new Date(2026, 8, 15));
      expect(component.callOnChange).not.toHaveBeenCalled();
      expect(component.onchange.emit).not.toHaveBeenCalled();
    });

    it('should invalidate incomplete input when calendar is closed and focus leaves the component', () => {
      component.visible = false;
      component.dialogPicker = { nativeElement: document.createElement('div') } as any;
      component['objMask'] = { blur: jasmine.createSpy('blur'), valueToModel: '1234' } as any;
      component.inputEl.nativeElement.value = '12/1';

      spyOn(component, 'callOnChange');
      const outsideEl = document.createElement('input');
      component.eventOnBlur({ target: component.inputEl.nativeElement, relatedTarget: outsideEl });

      expect(component.callOnChange).toHaveBeenCalledWith(component.literals.invalidDatetime);
      expect(component['date']).toBeUndefined();
    });
  });

  describe('isBlurWithinPicker:', () => {
    it('should return true when calendar is visible', () => {
      component.visible = true;

      expect(component['isBlurWithinPicker']({} as FocusEvent)).toBeTrue();
    });

    it('should return false when calendar is closed and there is no relatedTarget', () => {
      component.visible = false;

      expect(component['isBlurWithinPicker']({ relatedTarget: null } as FocusEvent)).toBeFalse();
    });

    it('should return true when relatedTarget is inside the calendar icon button', () => {
      component.visible = false;
      const iconEl = document.createElement('button');
      component.iconDatepicker = { buttonElement: { nativeElement: iconEl } } as any;
      component.dialogPicker = { nativeElement: document.createElement('div') } as any;

      expect(component['isBlurWithinPicker']({ relatedTarget: iconEl } as unknown as FocusEvent)).toBeTrue();
    });

    it('should return false when relatedTarget is outside the picker', () => {
      component.visible = false;
      component.dialogPicker = { nativeElement: document.createElement('div') } as any;
      component.iconDatepicker = { buttonElement: { nativeElement: document.createElement('button') } } as any;
      const outsideEl = document.createElement('input');

      expect(component['isBlurWithinPicker']({ relatedTarget: outsideEl } as unknown as FocusEvent)).toBeFalse();
    });
  });

  describe('eventOnClick:', () => {
    it('should call objMask.click when not readonly', () => {
      component['objMask'] = { click: jasmine.createSpy('click') };
      const event = { target: component.inputEl.nativeElement };
      component.eventOnClick(event);

      expect(component['objMask'].click).toHaveBeenCalledWith(event);
    });
  });

  describe('refreshValue:', () => {
    it('should set input value when date is valid', () => {
      component['timeValue'] = '14:30';
      component.refreshValue(new Date(2026, 4, 12));

      expect(component.inputEl.nativeElement.value).toContain('2026');
      expect(component.inputEl.nativeElement.value).toContain('14:30');
    });

    it('should clear input when date is null', () => {
      component.inputEl.nativeElement.value = 'something';
      component.refreshValue(undefined);

      expect(component.inputEl.nativeElement.value).toBe('');
    });

    it('should not update input with invalid date', () => {
      component.inputEl.nativeElement.value = 'original';
      component.refreshValue(new Date('invalid'));

      expect(component.inputEl.nativeElement.value).toBe('original');
    });
  });

  describe('showAdditionalHelp:', () => {
    it('should toggle displayAdditionalHelp', () => {
      component.displayAdditionalHelp = false;
      component.showAdditionalHelp();

      expect(component.displayAdditionalHelp).toBe(true);
    });
  });

  describe('wasClickedOnPicker:', () => {
    it('should close calendar when clicked outside', fakeAsync(() => {
      component.visible = true;
      component['initializeListeners']();
      fixture.detectChanges();

      spyOn(component, 'closeCalendar');

      const outsideElement = document.createElement('div');
      document.body.appendChild(outsideElement);

      const event = new MouseEvent('click');
      Object.defineProperty(event, 'target', { value: outsideElement });
      component.wasClickedOnPicker(event);

      expect(component.closeCalendar).toHaveBeenCalled();
      document.body.removeChild(outsideElement);
      component['removeListeners']();
    }));
  });

  describe('onTimerBoundaryTab:', () => {
    it('should close calendar on forward direction', () => {
      component.visible = true;
      spyOn(component, 'closeCalendar');

      const event = {
        direction: 'forward',
        event: { preventDefault: jasmine.createSpy('preventDefault') } as any,
        column: 'minutes'
      };
      component.onTimerBoundaryTab(event);

      expect(event.event.preventDefault).toHaveBeenCalled();
      expect(component.closeCalendar).toHaveBeenCalledWith(false);
    });

    it('should not close calendar on backward direction', () => {
      spyOn(component, 'closeCalendar');

      const event = {
        direction: 'backward',
        event: { preventDefault: jasmine.createSpy('preventDefault') } as any,
        column: 'hours'
      };
      component.onTimerBoundaryTab(event);

      expect(component.closeCalendar).not.toHaveBeenCalled();
    });
  });

  describe('dateTimeInputValue:', () => {
    it('should return the input element value', () => {
      component.inputEl.nativeElement.value = '12/05/2026 14:30';
      expect(component.dateTimeInputValue).toBe('12/05/2026 14:30');
    });
  });

  describe('getErrorPattern:', () => {
    it('should return empty string when no error', () => {
      expect(component.getErrorPattern()).toBe('');
    });
  });

  describe('hasInvalidClass:', () => {
    it('should return false by default', () => {
      expect(component.hasInvalidClass()).toBe(false);
    });

    it('should return true when element has ng-invalid and ng-dirty classes with input value', () => {
      component.el.nativeElement.classList.add('ng-invalid');
      component.el.nativeElement.classList.add('ng-dirty');
      component.inputEl.nativeElement.value = '12/05/2026 14:30';

      expect(component.hasInvalidClass()).toBe(true);
    });

    it('should return true when element has ng-invalid, ng-dirty and showErrorMessageRequired is true', () => {
      component.el.nativeElement.classList.add('ng-invalid');
      component.el.nativeElement.classList.add('ng-dirty');
      component.inputEl.nativeElement.value = '';
      component['hasValidatorRequired'] = true;
      fixture.componentRef.setInput('p-required', true);
      fixture.componentRef.setInput('p-required-field-error-message', true);
      fixture.detectChanges();

      expect(component.hasInvalidClass()).toBe(true);
    });
  });

  describe('getErrorPattern:', () => {
    it('should return empty string when errorPattern is empty', () => {
      expect(component.getErrorPattern()).toBe('');
    });

    it('should return errorPattern value when hasInvalidClass is true', () => {
      component.el.nativeElement.classList.add('ng-invalid');
      component.el.nativeElement.classList.add('ng-dirty');
      component.inputEl.nativeElement.value = 'something';
      fixture.componentRef.setInput('p-error-pattern', 'Data/hora inválida');
      fixture.detectChanges();

      expect(component.getErrorPattern()).toBe('Data/hora inválida');
    });
  });

  describe('ngAfterViewInit:', () => {
    it('should call focus when autoFocus is true', () => {
      spyOn(component, 'focus');
      // Simulate autoFocus input being true
      (component as any)['autoFocus'] = () => true;
      component.ngAfterViewInit();

      expect(component.focus).toHaveBeenCalled();
    });
  });

  describe('closeCalendar - focus management:', () => {
    it('should focus iconDatepicker button via requestAnimationFrame when focusInput is false', fakeAsync(() => {
      component.visible = true;
      component['initializeListeners']();

      const buttonEl = component.iconDatepicker?.buttonElement?.nativeElement;
      if (buttonEl) {
        spyOn(buttonEl, 'focus');
      }
      component.closeCalendar(false);
      tick(20);

      if (buttonEl) {
        expect(buttonEl.focus).toHaveBeenCalled();
      }
      component['removeListeners']();
    }));

    it('should call focus on input when focusInput is true and not mobile', () => {
      component.visible = true;
      component['initializeListeners']();
      spyOn(component, 'verifyMobile').and.returnValue(null);
      spyOn(component, 'focus');

      component.closeCalendar(true);

      expect(component.focus).toHaveBeenCalled();
      component['removeListeners']();
    });
  });

  describe('wasClickedOnPicker - edge cases:', () => {
    it('should return early when dialogPicker is undefined', () => {
      component['dialogPicker'] = undefined;
      spyOn(component, 'closeCalendar');

      component.wasClickedOnPicker({ target: document.createElement('div') } as any);

      expect(component.closeCalendar).not.toHaveBeenCalled();
    });

    it('should close when clicking on overlay element', () => {
      component.visible = true;
      component['initializeListeners']();
      fixture.detectChanges();

      spyOn(component, 'closeCalendar');

      const overlayEl = document.createElement('div');
      overlayEl.classList.add('po-datetimepicker-calendar-overlay');
      component['dialogPicker'] = { nativeElement: document.createElement('div') } as any;
      component['dialogPicker'].nativeElement.appendChild(overlayEl);

      component.wasClickedOnPicker({ target: overlayEl } as any);

      expect(component.closeCalendar).toHaveBeenCalled();
      component['removeListeners']();
    });

    it('should not close when the mouse is pressed on picker and released outside', () => {
      component.visible = true;
      fixture.detectChanges();

      const dialogEl = document.createElement('div');
      const insideEl = document.createElement('input');
      dialogEl.appendChild(insideEl);
      document.body.appendChild(dialogEl);
      component['dialogPicker'] = { nativeElement: dialogEl } as any;
      component['initializeListeners']();

      spyOn(component, 'closeCalendar');

      insideEl.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
      document.body.dispatchEvent(new MouseEvent('click', { bubbles: true }));

      expect(component.closeCalendar).not.toHaveBeenCalled();

      document.body.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
      document.body.dispatchEvent(new MouseEvent('click', { bubbles: true }));

      expect(component.closeCalendar).toHaveBeenCalledTimes(1);
      component['removeListeners']();
      dialogEl.remove();
    });

    it('should close when the mouse is pressed on overlay and released outside', () => {
      component.visible = true;
      fixture.detectChanges();

      const dialogEl = document.createElement('div');
      const overlayEl = document.createElement('div');
      overlayEl.classList.add('po-datetimepicker-calendar-overlay');
      dialogEl.appendChild(overlayEl);
      document.body.appendChild(dialogEl);
      component['dialogPicker'] = { nativeElement: dialogEl } as any;
      component['initializeListeners']();

      spyOn(component, 'closeCalendar');

      overlayEl.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
      document.body.dispatchEvent(new MouseEvent('click', { bubbles: true }));

      expect(component.closeCalendar).toHaveBeenCalled();
      component['removeListeners']();
      dialogEl.remove();
    });

    it('should not consider the target inside picker when dialogPicker is undefined', () => {
      component['dialogPicker'] = undefined;

      expect(component['isInsidePicker'](document.createElement('div'))).toBeFalse();
    });
  });

  describe('onKeyup:', () => {
    it('should not process when readonly', () => {
      component['_readonly'] = true;
      spyOn(component, 'controlModel');

      const event = { target: component.inputEl.nativeElement } as any;
      component.onKeyup(event);

      expect(component.controlModel).not.toHaveBeenCalled();
    });

    it('should not process when target is not the input', () => {
      spyOn(component, 'controlModel');

      const event = { target: document.createElement('div') } as any;
      component.onKeyup(event);

      expect(component.controlModel).not.toHaveBeenCalled();
    });

    it('should call objMask.keyup when target is input', () => {
      component['objMask'] = {
        keyup: jasmine.createSpy('keyup'),
        valueToModel: ''
      } as any;

      const event = { target: component.inputEl.nativeElement } as any;
      component.onKeyup(event);

      expect(component['objMask'].keyup).toHaveBeenCalledWith(event);
    });

    it('should clear date and timeValue when valueToModel length is less than expected', () => {
      component['objMask'] = {
        keyup: jasmine.createSpy('keyup'),
        valueToModel: '1234'
      } as any;
      component.inputEl.nativeElement.value = '12/3';
      component['date'] = new Date(2026, 4, 12);
      component['timeValue'] = '14:30';

      spyOn(component, 'controlModel');
      const event = { target: component.inputEl.nativeElement } as any;
      component.onKeyup(event);

      expect(component['date']).toBeUndefined();
      expect(component['timeValue']).toBe('');
      expect(component.controlModel).toHaveBeenCalled();
    });

    it('should parse and sync when valueToModel length meets expected length', () => {
      component['objMask'] = {
        keyup: jasmine.createSpy('keyup'),
        valueToModel: '12/10/2026 14:30'
      } as any;
      component.inputEl.nativeElement.value = '12/10/2026 14:30';

      spyOn<any>(component, 'parseDateTimeFromInput').and.returnValue({ date: new Date(2026, 9, 12), time: '14:30' });
      spyOn(component, 'controlModel');
      const event = { target: component.inputEl.nativeElement } as any;
      component.onKeyup(event);

      expect(component['parseDateTimeFromInput']).toHaveBeenCalledWith('12/10/2026 14:30');
      expect(component.controlModel).toHaveBeenCalled();
    });

    it('should not set invalidDatetime during typing when parse fails', () => {
      component['objMask'] = {
        keyup: jasmine.createSpy('keyup'),
        valueToModel: '12/10/2026 14:30'
      } as any;
      component.inputEl.nativeElement.value = '12/10/2026 14:30';

      spyOn<any>(component, 'parseDateTimeFromInput').and.returnValue(null);
      spyOn(component, 'callOnChange');
      const event = { target: component.inputEl.nativeElement } as any;
      component.onKeyup(event);

      expect(component.callOnChange).not.toHaveBeenCalledWith(component.literals.invalidDatetime);
    });

    it('should clear date and timeValue when objMask.valueToModel is falsy and not empty string', () => {
      component['objMask'] = {
        keyup: jasmine.createSpy('keyup'),
        valueToModel: undefined
      } as any;
      component['date'] = new Date(2026, 4, 12);
      component['timeValue'] = '14:30';

      const event = { target: component.inputEl.nativeElement } as any;
      component.onKeyup(event);

      expect(component['date']).toBeUndefined();
      expect(component['timeValue']).toBe('');
    });

    it('should set currentPeriod to PM when parsed time hours >= 12 in 12h format', () => {
      fixture.componentRef.setInput('p-format-time', '12');
      fixture.detectChanges();

      component['objMask'] = {
        keyup: jasmine.createSpy('keyup'),
        valueToModel: '12/10/2026 02:30'
      } as any;
      component.inputEl.nativeElement.value = '12/10/2026 02:30';
      component.currentPeriod = 'AM';

      spyOn<any>(component, 'parseDateTimeFromInput').and.returnValue({ date: new Date(2026, 9, 12), time: '14:30' });
      const event = { target: component.inputEl.nativeElement } as any;
      component.onKeyup(event);

      expect(component.currentPeriod).toBe('PM');
    });

    it('should set currentPeriod to AM when parsed time hours < 12 in 12h format', () => {
      fixture.componentRef.setInput('p-format-time', '12');
      fixture.detectChanges();

      component['objMask'] = {
        keyup: jasmine.createSpy('keyup'),
        valueToModel: '12/10/2026 09:30'
      } as any;
      component.inputEl.nativeElement.value = '12/10/2026 09:30';
      component.currentPeriod = 'PM';

      spyOn<any>(component, 'parseDateTimeFromInput').and.returnValue({ date: new Date(2026, 9, 12), time: '09:30' });
      const event = { target: component.inputEl.nativeElement } as any;
      component.onKeyup(event);

      expect(component.currentPeriod).toBe('AM');
    });

    it('should not change currentPeriod in 24h format', () => {
      fixture.componentRef.setInput('p-format-time', '24');
      fixture.detectChanges();

      component['objMask'] = {
        keyup: jasmine.createSpy('keyup'),
        valueToModel: '12/10/2026 14:30'
      } as any;
      component.inputEl.nativeElement.value = '12/10/2026 14:30';
      component.currentPeriod = 'AM';

      spyOn<any>(component, 'parseDateTimeFromInput').and.returnValue({ date: new Date(2026, 9, 12), time: '14:30' });
      const event = { target: component.inputEl.nativeElement } as any;
      component.onKeyup(event);

      expect(component.currentPeriod).toBe('AM');
    });
  });

  describe('normalizeTimeWithSeconds:', () => {
    it('should append :00 when showSeconds is true and time has only HH:mm', () => {
      fixture.componentRef.setInput('p-show-seconds', true);
      fixture.detectChanges();

      expect(component['normalizeTimeWithSeconds']('14:30')).toBe('14:30:00');
    });

    it('should not modify time when it already has seconds', () => {
      fixture.componentRef.setInput('p-show-seconds', true);
      fixture.detectChanges();

      expect(component['normalizeTimeWithSeconds']('14:30:45')).toBe('14:30:45');
    });

    it('should return time unchanged when showSeconds is false', () => {
      fixture.componentRef.setInput('p-show-seconds', false);
      fixture.detectChanges();

      expect(component['normalizeTimeWithSeconds']('14:30')).toBe('14:30');
    });

    it('should return empty string unchanged', () => {
      fixture.componentRef.setInput('p-show-seconds', true);
      fixture.detectChanges();

      expect(component['normalizeTimeWithSeconds']('')).toBe('');
    });

    it('should return null/undefined unchanged', () => {
      fixture.componentRef.setInput('p-show-seconds', true);
      fixture.detectChanges();

      expect(component['normalizeTimeWithSeconds'](null)).toBeNull();
      expect(component['normalizeTimeWithSeconds'](undefined)).toBeUndefined();
    });
  });

  describe('hasInvalidClass - hasValidatorRequired branch:', () => {
    it('should return true when hasValidatorRequired is true and isRequired is false', () => {
      component.el.nativeElement.classList.add('ng-invalid');
      component.el.nativeElement.classList.add('ng-dirty');
      component.inputEl.nativeElement.value = '';
      component['hasValidatorRequired'] = true;
      component['_required'] = false;
      fixture.componentRef.setInput('p-required-field-error-message', true);
      fixture.detectChanges();

      expect(component.hasInvalidClass()).toBe(true);
    });
  });

  describe('onKeydown - readonly branch:', () => {
    it('should return early when readonly', () => {
      component['_readonly'] = true;
      spyOn(component, 'togglePicker');

      const event = new KeyboardEvent('keydown', { key: 'Escape' });
      component.visible = true;
      component.onKeydown(event);

      expect(component.togglePicker).not.toHaveBeenCalled();
    });
  });

  describe('eventOnBlur - else branch (incomplete input):', () => {
    it('should mark as invalid when input is incomplete', () => {
      component['objMask'] = {
        blur: jasmine.createSpy('blur'),
        valueToModel: '1234'
      } as any;
      component.inputEl.nativeElement.value = '12/1';

      spyOn(component, 'callOnChange');
      const event = { target: component.inputEl.nativeElement };
      component.eventOnBlur(event);

      expect(component.callOnChange).toHaveBeenCalledWith(component.literals.invalidDatetime);
      expect(component['date']).toBeUndefined();
      expect(component['timeValue']).toBe('');
    });

    it('should emit p-change with invalidDatetime when input is incomplete', () => {
      component['objMask'] = {
        blur: jasmine.createSpy('blur'),
        valueToModel: '1234'
      } as any;
      component.inputEl.nativeElement.value = '12/1';
      component['valueBeforeChange'] = '2026-06-20T08:30:00-03:00';

      spyOn(component.onchange, 'emit');
      const event = { target: component.inputEl.nativeElement };
      component.eventOnBlur(event);

      expect(component.onchange.emit).toHaveBeenCalledWith(component.literals.invalidDatetime);
    });
  });

  describe('parseInputAndSync - invalid value does not emit p-change directly:', () => {
    it('should not emit p-change when called directly (emission happens on blur)', () => {
      component['valueBeforeChange'] = '2026-06-20T08:30:00-03:00';
      spyOn(component.onchange, 'emit');

      component['parseInputAndSync']('32/01/2026 10:00');

      expect(component['date']).toBeUndefined();
      expect(component['timeValue']).toBe('');
      expect(component.onchange.emit).not.toHaveBeenCalled();
    });

    it('should call onChange with invalidDatetime when date parse fails', () => {
      spyOn(component, 'callOnChange');

      component['parseInputAndSync']('32/01/2026 10:00');

      expect(component.callOnChange).toHaveBeenCalledWith(component.literals.invalidDatetime);
    });
  });

  describe('eventOnBlur - complete input but invalid value:', () => {
    it('should emit p-change with invalidDatetime when value is complete but invalid', () => {
      component['objMask'] = {
        blur: jasmine.createSpy('blur'),
        valueToModel: '99/99/9999 99:99'
      } as any;
      component.inputEl.nativeElement.value = '99/99/9999 99:99';
      component['valueBeforeChange'] = '2026-06-20T08:30:00-03:00';

      spyOn(component.onchange, 'emit');
      component.eventOnBlur({ target: component.inputEl.nativeElement });

      expect(component['date']).toBeUndefined();
      expect(component.onchange.emit).toHaveBeenCalledWith(component.literals.invalidDatetime);
    });

    it('should emit p-change with invalidDatetime when time part is invalid on blur', () => {
      component['objMask'] = {
        blur: jasmine.createSpy('blur'),
        valueToModel: '15/06/2026 25:00'
      } as any;
      component.inputEl.nativeElement.value = '15/06/2026 25:00';
      component['valueBeforeChange'] = '2026-06-20T08:30:00-03:00';

      spyOn(component.onchange, 'emit');
      component.eventOnBlur({ target: component.inputEl.nativeElement });

      expect(component.onchange.emit).toHaveBeenCalledWith(component.literals.invalidDatetime);
    });
  });

  describe('eventOnBlur - complete input with valid date+time:', () => {
    it('should parse input and emit change when valueToModel meets expected length', () => {
      component['objMask'] = {
        blur: jasmine.createSpy('blur'),
        valueToModel: '12/10/2026 14:30'
      } as any;
      component.inputEl.nativeElement.value = '12/10/2026 14:30';
      component['valueBeforeChange'] = '';

      spyOn(component.onchange, 'emit');
      const event = { target: component.inputEl.nativeElement };
      component.eventOnBlur(event);

      expect(component['date']).toBeDefined();
      expect(component['timeValue']).toBe('14:30');
      expect(component.onchange.emit).toHaveBeenCalled();
    });
  });

  describe('eventOnClick:', () => {
    it('should call objMask.click when not mobile and not readonly', () => {
      spyOn(component, 'verifyMobile').and.returnValue(null);
      component['_readonly'] = false;
      component['objMask'] = { click: jasmine.createSpy('click') };

      const event = { target: component.inputEl.nativeElement };
      component.eventOnClick(event);

      expect(component['objMask'].click).toHaveBeenCalledWith(event);
    });

    it('should toggle picker on mobile', fakeAsync(() => {
      spyOn(component, 'verifyMobile').and.returnValue(['mobile'] as any);
      spyOn(component, 'togglePicker');

      const event = { target: { blur: jasmine.createSpy('blur') } };
      component.eventOnClick(event);
      tick(10);

      expect(event.target.blur).toHaveBeenCalled();
      expect(component.togglePicker).toHaveBeenCalled();
    }));
  });

  describe('isFocusOnFirstCombo:', () => {
    it('should return false when no combo is focused', () => {
      expect(component['isFocusOnFirstCombo']()).toBe(false);
    });
  });

  describe('eventOnCalendarKeydown:', () => {
    it('should close calendar on Shift+Tab when first combo is focused', () => {
      spyOn(component, 'closeCalendar');
      spyOn<any>(component, 'isFocusOnFirstCombo').and.returnValue(true);

      const event = new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true });
      component.eventOnCalendarKeydown(event);

      expect(component.closeCalendar).toHaveBeenCalledWith(false);
    });

    it('should not close calendar on Tab without Shift', () => {
      spyOn(component, 'closeCalendar');
      spyOn<any>(component, 'isFocusOnFirstCombo').and.returnValue(true);

      const event = new KeyboardEvent('keydown', { key: 'Tab', shiftKey: false });
      component.eventOnCalendarKeydown(event);

      expect(component.closeCalendar).not.toHaveBeenCalled();
    });

    it('should not close calendar when first combo is not focused', () => {
      spyOn(component, 'closeCalendar');
      spyOn<any>(component, 'isFocusOnFirstCombo').and.returnValue(false);

      const event = new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true });
      component.eventOnCalendarKeydown(event);

      expect(component.closeCalendar).not.toHaveBeenCalled();
    });
  });

  describe('refreshValue - inputEl guard:', () => {
    it('should return early when inputEl is undefined', () => {
      const originalInputEl = component.inputEl;
      component['inputEl'] = undefined;

      expect(() => component.refreshValue(new Date())).not.toThrow();

      component['inputEl'] = originalInputEl;
    });
  });

  describe('onDateChange - today behaves like any other date:', () => {
    it('should not close calendar when selecting today with existing timeValue (same as any other date)', () => {
      const today = new Date();
      const todayISO = `${today.getFullYear()}-${('0' + (today.getMonth() + 1)).slice(-2)}-${('0' + today.getDate()).slice(-2)}`;

      component['timeValue'] = '14:30';
      component['valueBeforeChange'] = '2026-05-09T14:30:00-03:00';
      component.visible = true;
      spyOn(component, 'closeCalendar');
      spyOn(component, 'controlModel');

      component.onDateChange(todayISO);

      expect(component.controlModel).toHaveBeenCalled();
      expect(component.closeCalendar).not.toHaveBeenCalled();
    });

    it('should not close calendar when selecting today without timeValue', () => {
      const today = new Date();
      const todayISO = `${today.getFullYear()}-${('0' + (today.getMonth() + 1)).slice(-2)}-${('0' + today.getDate()).slice(-2)}`;

      component['timeValue'] = '';
      component.visible = true;
      spyOn(component, 'closeCalendar');

      component.onDateChange(todayISO);

      expect(component.closeCalendar).not.toHaveBeenCalled();
    });
  });

  describe('onDateChange - non-today date with existing timeValue:', () => {
    it('should propagate model and emit change when selecting a date with existing timeValue', () => {
      component['timeValue'] = '14:30';
      component['valueBeforeChange'] = '2026-05-09T14:30:00-03:00';
      component.visible = true;
      spyOn(component, 'controlModel');
      spyOn(component.onchange, 'emit');

      component.onDateChange('2026-05-15');

      expect(component['date'].getDate()).toBe(15);
      expect(component.controlModel).toHaveBeenCalled();
      expect(component.onchange.emit).toHaveBeenCalled();
    });

    it('should not close calendar when selecting a non-today date with existing timeValue', () => {
      component['timeValue'] = '10:00';
      component.visible = true;
      spyOn(component, 'closeCalendar');

      component.onDateChange('2026-05-15');

      expect(component.closeCalendar).not.toHaveBeenCalled();
      expect(component.visible).toBe(true);
    });

    it('should update display via refreshValue when selecting a non-today date with existing timeValue', () => {
      component['timeValue'] = '08:45';
      spyOn(component, 'refreshValue');

      component.onDateChange('2026-06-20');

      expect(component.refreshValue).toHaveBeenCalledWith(component['date']);
    });

    it('should not propagate model when selecting a date without existing timeValue', () => {
      component['timeValue'] = '';
      spyOn(component, 'controlModel');
      spyOn(component.onchange, 'emit');

      component.onDateChange('2026-05-15');

      expect(component.controlModel).not.toHaveBeenCalled();
      expect(component.onchange.emit).not.toHaveBeenCalled();
    });
  });

  describe('showAdditionalHelp:', () => {
    it('should toggle displayAdditionalHelp', () => {
      component.displayAdditionalHelp = false;
      const result = component.showAdditionalHelp();
      expect(component.displayAdditionalHelp).toBe(true);
      expect(result).toBe(true);
    });

    it('should call helper eventOnClick when helper has eventOnClick and no label', () => {
      fixture.componentRef.setInput('p-label', undefined);
      fixture.componentRef.setInput('p-helper', { eventOnClick: jasmine.createSpy('eventOnClick') });
      fixture.detectChanges();

      component.showAdditionalHelp();

      expect(component.poHelperComponent()['eventOnClick']).toHaveBeenCalled();
    });
  });

  describe('formatToDisplay:', () => {
    it('should return empty string when date is null', () => {
      expect(component['formatToDisplay'](null, '14:30')).toBe('');
    });

    it('should return empty string when date is undefined', () => {
      expect(component['formatToDisplay'](undefined, '14:30')).toBe('');
    });

    it('should show --:-- placeholder when time is empty', () => {
      const result = component['formatToDisplay'](new Date(2026, 4, 12), '');
      expect(result).toContain('--:--');
    });

    it('should show --:--:-- placeholder when time is empty and showSeconds is true', () => {
      fixture.componentRef.setInput('p-show-seconds', true);
      fixture.detectChanges();

      const result = component['formatToDisplay'](new Date(2026, 4, 12), '');
      expect(result).toContain('--:--:--');
    });
  });

  describe('parseInputAndSync - else branch:', () => {
    it('should set invalid when parse fails', () => {
      spyOn(component, 'callOnChange');
      component['parseInputAndSync']('invalid/date time');

      expect(component['date']).toBeUndefined();
      expect(component['timeValue']).toBe('');
      expect(component.callOnChange).toHaveBeenCalledWith(component.literals.invalidDatetime);
    });
  });

  describe('parseDateTimeFromInput - null returns:', () => {
    it('should return null when input is empty', () => {
      expect(component['parseDateTimeFromInput']('')).toBeNull();
    });

    it('should return null when date part is invalid', () => {
      expect(component['parseDateTimeFromInput']('99/99/9999 14:30')).toBeNull();
    });

    it('should return null when time part is invalid', () => {
      expect(component['parseDateTimeFromInput']('12/05/2026 99:99')).toBeNull();
    });
  });

  describe('getDateFromFormattedString - null returns:', () => {
    it('should return null when format indices are not found', () => {
      // Force a format without dd/mm/yyyy
      component['_format'] = 'xxxx';
      const separator = '/';
      expect(component['getDateFromFormattedString']('12/05/2026', separator)).toBeNull();
    });

    it('should return null when parsed values are NaN', () => {
      const separator = '/';
      expect(component['getDateFromFormattedString']('ab/cd/efgh', separator)).toBeNull();
    });

    it('should return null when date is inconsistent (e.g. 31/02/2026)', () => {
      const separator = '/';
      expect(component['getDateFromFormattedString']('31/02/2026', separator)).toBeNull();
    });
  });

  describe('parseTimeFromInput:', () => {
    it('should return null when timeStr is empty', () => {
      expect(component['parseTimeFromInput']('')).toBeNull();
    });

    it('should return null when timeStr is null', () => {
      expect(component['parseTimeFromInput'](null)).toBeNull();
    });

    describe('24h format:', () => {
      it('should parse valid HH:mm', () => {
        expect(component['parseTimeFromInput']('14:30')).toBe('14:30');
      });

      it('should parse valid HH:mm:ss', () => {
        expect(component['parseTimeFromInput']('14:30:45')).toBe('14:30:45');
      });

      it('should return null for invalid hours (>23)', () => {
        expect(component['parseTimeFromInput']('25:00')).toBeNull();
      });

      it('should return null for invalid minutes (>59)', () => {
        expect(component['parseTimeFromInput']('14:60')).toBeNull();
      });

      it('should return null for invalid seconds (>59)', () => {
        expect(component['parseTimeFromInput']('14:30:60')).toBeNull();
      });

      it('should return null when parts length is less than 2', () => {
        expect(component['parseTimeFromInput']('14')).toBeNull();
      });

      it('should return null for NaN hours', () => {
        expect(component['parseTimeFromInput']('ab:30')).toBeNull();
      });
    });

    describe('12h format:', () => {
      beforeEach(() => {
        fixture.componentRef.setInput('p-format-time', '12');
        fixture.detectChanges();
      });

      it('should parse valid hh:mm AM', () => {
        const result = component['parseTimeFromInput']('02:30 AM');
        expect(result).toBe('02:30');
      });

      it('should parse valid hh:mm PM', () => {
        const result = component['parseTimeFromInput']('02:30 PM');
        expect(result).toBe('14:30');
      });

      it('should convert 12:00 AM to 00:00', () => {
        const result = component['parseTimeFromInput']('12:00 AM');
        expect(result).toBe('00:00');
      });

      it('should keep 12:00 PM as 12:00', () => {
        const result = component['parseTimeFromInput']('12:00 PM');
        expect(result).toBe('12:00');
      });

      it('should use currentPeriod when AM/PM is not in string', () => {
        component.currentPeriod = 'PM';
        const result = component['parseTimeFromInput']('02:30');
        expect(result).toBe('14:30');
      });

      it('should use AM as default currentPeriod when AM/PM is not in string', () => {
        component.currentPeriod = 'AM';
        const result = component['parseTimeFromInput']('02:30');
        expect(result).toBe('02:30');
      });

      it('should return null for invalid hours (>12)', () => {
        expect(component['parseTimeFromInput']('13:30 AM')).toBeNull();
      });

      it('should return null for invalid hours (<1)', () => {
        expect(component['parseTimeFromInput']('00:30 AM')).toBeNull();
      });

      it('should return null when parts length is less than 2', () => {
        expect(component['parseTimeFromInput']('02 AM')).toBeNull();
      });

      it('should parse hh:mm:ss AM with seconds', () => {
        const result = component['parseTimeFromInput']('02:30:45 AM');
        expect(result).toBe('02:30:45');
      });

      it('should return null for invalid seconds in 12h format', () => {
        expect(component['parseTimeFromInput']('02:30:60 AM')).toBeNull();
      });
    });

    describe('with showSeconds enabled:', () => {
      beforeEach(() => {
        fixture.componentRef.setInput('p-show-seconds', true);
        fixture.detectChanges();
      });

      it('should return null when only HH:mm is provided without seconds', () => {
        expect(component['parseTimeFromInput']('14:30')).toBeNull();
      });

      it('should return valid time when HH:mm:ss is provided', () => {
        expect(component['parseTimeFromInput']('14:30:45')).toBe('14:30:45');
      });

      it('should return null for invalid seconds value', () => {
        expect(component['parseTimeFromInput']('14:30:60')).toBeNull();
      });
    });
  });

  describe('showAdditionalHelp - helperEl branches:', () => {
    it('should close helper popover when helperIsVisible returns true', () => {
      fixture.componentRef.setInput('p-label', undefined);
      fixture.componentRef.setInput('p-helper', 'Some help text');
      fixture.detectChanges();

      component['helperEl'] = {
        helperIsVisible: jasmine.createSpy('helperIsVisible').and.returnValue(true),
        closeHelperPopover: jasmine.createSpy('closeHelperPopover'),
        openHelperPopover: jasmine.createSpy('openHelperPopover')
      } as any;

      component.showAdditionalHelp();

      expect(component['helperEl'].closeHelperPopover).toHaveBeenCalled();
      expect(component['helperEl'].openHelperPopover).not.toHaveBeenCalled();
    });

    it('should open helper popover when helperIsVisible returns false', () => {
      fixture.componentRef.setInput('p-label', undefined);
      fixture.componentRef.setInput('p-helper', 'Some help text');
      fixture.detectChanges();

      component['helperEl'] = {
        helperIsVisible: jasmine.createSpy('helperIsVisible').and.returnValue(false),
        closeHelperPopover: jasmine.createSpy('closeHelperPopover'),
        openHelperPopover: jasmine.createSpy('openHelperPopover')
      } as any;

      component.showAdditionalHelp();

      expect(component['helperEl'].openHelperPopover).toHaveBeenCalled();
      expect(component['helperEl'].closeHelperPopover).not.toHaveBeenCalled();
    });
  });

  describe('getExpectedInputLength:', () => {
    it('should return 16 for default 24h without seconds (formatted length)', () => {
      fixture.componentRef.setInput('p-show-seconds', false);
      fixture.componentRef.setInput('p-format-time', '24');
      fixture.detectChanges();

      expect(component['getExpectedInputLength']()).toBe(16);
    });

    it('should return 19 when showSeconds is true (formatted length)', () => {
      fixture.componentRef.setInput('p-show-seconds', true);
      fixture.componentRef.setInput('p-format-time', '24');
      fixture.detectChanges();

      expect(component['getExpectedInputLength']()).toBe(19);
    });

    it('should return 16 for 12h format without seconds (AM/PM is separate input)', () => {
      fixture.componentRef.setInput('p-show-seconds', false);
      fixture.componentRef.setInput('p-format-time', '12');
      fixture.detectChanges();

      expect(component['getExpectedInputLength']()).toBe(16);
    });

    it('should return 19 for 12h format with seconds (AM/PM is separate input)', () => {
      fixture.componentRef.setInput('p-show-seconds', true);
      fixture.componentRef.setInput('p-format-time', '12');
      fixture.detectChanges();

      expect(component['getExpectedInputLength']()).toBe(19);
    });
  });

  describe('adjustCalendarPosition - fallback dimensions:', () => {
    it('should use dialogPicker scrollHeight/scrollWidth when no .po-calendar-date-time found', fakeAsync(() => {
      component.visible = true;
      component['dialogPicker'] = {
        nativeElement: {
          querySelector: () => null,
          scrollHeight: 400,
          scrollWidth: 600,
          style: { height: '', width: '', setProperty: jasmine.createSpy('setProperty') }
        }
      } as any;

      spyOn(component['controlPosition'], 'setElements');
      spyOn(component['controlPosition'], 'adjustPosition');

      component['adjustCalendarPosition']();
      tick(20);

      expect(component['dialogPicker'].nativeElement.style.height).toBe('400px');
      expect(component['dialogPicker'].nativeElement.style.width).toBe('600px');
    }));
  });

  describe('initializeListeners:', () => {
    it('should register click listener that calls wasClickedOnPicker', () => {
      spyOn(component, 'wasClickedOnPicker');

      // Captura o callback registrado para 'click' no document ao invés de disparar
      // um evento global em `document`, que acionaria listeners vazados de outras
      // instâncias/testes e tornaria o teste intermitente.
      let clickCallback: (event: MouseEvent) => void;
      spyOn(component['renderer'], 'listen').and.callFake((target: any, eventName: string, callback: any) => {
        if (target === 'document' && eventName === 'click') {
          clickCallback = callback;
        }
        return () => {};
      });

      component['initializeListeners']();

      clickCallback(new MouseEvent('click'));

      expect(component.wasClickedOnPicker).toHaveBeenCalled();
      component['removeListeners']();
    });

    it('should register mousedown listener that calls isInsidePicker', () => {
      spyOn(component as any, 'isInsidePicker').and.returnValue(true);
      component['initializeListeners']();

      document.dispatchEvent(new MouseEvent('mousedown'));

      expect(component['isInsidePicker']).toHaveBeenCalled();
      expect(component['mouseDownGuard'].consume()).toBeTrue();
      component['removeListeners']();
    });

    it('should remove mousedown listener on removeListeners', () => {
      spyOn(component as any, 'isInsidePicker').and.returnValue(true);
      component['initializeListeners']();
      component['removeListeners']();

      document.dispatchEvent(new MouseEvent('mousedown'));

      expect(component['isInsidePicker']).not.toHaveBeenCalled();
      expect(component['mouseDownGuard'].consume()).toBeFalse();
    });

    it('should register resize listener that calls closeCalendar', () => {
      spyOn(component, 'closeCalendar');
      component['initializeListeners']();

      window.dispatchEvent(new Event('resize'));

      expect(component.closeCalendar).toHaveBeenCalled();
      component['removeListeners']();
    });

    it('should register scroll listener', () => {
      component.visible = true;
      const spy = spyOn(component['controlPosition'], 'adjustPosition');
      component['initializeListeners']();

      const scrollableEl = document.createElement('div');
      document.body.appendChild(scrollableEl);
      scrollableEl.dispatchEvent(new Event('scroll', { bubbles: true }));

      // scroll with capture=true is on window, dispatch on document
      window.dispatchEvent(new Event('scroll'));

      expect(spy).toHaveBeenCalled();

      component['removeListeners']();
      scrollableEl.remove();
    });
  });

  describe('onScroll:', () => {
    it('should call adjustPosition when visible', () => {
      component.visible = true;
      spyOn(component['controlPosition'], 'adjustPosition');

      component['onScroll']();

      expect(component['controlPosition'].adjustPosition).toHaveBeenCalled();
    });

    it('should not call adjustPosition when not visible', () => {
      component.visible = false;
      spyOn(component['controlPosition'], 'adjustPosition');

      component['onScroll']();

      expect(component['controlPosition'].adjustPosition).not.toHaveBeenCalled();
    });
  });

  describe('eventOnButtonKeydown:', () => {
    it('should focus first combo when Tab without Shift, calendar visible, no label, and helper exists', () => {
      component.visible = true;
      fixture.componentRef.setInput('p-label', undefined);
      fixture.componentRef.setInput('p-helper', 'test helper');
      fixture.detectChanges();

      const comboInput = document.createElement('input');
      comboInput.classList.add('po-combo-input');
      const comboWrapper = document.createElement('div');
      comboWrapper.classList.add('po-combo-first');
      comboWrapper.appendChild(comboInput);

      component['dialogPicker'] = {
        nativeElement: { querySelector: () => comboInput }
      } as any;

      spyOn(comboInput, 'focus');
      const event = new KeyboardEvent('keydown', { key: 'Tab', shiftKey: false });
      spyOn(event, 'preventDefault');
      spyOn(event, 'stopPropagation');

      component.eventOnButtonKeydown(event);

      expect(event.preventDefault).toHaveBeenCalled();
      expect(event.stopPropagation).toHaveBeenCalled();
      expect(comboInput.focus).toHaveBeenCalled();
    });

    it('should not focus combo when calendar is not visible', () => {
      component.visible = false;
      fixture.componentRef.setInput('p-label', undefined);
      fixture.componentRef.setInput('p-helper', 'test helper');
      fixture.detectChanges();

      const event = new KeyboardEvent('keydown', { key: 'Tab', shiftKey: false });
      spyOn(event, 'preventDefault');

      component.eventOnButtonKeydown(event);

      expect(event.preventDefault).not.toHaveBeenCalled();
    });

    it('should not focus combo on Shift+Tab', () => {
      component.visible = true;
      fixture.componentRef.setInput('p-label', undefined);
      fixture.componentRef.setInput('p-helper', 'test helper');
      fixture.detectChanges();

      const event = new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true });
      spyOn(event, 'preventDefault');

      component.eventOnButtonKeydown(event);

      expect(event.preventDefault).not.toHaveBeenCalled();
    });
  });

  describe('onFieldClick:', () => {
    it('should focus input when clicking on wrapper area', () => {
      spyOn(component, 'focus');
      const target = document.createElement('div');

      component.onFieldClick({ target });

      expect(component.focus).toHaveBeenCalled();
    });

    it('should not focus input when clicking on period input', () => {
      spyOn(component, 'focus');
      const periodEl = document.createElement('input');
      const periodWrapper = document.createElement('div');
      periodWrapper.classList.add('po-datetimepicker-field-period');
      periodWrapper.appendChild(periodEl);
      document.body.appendChild(periodWrapper);

      component.onFieldClick({ target: periodEl });

      expect(component.focus).not.toHaveBeenCalled();
      document.body.removeChild(periodWrapper);
    });

    it('should not focus input when clicking on icon container', () => {
      spyOn(component, 'focus');
      const button = document.createElement('button');
      const iconContainer = document.createElement('div');
      iconContainer.classList.add('po-field-icon-container-right');
      iconContainer.appendChild(button);
      document.body.appendChild(iconContainer);

      component.onFieldClick({ target: button });

      expect(component.focus).not.toHaveBeenCalled();
      document.body.removeChild(iconContainer);
    });

    it('should not focus when disabled', () => {
      component['_disabled'] = true;
      spyOn(component, 'focus');

      component.onFieldClick({ target: document.createElement('div') });

      expect(component.focus).not.toHaveBeenCalled();
    });

    it('should not focus when readonly', () => {
      component['_readonly'] = true;
      spyOn(component, 'focus');

      component.onFieldClick({ target: document.createElement('div') });

      expect(component.focus).not.toHaveBeenCalled();
    });
  });

  describe('onPeriodKeydown:', () => {
    beforeEach(() => {
      fixture.componentRef.setInput('p-format-time', '12');
      fixture.detectChanges();
    });

    it('should toggle period on ArrowUp', () => {
      component.currentPeriod = 'AM';
      const event = new KeyboardEvent('keydown', { key: 'ArrowUp' });
      spyOn(event, 'preventDefault');

      component.onPeriodKeydown(event);

      expect(event.preventDefault).toHaveBeenCalled();
      expect(component.currentPeriod).toBe('PM');
    });

    it('should toggle period on ArrowDown', () => {
      component.currentPeriod = 'PM';
      const event = new KeyboardEvent('keydown', { key: 'ArrowDown' });
      spyOn(event, 'preventDefault');

      component.onPeriodKeydown(event);

      expect(event.preventDefault).toHaveBeenCalled();
      expect(component.currentPeriod).toBe('AM');
    });

    it('should not toggle period when disabled', () => {
      component['_disabled'] = true;
      component.currentPeriod = 'AM';
      const event = new KeyboardEvent('keydown', { key: 'ArrowUp' });

      component.onPeriodKeydown(event);

      expect(component.currentPeriod).toBe('AM');
    });

    it('should not toggle period when readonly', () => {
      component['_readonly'] = true;
      component.currentPeriod = 'AM';
      const event = new KeyboardEvent('keydown', { key: 'ArrowUp' });

      component.onPeriodKeydown(event);

      expect(component.currentPeriod).toBe('AM');
    });

    it('should prevent default on Backspace', () => {
      const event = new KeyboardEvent('keydown', { key: 'Backspace' });
      spyOn(event, 'preventDefault');

      component.onPeriodKeydown(event);

      expect(event.preventDefault).toHaveBeenCalled();
    });

    it('should prevent default on Delete', () => {
      const event = new KeyboardEvent('keydown', { key: 'Delete' });
      spyOn(event, 'preventDefault');

      component.onPeriodKeydown(event);

      expect(event.preventDefault).toHaveBeenCalled();
    });

    it('should focus input on Shift+Tab', () => {
      spyOn(component, 'focus');
      const event = new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true });
      spyOn(event, 'preventDefault');

      component.onPeriodKeydown(event);

      expect(event.preventDefault).toHaveBeenCalled();
      expect(component.focus).toHaveBeenCalled();
    });

    it('should allow natural tab on Tab without Shift', () => {
      const event = new KeyboardEvent('keydown', { key: 'Tab', shiftKey: false });
      spyOn(event, 'preventDefault');

      component.onPeriodKeydown(event);

      expect(event.preventDefault).not.toHaveBeenCalled();
    });

    it('should block character input', () => {
      const event = new KeyboardEvent('keydown', { key: 'a' });
      spyOn(event, 'preventDefault');

      component.onPeriodKeydown(event);

      expect(event.preventDefault).toHaveBeenCalled();
    });
  });

  describe('onPeriodClick:', () => {
    beforeEach(() => {
      fixture.componentRef.setInput('p-format-time', '12');
      fixture.detectChanges();
    });

    it('should toggle period on click', () => {
      component.currentPeriod = 'AM';
      component.onPeriodClick(new MouseEvent('click'));

      expect(component.currentPeriod).toBe('PM');
    });

    it('should not toggle when disabled', () => {
      component['_disabled'] = true;
      component.currentPeriod = 'AM';
      component.onPeriodClick(new MouseEvent('click'));

      expect(component.currentPeriod).toBe('AM');
    });

    it('should not toggle when readonly', () => {
      component['_readonly'] = true;
      component.currentPeriod = 'AM';
      component.onPeriodClick(new MouseEvent('click'));

      expect(component.currentPeriod).toBe('AM');
    });
  });

  describe('togglePeriod:', () => {
    beforeEach(() => {
      fixture.componentRef.setInput('p-format-time', '12');
      fixture.detectChanges();
    });

    it('should alternate between AM and PM', () => {
      component.currentPeriod = 'AM';
      component['togglePeriod']();
      expect(component.currentPeriod).toBe('PM');

      component['togglePeriod']();
      expect(component.currentPeriod).toBe('AM');
    });

    it('should emit change when value is complete and period changes', () => {
      component['date'] = new Date(2026, 4, 12);
      component['timeValue'] = '02:30';
      component.inputEl.nativeElement.value = '12/05/2026 02:30';
      component['objMask'] = { valueToModel: '12/05/2026 02:30' } as any;
      component.currentPeriod = 'AM';
      component['valueBeforeChange'] = '';

      spyOn(component.onchange, 'emit');
      component['togglePeriod']();

      expect(component.currentPeriod).toBe('PM');
      expect(component.onchange.emit).toHaveBeenCalled();
    });

    it('should not emit change when input is incomplete', () => {
      component['objMask'] = { valueToModel: '1234' } as any;
      component.inputEl.nativeElement.value = '12/3';
      component.currentPeriod = 'AM';

      spyOn(component.onchange, 'emit');
      component['togglePeriod']();

      expect(component.onchange.emit).not.toHaveBeenCalled();
    });
  });

  describe('clear - triggeredByKeyboard:', () => {
    it('should focus immediately when not triggered by keyboard', () => {
      spyOn(component, 'focus');
      component.clear(false);

      expect(component.focus).toHaveBeenCalled();
    });

    it('should focus after timeout when triggered by keyboard', fakeAsync(() => {
      spyOn(component, 'focus');
      component.clear(true);

      expect(component.focus).not.toHaveBeenCalled();
      tick(200);
      expect(component.focus).toHaveBeenCalled();
    }));

    it('should reset currentPeriod to AM', () => {
      component.currentPeriod = 'PM';
      component.clear();

      expect(component.currentPeriod).toBe('AM');
    });
  });

  describe('writeValue - valueBeforeChange sync:', () => {
    it('should sync valueBeforeChange with model value to prevent spurious p-change on blur', () => {
      component['valueBeforeChange'] = '';
      component.writeValue('2026-06-20T08:30:00-03:00');

      expect(component['valueBeforeChange']).toBe(component.getModelValue());
    });

    it('should set valueBeforeChange to empty string when writeValue receives falsy value', () => {
      component['valueBeforeChange'] = '2026-06-20T08:30:00-03:00';
      component.writeValue(null);

      expect(component['valueBeforeChange']).toBe('');
    });

    it('should not emit p-change on blur when value was not modified after writeValue', () => {
      component.writeValue('2026-06-20T08:30:00-03:00');

      const displayedValue = component.inputEl.nativeElement.value;

      spyOn(component.onchange, 'emit');
      component['objMask'] = {
        blur: jasmine.createSpy('blur'),
        valueToModel: displayedValue
      } as any;
      component.inputEl.nativeElement.value = displayedValue;

      component.eventOnBlur({ target: component.inputEl.nativeElement });

      expect(component.onchange.emit).not.toHaveBeenCalled();
    });
  });

  describe('syncCalendarAndTimer - reset behavior:', () => {
    it('should reset calendar when date is undefined', () => {
      const writeValueSpy = jasmine.createSpy('writeValue');
      component['calendarComponent'] = { writeValue: writeValueSpy, timerComponent: null } as any;
      component['date'] = undefined;

      component['syncCalendarAndTimer']();

      expect(writeValueSpy).toHaveBeenCalledWith(null);
    });

    it('should reset both calendar and timer when date is undefined and timer exists', () => {
      const calendarWriteValue = jasmine.createSpy('calendarWriteValue');
      const timerWriteValue = jasmine.createSpy('timerWriteValue');
      component['calendarComponent'] = {
        writeValue: calendarWriteValue,
        timerComponent: { writeValue: timerWriteValue }
      } as any;
      component['date'] = undefined;

      component['syncCalendarAndTimer']();

      expect(calendarWriteValue).toHaveBeenCalledWith(null);
      expect(timerWriteValue).toHaveBeenCalledWith(null);
    });

    it('should sync calendar with date and timer with time when both exist', () => {
      const calendarWriteValue = jasmine.createSpy('calendarWriteValue');
      const timerWriteValue = jasmine.createSpy('timerWriteValue');
      const date = new Date(2026, 4, 12);
      component['calendarComponent'] = {
        writeValue: calendarWriteValue,
        timerComponent: { writeValue: timerWriteValue }
      } as any;
      component['date'] = date;
      component['timeValue'] = '14:30';

      component['syncCalendarAndTimer']();

      expect(calendarWriteValue).toHaveBeenCalledWith(date);
      expect(timerWriteValue).toHaveBeenCalledWith('14:30');
    });

    it('should reset timer when date exists but timeValue is empty', () => {
      const calendarWriteValue = jasmine.createSpy('calendarWriteValue');
      const timerWriteValue = jasmine.createSpy('timerWriteValue');
      component['calendarComponent'] = {
        writeValue: calendarWriteValue,
        timerComponent: { writeValue: timerWriteValue }
      } as any;
      component['date'] = new Date(2026, 4, 12);
      component['timeValue'] = '';

      component['syncCalendarAndTimer']();

      expect(calendarWriteValue).toHaveBeenCalledWith(component['date']);
      expect(timerWriteValue).toHaveBeenCalledWith(null);
    });

    it('should return early when calendarComponent is undefined', () => {
      component['calendarComponent'] = undefined;
      expect(() => component['syncCalendarAndTimer']()).not.toThrow();
    });
  });

  describe('togglePicker - keep navigated month/year:', () => {
    const reopen = () => {
      component.togglePicker();
      component.togglePicker();
      spyOn<any>(component, 'syncCalendarAndTimer').and.callThrough();
      component.togglePicker();
    };

    it('should not sync calendar when reopening with the same value', () => {
      component['date'] = undefined;
      component['timeValue'] = '';

      reopen();

      expect(component['syncCalendarAndTimer']).not.toHaveBeenCalled();
    });

    it('should sync calendar when value changed since last sync', () => {
      component.togglePicker();
      component.togglePicker();
      component['date'] = new Date(2026, 4, 12);
      component['timeValue'] = '14:30';
      spyOn<any>(component, 'syncCalendarAndTimer').and.callThrough();

      component.togglePicker();

      expect(component['syncCalendarAndTimer']).toHaveBeenCalled();
    });

    it('should sync calendar when calendar instance changed since last sync', () => {
      component.togglePicker();
      component.togglePicker();
      component['lastSyncedCalendar'] = {} as any;
      spyOn<any>(component, 'syncCalendarAndTimer').and.callThrough();

      component.togglePicker();

      expect(component['syncCalendarAndTimer']).toHaveBeenCalled();
    });
  });

  describe('refreshValue - currentPeriod sync:', () => {
    beforeEach(() => {
      fixture.componentRef.setInput('p-format-time', '12');
      fixture.detectChanges();
    });

    it('should set currentPeriod to PM when hours >= 12', () => {
      component['timeValue'] = '14:30';
      component.currentPeriod = 'AM';

      component.refreshValue(new Date(2026, 4, 12));

      expect(component.currentPeriod).toBe('PM');
    });

    it('should set currentPeriod to AM when hours < 12', () => {
      component['timeValue'] = '09:30';
      component.currentPeriod = 'PM';

      component.refreshValue(new Date(2026, 4, 12));

      expect(component.currentPeriod).toBe('AM');
    });

    it('should not change currentPeriod when timeValue is empty', () => {
      component['timeValue'] = '';
      component.currentPeriod = 'PM';

      component.refreshValue(new Date(2026, 4, 12));

      expect(component.currentPeriod).toBe('PM');
    });
  });

  describe('parseInputAndSync - currentPeriod sync:', () => {
    beforeEach(() => {
      fixture.componentRef.setInput('p-format-time', '12');
      fixture.detectChanges();
    });

    it('should set currentPeriod to PM when parsed time is >= 12:00', () => {
      component.currentPeriod = 'AM';
      component.inputEl.nativeElement.value = '12/05/2026 02:30 PM';

      component['parseInputAndSync']('12/05/2026 02:30 PM');

      expect(component.currentPeriod).toBe('PM');
    });

    it('should set currentPeriod to AM when parsed time is < 12:00', () => {
      component.currentPeriod = 'PM';
      component.inputEl.nativeElement.value = '12/05/2026 10:30 AM';

      component['parseInputAndSync']('12/05/2026 10:30 AM');

      expect(component.currentPeriod).toBe('AM');
    });
  });

  describe('isInputFocused:', () => {
    it('should initialize as false', () => {
      expect(component.isInputFocused).toBe(false);
    });

    it('should apply po-datetimepicker-field-focused class when isInputFocused is true', () => {
      component.isInputFocused = true;
      fixture.detectChanges();

      const fieldElement = nativeElement.querySelector('.po-datetimepicker-field');
      expect(fieldElement.classList.contains('po-datetimepicker-field-focused')).toBe(true);
    });

    it('should not apply po-datetimepicker-field-focused class when isInputFocused is false', () => {
      component.isInputFocused = false;
      fixture.detectChanges();

      const fieldElement = nativeElement.querySelector('.po-datetimepicker-field');
      expect(fieldElement.classList.contains('po-datetimepicker-field-focused')).toBe(false);
    });
  });

  describe('onInputFocus:', () => {
    it('should set isInputFocused to true', () => {
      component.isInputFocused = false;

      component.onInputFocus();

      expect(component.isInputFocused).toBe(true);
    });
  });

  describe('onPeriodBlur:', () => {
    it('should set isInputFocused to false', () => {
      component.isInputFocused = true;

      component.onPeriodBlur();

      expect(component.isInputFocused).toBe(false);
    });
  });

  describe('eventOnBlur - isInputFocused:', () => {
    it('should set isInputFocused to false on blur', () => {
      component.isInputFocused = true;
      component['objMask'] = { blur: jasmine.createSpy('blur'), valueToModel: '' } as any;
      component.inputEl.nativeElement.value = '';

      const event = { target: component.inputEl.nativeElement };
      component.eventOnBlur(event);

      expect(component.isInputFocused).toBe(false);
    });
  });

  describe('focus integration with isInputFocused:', () => {
    it('should set isInputFocused to true when onInputFocus is called via template binding', () => {
      component.isInputFocused = false;
      fixture.detectChanges();

      component.onInputFocus();
      fixture.detectChanges();

      const fieldElement = nativeElement.querySelector('.po-datetimepicker-field');
      expect(component.isInputFocused).toBe(true);
      expect(fieldElement.classList.contains('po-datetimepicker-field-focused')).toBe(true);
    });

    it('should set isInputFocused to false when eventOnBlur is triggered', () => {
      component.isInputFocused = true;
      component['objMask'] = { blur: jasmine.createSpy('blur'), valueToModel: '' } as any;
      component.inputEl.nativeElement.value = '';
      fixture.detectChanges();

      component.eventOnBlur({ target: component.inputEl.nativeElement });
      fixture.detectChanges();

      const fieldElement = nativeElement.querySelector('.po-datetimepicker-field');
      expect(component.isInputFocused).toBe(false);
      expect(fieldElement.classList.contains('po-datetimepicker-field-focused')).toBe(false);
    });
  });

  describe('invalid initial value followed by a valid value:', () => {
    it('should keep the valid value when it is sent in a timer created before the field was rendered', fakeAsync(() => {
      const onChangeModel = jasmine.createSpy('onChangeModel');

      setTimeout(() => component.writeValue('2999-12-31T10:00:00-03:00'));
      component.writeValue('12/31/2999 10:00');
      component.registerOnChange(onChangeModel);
      tick(50);

      expect(onChangeModel.calls.mostRecent().args[0]).toBe(component.getModelValue());
      expect(onChangeModel.calls.mostRecent().args[0]).not.toContain('NaN');
    }));
  });
});

@Component({
  template: `<po-datetimepicker [formControl]="control" p-label="Data e hora" p-locale="pt"></po-datetimepicker>`,
  standalone: false
})
class PoDatetimepickerReactiveTestComponent {
  @ViewChild(PoDatetimepickerComponent, { static: true }) datetimepicker: PoDatetimepickerComponent;
  control = new FormControl<any>('12/31/2999 10:00');
}

describe('PoDatetimepickerComponent with Angular Forms:', () => {
  let fixture: ComponentFixture<PoDatetimepickerReactiveTestComponent>;
  let host: PoDatetimepickerReactiveTestComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormsModule, ReactiveFormsModule, PoDatetimepickerModule],
      declarations: [PoDatetimepickerReactiveTestComponent]
    }).compileComponents();
  });

  describe('[formControl]:', () => {
    beforeEach(() => {
      fixture = TestBed.createComponent(PoDatetimepickerReactiveTestComponent);
      host = fixture.componentInstance;
    });

    it('should keep the valid value when it is set right after an invalid initial value', fakeAsync(() => {
      fixture.detectChanges();
      host.control.setValue('2999-12-31T10:00:00-03:00');
      fixture.detectChanges();
      tick(50);

      expect(host.control.value).toBe(host.datetimepicker.getModelValue());
      expect(host.control.value).toContain('2999-12-31');
      expect(host.control.value).not.toContain('NaN');
    }));

    it('should propagate the value sent by the component to the control', fakeAsync(() => {
      fixture.detectChanges();
      tick(50);
      host.datetimepicker.callOnChange('2999-12-31T10:00:00-03:00');

      expect(host.control.value).toBe('2999-12-31T10:00:00-03:00');
    }));
  });
});
