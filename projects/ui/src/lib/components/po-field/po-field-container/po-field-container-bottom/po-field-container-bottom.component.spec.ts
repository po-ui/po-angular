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

  describe('help:', () => {
    const helpEl = () => fixture.debugElement.nativeElement.querySelector('.po-field-container-bottom-help-text span');

    it('should not render blank lines at the edges of `help`', () => {
      fixture.componentRef.setInput('p-help', '\nTexto\n');
      fixture.detectChanges();
      expect(helpEl().querySelectorAll('br').length).toBe(0);
    });
    it('should keep inner and double breaks of `help` while trimming the edges', () => {
      fixture.componentRef.setInput('p-help', '<br>A<br><br>B\n ');
      fixture.detectChanges();
      expect(helpEl().querySelectorAll('br').length).toBe(2);
    });
    it('should return the same value set in `help`', () => {
      fixture.componentRef.setInput('p-help', 'Texto');
      expect(component.help()).toBe('Texto');
    });

    it('should render lines separated by `<br>` elements for `\\n` and `<br>` variants', () => {
      fixture.componentRef.setInput('p-help', 'A\nB<br>C<br/>D<br />E<BR>F');
      fixture.detectChanges();
      expect(helpEl().querySelectorAll('br').length).toBe(5);
      expect(helpEl().textContent.replace(/\s+/g, '')).toBe('ABCDEF');
    });

    it('should keep lines separated by whitespace in `textContent`', () => {
      fixture.componentRef.setInput('p-help', 'A\nB<br>C');
      fixture.detectChanges();
      expect(helpEl().textContent).toMatch(/A\s+B\s+C/);
      expect(helpEl().textContent).not.toMatch(/AB|BC/);
    });

    it('should render a blank line for consecutive breaks', () => {
      fixture.componentRef.setInput('p-help', 'A<br><br>B');
      fixture.detectChanges();
      expect(helpEl().querySelectorAll('br').length).toBe(2);
    });

    it('should render other tags as text and not create elements', () => {
      const text =
        '<script>alert(1)</script><img src=x onerror=alert(1)><br onclick=alert(1)><a href="javascript:alert(1)">';
      fixture.componentRef.setInput('p-help', text);
      fixture.detectChanges();
      expect(helpEl().querySelectorAll('script, img, a, br').length).toBe(0);
      expect(helpEl().textContent.trim()).toBe(text);
    });

    it('should render text without breaks in a single line', () => {
      fixture.componentRef.setInput('p-help', 'Texto simples');
      fixture.detectChanges();
      expect(helpEl().querySelectorAll('br').length).toBe(0);
      expect(helpEl().textContent.trim()).toBe('Texto simples');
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
