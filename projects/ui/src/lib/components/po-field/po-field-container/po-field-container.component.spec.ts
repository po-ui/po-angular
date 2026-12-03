import { ComponentFixture, TestBed } from '@angular/core/testing';

import { configureTestSuite } from './../../../util-test/util-expect.spec';

import { PoFieldContainerComponent } from './po-field-container.component';
import { poFieldContainerLiterals } from './po-field-container-literals';

import { PoLabelModule } from '../../po-label/po-label.module';

describe('PoFieldContainerComponent:', () => {
  let component: PoFieldContainerComponent;
  let fixture: ComponentFixture<PoFieldContainerComponent>;

  configureTestSuite(() => {
    TestBed.configureTestingModule({
      imports: [PoLabelModule],
      declarations: [PoFieldContainerComponent]
    });
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PoFieldContainerComponent);
    component = fixture.componentInstance;
    component.literals = poFieldContainerLiterals['en'];
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });

  describe('Properties: ', () => {
    it('p-optional: should update property with `true`', () => {
      component.optional = true;
      expect(component.optional).toBeTrue();
    });

    it('p-optional: should update property with `false`', () => {
      component.optional = false;
      expect(component.optional).toBeFalse();
    });

    it('p-optional: should coerce empty string to true via Angular transform', () => {
      fixture.componentRef.setInput('p-optional', '');
      fixture.detectChanges();
      expect(component.optional).toBeTrue();
    });

    it('p-required: should update property with `true`', () => {
      component.required = true;
      expect(component.required).toBeTrue();
    });

    it('p-required: should update property with `false`', () => {
      component.required = false;
      expect(component.required).toBeFalse();
    });

    it('p-show-required: should update property with `true`', () => {
      component.showRequired = true;
      expect(component.showRequired).toBeTrue();
    });

    it('p-show-required: should update property with `false`', () => {
      component.showRequired = false;
      expect(component.showRequired).toBeFalse();
    });

    it('p-compact-label: should update property with `true` when input is true', () => {
      fixture.componentRef.setInput('p-compact-label', true);
      fixture.detectChanges();

      expect(component.compactLabel()).toBe(true);
    });

    it('p-compact-label: should have default value as false', () => {
      expect(component.compactLabel()).toBe(false);
    });
  });

  describe('Templates:', () => {
    const fieldHelp = 'div.po-field-help';

    it('should have label', () => {
      component.label = 'Label de teste';
      fixture.detectChanges();

      expect(fixture.debugElement.nativeElement.innerHTML).toContain('Label de teste');
    });

    it('should have help', () => {
      component.help = 'Help de teste';
      fixture.detectChanges();

      expect(fixture.debugElement.nativeElement.innerHTML).toContain('Help de teste');
    });

    it('should render line breaks in help from \\n and <br> without showing tags', () => {
      component.help = 'L1\nL2<br>L3<BR />L4';
      fixture.detectChanges();

      const el = fixture.debugElement.nativeElement.querySelector(fieldHelp);
      expect(el.querySelectorAll('br').length).toBe(3);
      expect(el.textContent).toContain('L1');
      expect(el.textContent).toContain('L4');
      expect(el.innerHTML).not.toContain('&lt;br');
    });

    it('should render a blank line for consecutive breaks and no trailing br in help', () => {
      component.help = 'A<br><br>B\n';
      fixture.detectChanges();

      expect(fixture.debugElement.nativeElement.querySelector(fieldHelp).querySelectorAll('br').length).toBe(2);
    });

    it('should not render br in help without breaks', () => {
      component.help = 'Sem quebras';
      fixture.detectChanges();

      const el = fixture.debugElement.nativeElement.querySelector(fieldHelp);
      expect(el.querySelectorAll('br').length).toBe(0);
      expect(el.textContent.trim()).toBe('Sem quebras');
    });

    it('should convert non-string `help` to text and keep the getter value', () => {
      component.help = 5 as any;
      fixture.detectChanges();

      const el = fixture.debugElement.nativeElement.querySelector(fieldHelp);
      expect(component.help).toBe(5 as any);
      expect(component.helpLines).toEqual(['5']);
      expect(el.textContent.trim()).toBe('5');
      expect(el.querySelectorAll('br').length).toBe(0);
    });

    it('should keep no help lines for null `help`', () => {
      component.help = null;
      expect(component.helpLines).toEqual([]);
    });

    it('should keep other tags in help as text', () => {
      component.help = '<img src=x onerror=alert(1)><br onclick=alert(1)><b>x</b>';
      fixture.detectChanges();

      const el = fixture.debugElement.nativeElement.querySelector(fieldHelp);
      expect(el.querySelector('img')).toBeNull();
      expect(el.querySelector('b')).toBeNull();
      expect(el.textContent).toContain('<img src=x onerror=alert(1)>');
    });

    it('shouldn`t show `po-field-help` element if `help` is false.', () => {
      component.help = undefined;
      fixture.detectChanges();

      expect(fixture.debugElement.nativeElement.querySelector(fieldHelp)).toBeNull();
    });

    it('should show `po-field-help` element if `help` is true.', () => {
      component.help = 'Text to help';
      fixture.detectChanges();

      expect(fixture.debugElement.nativeElement.querySelector(fieldHelp)).toBeTruthy();
    });

    it('should show optional property when have optional and have help property', () => {
      component.optional = true;
      component.help = 'help';

      fixture.detectChanges();

      expect(fixture.debugElement.nativeElement.querySelector('.po-label-requirement')).not.toBeNull();
    });

    it('should show optional property when have optional and have label property', () => {
      component.optional = true;
      component.label = 'label';

      fixture.detectChanges();

      expect(fixture.debugElement.nativeElement.querySelector('.po-label-requirement')).not.toBeNull();
    });

    it('should show optional property when have optional and have label and help property', () => {
      component.optional = true;
      component.label = 'label';
      component.help = 'help';

      fixture.detectChanges();

      expect(fixture.debugElement.nativeElement.querySelector('.po-label-requirement')).not.toBeNull();
    });

    it('should not show optional property when optional is true and not have label and not have help property', () => {
      component.optional = true;
      component.label = undefined;
      component.help = undefined;

      fixture.detectChanges();

      expect(fixture.debugElement.nativeElement.querySelector('.po-label-requirement')).toBeNull();
    });

    it('should show optional and verify literal.optional', () => {
      component.optional = true;
      component.label = 'label';

      fixture.detectChanges();

      const requirement = fixture.debugElement.nativeElement.querySelector('.po-label-requirement');

      expect(requirement).toBeTruthy();
      expect(requirement.innerHTML).toBe(component.literals['optional']);
    });

    it('should show required property when required and showRequired property are "true"', () => {
      component.required = true;
      component.showRequired = true;
      component.label = 'label';

      fixture.detectChanges();

      expect(fixture.debugElement.nativeElement.querySelector('.po-label-requirement')).not.toBeNull();
    });

    it('should show required and verify literal.required', () => {
      component.required = true;
      component.showRequired = true;
      component.label = 'label';

      fixture.detectChanges();

      const requirement = fixture.debugElement.nativeElement.querySelector('.po-label-requirement');

      expect(requirement).toBeTruthy();
      expect(requirement.innerHTML).toBe(component.literals['required']);
    });

    it('should apply `po-field-container-compact-label` class when `compactLabel` is true', () => {
      fixture.componentRef.setInput('p-compact-label', true);
      component.label = 'Test Label';
      fixture.detectChanges();

      const titleElement = fixture.debugElement.nativeElement.querySelector('.po-field-container-title');
      expect(titleElement.classList.contains('po-field-container-compact-label')).toBe(true);
    });

    it('should not apply `po-field-container-compact-label` class when `compactLabel` is false', () => {
      fixture.componentRef.setInput('p-compact-label', false);
      component.label = 'Test Label';
      fixture.detectChanges();

      const titleElement = fixture.debugElement.nativeElement.querySelector('.po-field-container-title');
      expect(titleElement.classList.contains('po-field-container-compact-label')).toBe(false);
    });
  });

  describe('ngOnChanges (helper popover):', () => {
    it('should call `openHelperPopover` when `showHelperComponent` changes and `showHelperComponent()` returns true', () => {
      component['helperEl'] = {
        openHelperPopover: jasmine.createSpy('openHelperPopover'),
        closeHelperPopover: jasmine.createSpy('closeHelperPopover')
      } as any;

      spyOn(component as any, 'showHelperComponent').and.returnValue(true);

      const changes: any = {
        showHelperComponent: {
          previousValue: false,
          currentValue: true,
          firstChange: false,
          isFirstChange: () => false
        }
      };

      component.ngOnChanges(changes);

      expect(component['helperEl'].openHelperPopover).toHaveBeenCalled();
      expect(component['helperEl'].closeHelperPopover).not.toHaveBeenCalled();
    });

    it('should call `closeHelperPopover` when `showHelperComponent` changes and `showHelperComponent()` returns false', () => {
      component['helperEl'] = {
        openHelperPopover: jasmine.createSpy('openHelperPopover'),
        closeHelperPopover: jasmine.createSpy('closeHelperPopover')
      } as any;

      spyOn(component as any, 'showHelperComponent').and.returnValue(false);

      const changes: any = {
        showHelperComponent: {
          previousValue: true,
          currentValue: false,
          firstChange: false,
          isFirstChange: () => false
        }
      };

      component.ngOnChanges(changes);

      expect(component['helperEl'].closeHelperPopover).toHaveBeenCalled();
      expect(component['helperEl'].openHelperPopover).not.toHaveBeenCalled();
    });

    it('should call `poHelperComponent.eventOnClick` and not open/close popover when it is a function', () => {
      const openSpy = jasmine.createSpy('openHelperPopover');
      const closeSpy = jasmine.createSpy('closeHelperPopover');
      component['helperEl'] = { openHelperPopover: openSpy, closeHelperPopover: closeSpy } as any;

      const eventOnClickSpy = jasmine.createSpy('eventOnClick');

      spyOn(component as any, 'showHelperComponent').and.returnValue(true);
      spyOn(component as any, 'poHelperComponent').and.returnValue({ eventOnClick: eventOnClickSpy });

      const changes: any = {
        showHelperComponent: {
          previousValue: false,
          currentValue: true,
          firstChange: false,
          isFirstChange: () => false
        }
      };

      component.ngOnChanges(changes);

      expect(eventOnClickSpy).toHaveBeenCalled();
      expect(openSpy).not.toHaveBeenCalled();
      expect(closeSpy).not.toHaveBeenCalled();
    });

    it('should open popover when `eventOnClick` is not a function', () => {
      const openSpy = jasmine.createSpy('openHelperPopover');
      const closeSpy = jasmine.createSpy('closeHelperPopover');
      component['helperEl'] = { openHelperPopover: openSpy, closeHelperPopover: closeSpy } as any;

      spyOn(component as any, 'showHelperComponent').and.returnValue(true);
      spyOn(component as any, 'poHelperComponent').and.returnValue({ eventOnClick: undefined });

      const changes: any = {
        showHelperComponent: {
          previousValue: false,
          currentValue: true,
          firstChange: false,
          isFirstChange: () => false
        }
      };
      component.ngOnChanges(changes);
      expect(openSpy).toHaveBeenCalled();
      expect(closeSpy).not.toHaveBeenCalled();
    });
  });
});
