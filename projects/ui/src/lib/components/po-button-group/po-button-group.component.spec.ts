import { ComponentFixture, fakeAsync, TestBed, tick, waitForAsync } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

import { configureTestSuite } from './../../util-test/util-expect.spec';

import { PoButtonGroupBaseComponent } from './po-button-group-base.component';
import { PoButtonGroupComponent } from './po-button-group.component';
import { PoButtonGroupItem } from './po-button-group-item.interface';
import { PoButtonGroupModule } from './po-button-group.module';
import { PoTooltipDirective } from '../../directives/po-tooltip/po-tooltip.directive';

describe('PoButtonGroupComponent:', () => {
  let component: PoButtonGroupComponent;
  let fixture: ComponentFixture<PoButtonGroupComponent>;
  let nativeElement: any;
  let containerButtons: any;

  const fakeButtons: Array<PoButtonGroupItem> = [
    {
      label: 'enabled',
      action: () => {},
      selected: true,
      tooltip: 'teste 1'
    },
    {
      label: 'disabled',
      disabled: true,
      action: () => {},
      selected: false,
      tooltip: 'teste 2'
    },
    {
      label: 'other',
      action: () => {}
    }
  ];

  configureTestSuite(() => {
    TestBed.configureTestingModule({
      imports: [PoButtonGroupModule]
    });
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PoButtonGroupComponent);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('p-buttons', fakeButtons);

    fixture.detectChanges();

    nativeElement = fixture.debugElement.nativeElement;

    containerButtons = nativeElement.querySelector('.po-button-group-container');
  });

  it('should be created', () => {
    expect(component instanceof PoButtonGroupBaseComponent).toBeTruthy();
    expect(component instanceof PoButtonGroupComponent).toBeTruthy();
  });

  it('should create a container for po-button-group', () => {
    expect(containerButtons).toBeTruthy();
  });

  it('should create buttons in container', () => {
    const buttons = containerButtons.querySelectorAll('.po-button-group .po-button');

    const buttonEnabled = buttons[0];
    const buttonDisabled = buttons[1];

    expect(buttons.length).toBe(3);

    expect(buttonEnabled.disabled).toBeFalsy();
    expect(buttonEnabled.innerHTML).toContain('enabled');

    expect(buttonDisabled.disabled).toBeTruthy();
    expect(buttonDisabled.innerHTML).toContain('disabled');
  });

  it('should call actions of enabled buttons, disabled ones should not be called', () => {
    const buttons = containerButtons.querySelectorAll('.po-button-group .po-button');

    const buttonEnabled = buttons[0];
    const buttonDisabled = buttons[1];

    spyOn(fakeButtons[0], 'action');
    spyOn(fakeButtons[1], 'action');

    buttonEnabled.click();
    buttonDisabled.click();

    expect(fakeButtons[0].action).toHaveBeenCalled();
    expect(fakeButtons[1].action).not.toHaveBeenCalled();
  });

  describe('Template:', () => {
    const mouseEnter = (button: any) => {
      const event = document.createEvent('MouseEvents');
      event.initEvent('mouseenter', false, true);

      button.dispatchEvent(event);
    };

    it('should apply po-button-group-button-selected class when button is selected', () => {
      const buttons = containerButtons.querySelectorAll('.po-button-group.po-button-group-button-selected');

      expect(buttons[0]).toBeTruthy();
    });

    it('should´nt apply po-button-group-button-selected class when button is not selected', () => {
      const buttons = containerButtons.querySelectorAll('.po-button-group.po-button-group-button-selected');

      expect(buttons[1]).toBeFalsy();
    });

    it('should contain tooltip directive', () => {
      const tooltips = fixture.debugElement.queryAll(By.directive(PoTooltipDirective));

      expect(tooltips.length).toBe(fakeButtons.length);
      expect(tooltips[0].injector.get(PoTooltipDirective).tooltip).toBe('teste 1');
    });

    it(`should contain 'tooltip' in body if button is 'enabled' and contains 'tooltip' property.`, fakeAsync(() => {
      const button = fixture.debugElement.query(By.css('.po-button-group'));

      button.triggerEventHandler('mouseenter', null);

      fixture.detectChanges();

      tick(100);

      const poTooltip = document.body.querySelector('.po-tooltip');

      expect(poTooltip).toBeTruthy();
    }));

    it(`shouldn't contain 'tooltip' in body if button is 'disabled' and contains 'tooltip' property.`, waitForAsync(() => {
      document.body.querySelectorAll('.po-tooltip').forEach(el => el.remove());

      const buttons = containerButtons.querySelectorAll('.po-button-group');
      const buttonDisabled = buttons[1];

      mouseEnter(buttonDisabled);

      fixture.detectChanges();
      fixture.whenStable().then(() => {
        const poTooltip = document.body.querySelector('.po-tooltip');

        expect(poTooltip).toBeNull();
      });
    }));

    describe('tooltipPosition:', () => {
      const getPositions = () =>
        fixture.debugElement
          .queryAll(By.directive(PoTooltipDirective))
          .map(el => el.injector.get(PoTooltipDirective).tooltipPosition);

      it('should use `bottom` when `tooltipPosition` is not defined', () => {
        expect(getPositions()).toEqual(['bottom', 'bottom', 'bottom']);
      });

      it('should apply `tooltipPosition` individually on each button', () => {
        fixture.componentRef.setInput('p-buttons', [
          { label: 'a', action: () => {}, tooltip: 't1', tooltipPosition: 'top' },
          { label: 'b', action: () => {}, tooltip: 't2', tooltipPosition: 'right-top' },
          { label: 'c', action: () => {}, tooltip: 't3' }
        ]);
        fixture.detectChanges();

        expect(getPositions()).toEqual(['top', 'right-top', 'bottom']);
      });

      it('should use `bottom` when `tooltipPosition` is invalid', () => {
        fixture.componentRef.setInput('p-buttons', [
          { label: 'a', action: () => {}, tooltip: 't1', tooltipPosition: 'invalid' }
        ]);
        fixture.detectChanges();

        expect(getPositions()).toEqual(['bottom']);
      });

      it('should accept all valid positions', () => {
        const valid = [
          'top',
          'top-left',
          'top-right',
          'right',
          'right-top',
          'right-bottom',
          'bottom',
          'bottom-left',
          'bottom-right',
          'left',
          'left-top',
          'left-bottom'
        ];
        fixture.componentRef.setInput(
          'p-buttons',
          valid.map(position => ({ label: position, action: () => {}, tooltip: 't', tooltipPosition: position }))
        );
        fixture.detectChanges();

        expect(getPositions()).toEqual(valid);
      });
    });
  });
});
