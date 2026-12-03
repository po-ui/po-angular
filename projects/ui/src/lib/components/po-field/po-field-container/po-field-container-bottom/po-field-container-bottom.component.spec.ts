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

  describe('help line breaks:', () => {
    const getHelp = () => fixture.nativeElement.querySelector('.po-field-container-bottom-help-text span');

    it('should render lines separated by br for \\n and br tags', () => {
      component.help = 'linha 1\nlinha 2<br>linha 3<BR/>linha 4<br />linha 5';
      fixture.detectChanges();

      expect(getHelp().querySelectorAll('br').length).toBe(4);
      expect(getHelp().textContent.replace(/\s+/g, ' ').trim()).toBe('linha 1 linha 2 linha 3 linha 4 linha 5');
    });

    ['<BR/>', '<br />', '<Br>', '<br/>', '<BR />'].forEach(tag => {
      it(`should render a br element and not show the tag as text for ${tag}`, () => {
        component.help = `linha 1${tag}linha 2`;
        fixture.detectChanges();

        const help = getHelp();
        expect(help.querySelectorAll('br').length).toBe(1);
        expect(help.textContent).not.toContain('<');
        expect(help.textContent.replace(/\s+/g, ' ').trim()).toBe('linha 1 linha 2');
      });
    });

    it('should render an empty line for consecutive breaks', () => {
      component.help = 'a<br><br>b';
      fixture.detectChanges();

      expect(getHelp().querySelectorAll('br').length).toBe(2);
    });

    it('should render other tags as text and not create elements', () => {
      const malicious = '<script>alert(1)</script><img src=x onerror=alert(1)><br onclick=alert(1)>';
      component.help = malicious;
      fixture.detectChanges();

      expect(getHelp().querySelectorAll('script, img, br, a').length).toBe(0);
      expect(getHelp().textContent.trim()).toBe(malicious);
    });

    it('should render without br when there are no breaks', () => {
      component.help = 'texto simples';
      fixture.detectChanges();

      expect(getHelp().querySelectorAll('br').length).toBe(0);
      expect(getHelp().textContent.trim()).toBe('texto simples');
    });

    it('should ignore breaks at the edges and keep inner double breaks', () => {
      component.help = '<br>a<br><br>b\n';
      expect(component['helpLines']).toEqual(['a', '', 'b']);
    });

    it('should keep malformed br as text', () => {
      component.help = 'a<br/ onclick>b';
      expect(component['helpLines']).toEqual(['a<br/ onclick>b']);
    });

    it('should return the value set in help and reset lines when empty', () => {
      component.help = 'a<br>b';
      expect(component.help).toBe('a<br>b');
      expect(component['helpLines']).toEqual(['a', 'b']);

      component.help = undefined;
      expect(component['helpLines']).toEqual([]);
    });
  });
});
