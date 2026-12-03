import { ComponentFixture, TestBed } from '@angular/core/testing';

import { configureTestSuite } from './../../../../util-test/util-expect.spec';

import { PoFieldContainerBottomComponent } from './po-field-container-bottom.component';
import { SimpleChange, SimpleChanges } from '@angular/core';

describe('PoFieldContainerBottomComponent', () => {
  let component: PoFieldContainerBottomComponent;
  let fixture: ComponentFixture<PoFieldContainerBottomComponent>;

  configureTestSuite(() => {
    TestBed.configureTestingModule({
      declarations: [PoFieldContainerBottomComponent]
    });
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PoFieldContainerBottomComponent);
    component = fixture.componentInstance;
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });

  it('should not show error pattern if no error pattern', () => {
    expect(fixture.debugElement.nativeElement.querySelector('.po-field-container-bottom-text-error')).toBeNull();
    expect(fixture.debugElement.nativeElement.querySelector('.po-field-container-icon-error')).toBeNull();
  });

  describe('p-help:', () => {
    it('should accept undefined `help` and clear lines', () => {
      component.help = undefined;
      expect(component.help).toBeUndefined();
      expect(component.helpLines).toEqual([]);
    });

    const helpEl = () => fixture.nativeElement.querySelector('.po-field-container-bottom-help-text span');

    it('should keep `help` getter value and split lines', () => {
      component.help = 'a\nb';
      expect(component.help).toBe('a\nb');
      expect(component.helpLines).toEqual(['a', 'b']);
    });

    it('should render text without breaks as before', () => {
      component.help = 'Texto simples';
      fixture.detectChanges();
      expect(helpEl().querySelectorAll('br').length).toBe(0);
      expect(helpEl().textContent.trim()).toBe('Texto simples');
    });

    it('should render \\n and <br> variants as line breaks without showing tags', () => {
      component.help = 'L1\nL2<br>L3<br/>L4<br />L5<BR>L6';
      fixture.detectChanges();
      expect(helpEl().querySelectorAll('br').length).toBe(5);
      expect(helpEl().textContent).not.toContain('<');
      expect(helpEl().textContent.replace(/\s+/g, '')).toBe('L1L2L3L4L5L6');
    });

    it('should render a blank line for consecutive breaks', () => {
      component.help = 'A<br><br>B';
      fixture.detectChanges();
      expect(helpEl().querySelectorAll('br').length).toBe(2);
    });

    it('should not render a pending br when text ends with a break', () => {
      component.help = 'L1\nL2<br>';
      fixture.detectChanges();
      expect(helpEl().querySelectorAll('br').length).toBe(1);
    });

    it('should keep the blank line between excerpts and drop only the trailing one', () => {
      component.help = 'A<br><br>B\n';
      fixture.detectChanges();
      expect(helpEl().querySelectorAll('br').length).toBe(2);
    });

    it('should show other tags as text and not create elements', () => {
      const html =
        '<script>alert(1)</script><img src=x onerror=alert(1)><br onclick=alert(1)><a href="javascript:alert(1)">l</a>';
      component.help = html;
      fixture.detectChanges();
      expect(helpEl().children.length).toBe(0);
      expect(helpEl().textContent).toContain(html);
    });

    it('should convert non-string `help` to text and keep the getter value', () => {
      component.help = 5 as any;
      fixture.detectChanges();
      expect(component.help).toBe(5 as any);
      expect(component.helpLines).toEqual(['5']);
      expect(helpEl().textContent.trim()).toBe('5');
      expect(helpEl().querySelectorAll('br').length).toBe(0);
    });

    it('should keep no help lines for null `help`', () => {
      component.help = null;
      expect(component.helpLines).toEqual([]);
    });

    it('should not render help when empty', () => {
      component.help = '';
      fixture.detectChanges();
      expect(helpEl()).toBeNull();
    });
  });

  describe('Methods:', () => {
    let changes: SimpleChanges;

    beforeEach(() => {
      changes = {
        showHelperComponent: new SimpleChange(false, true, false)
      };

      (component as any).helperEl = {
        openHelperPopover: jasmine.createSpy('openHelperPopover'),
        closeHelperPopover: jasmine.createSpy('closeHelperPopover')
      } as any;

      spyOn(component as any, 'poHelperComponent').and.returnValue({});
      spyOn(component as any, 'showHelperComponent').and.returnValue(false);
    });

    describe('ngOnChanges', () => {
      it('should call `eventOnClick` when `showHelperComponent()` is true and `eventOnClick` is a function', () => {
        const eventOnClickSpy = jasmine.createSpy('eventOnClick');
        (component as any).poHelperComponent.and.returnValue({ eventOnClick: eventOnClickSpy });
        (component as any).showHelperComponent.and.returnValue(true);
        component.ngOnChanges(changes);

        expect(eventOnClickSpy).toHaveBeenCalled();
        expect((component as any).helperEl.openHelperPopover).not.toHaveBeenCalled();
        expect((component as any).helperEl.closeHelperPopover).not.toHaveBeenCalled();
      });

      it('should open the popover when `showHelperComponent()` is true and `eventOnClick` is not a function', () => {
        (component as any).poHelperComponent.and.returnValue({ eventOnClick: undefined });
        (component as any).showHelperComponent.and.returnValue(true);
        component.ngOnChanges(changes);

        expect((component as any).helperEl.openHelperPopover).toHaveBeenCalled();
        expect((component as any).helperEl.closeHelperPopover).not.toHaveBeenCalled();
      });

      it('should open the popover when `showHelperComponent()` is true and `poHelperComponent()` returns null/undefined', () => {
        (component as any).poHelperComponent.and.returnValue(undefined);
        (component as any).showHelperComponent.and.returnValue(true);
        component.ngOnChanges(changes);

        expect((component as any).helperEl.openHelperPopover).toHaveBeenCalled();
        expect((component as any).helperEl.closeHelperPopover).not.toHaveBeenCalled();
      });

      it('should close the popover when `showHelperComponent()` is false', () => {
        (component as any).showHelperComponent.and.returnValue(false);
        component.ngOnChanges(changes);

        expect((component as any).helperEl.closeHelperPopover).toHaveBeenCalled();
        expect((component as any).helperEl.openHelperPopover).not.toHaveBeenCalled();
      });

      it('should do nothing when `changes` does not contain `showHelperComponent`', () => {
        const otherChanges: SimpleChanges = {
          someOtherInput: new SimpleChange(undefined, 'x', false)
        };
        component.ngOnChanges(otherChanges);

        expect((component as any).helperEl.openHelperPopover).not.toHaveBeenCalled();
        expect((component as any).helperEl.closeHelperPopover).not.toHaveBeenCalled();
      });

      it('should not open/close the popover when `eventOnClick` is a function (since it returns after calling the function)', () => {
        const eventOnClickSpy = jasmine.createSpy('eventOnClick');
        (component as any).poHelperComponent.and.returnValue({ eventOnClick: eventOnClickSpy });
        (component as any).showHelperComponent.and.returnValue(true);
        component.ngOnChanges(changes);

        expect(eventOnClickSpy).toHaveBeenCalled();
        expect((component as any).helperEl.openHelperPopover).not.toHaveBeenCalled();
        expect((component as any).helperEl.closeHelperPopover).not.toHaveBeenCalled();
      });
    });
  });
});
