import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CUSTOM_ELEMENTS_SCHEMA, ChangeDetectorRef } from '@angular/core';

import { PoHelperComponent } from './po-helper.component';
import { PoHelperOptions } from './interfaces/po-helper.interface';
import { PoPopoverComponent } from '../po-popover';

describe('PoHelperComponent', () => {
  let component: PoHelperComponent;
  let fixture: ComponentFixture<PoHelperComponent>;

  beforeEach(async () => {
    (PoHelperComponent as any).instances = [];
    await TestBed.configureTestingModule({
      declarations: [PoHelperComponent],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
      providers: [ChangeDetectorRef]
    }).compileComponents();

    fixture = TestBed.createComponent(PoHelperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default id', () => {
    expect(component.id).toContain('po-helper-');
  });

  describe('emitClick', () => {
    it('should prevent default if disabled', () => {
      spyOn(component, 'disabled').and.returnValue(true);
      const event = new MouseEvent('click', { bubbles: true, cancelable: true });
      spyOn(event, 'preventDefault');
      component.emitClick(event);
      expect(event.preventDefault).toHaveBeenCalled();
    });

    it('should call eventOnClick if defined', () => {
      spyOn(component, 'disabled').and.returnValue(false);
      const event = new MouseEvent('click', { bubbles: true, cancelable: true });
      spyOn(event, 'preventDefault');
      const eventOnClick = jasmine.createSpy();
      const options: PoHelperOptions = {
        title: 'Ajuda',
        content: 'Conteúdo',
        type: 'info',
        eventOnClick: eventOnClick,
        footerAction: { label: 'Ação', action: () => {} }
      };
      fixture.componentRef.setInput('p-helper', options);
      component.emitClick(event);
      expect(eventOnClick).toHaveBeenCalled();
    });

    it('should not throw if helper is string', () => {
      spyOn(component, 'disabled').and.returnValue(false);
      const event = new MouseEvent('click', { bubbles: true, cancelable: true });
      spyOn(event, 'preventDefault');
      const text = 'Texto explicativo';
      fixture.componentRef.setInput('p-helper', text);
      expect(() => component.emitClick(event)).not.toThrow();
    });

    it('should return early when helper is falsy (undefined) and not call handleEmitEvent', () => {
      spyOn(component, 'disabled').and.returnValue(false);
      const event = new MouseEvent('click', { bubbles: true, cancelable: true });

      (component as any).helper = () => undefined;

      const handleSpy = spyOn<any>(component, 'handleEmitEvent');

      component.emitClick(event);

      expect(handleSpy).not.toHaveBeenCalled();
    });

    it('should return early when helper is a string and not call handleEmitEvent', () => {
      spyOn(component, 'disabled').and.returnValue(false);
      const event = new MouseEvent('click', { bubbles: true, cancelable: true });

      (component as any).helper = () => 'Texto explicativo';

      const handleSpy = spyOn<any>(component, 'handleEmitEvent');
      expect(() => component.emitClick(event)).not.toThrow();
      expect(handleSpy).not.toHaveBeenCalled();
    });
    it('should call emit when eventOnClick is an object with emit function', () => {
      spyOn(component, 'disabled').and.returnValue(false);

      const event: any = {
        preventDefault: jasmine.createSpy('preventDefault'),
        stopPropagation: jasmine.createSpy('stopPropagation')
      };

      const emitSpy = jasmine.createSpy('emit');
      (component as any).helper = () => ({
        content: 'conteúdo',
        eventOnClick: { emit: emitSpy }
      });

      component.emitClick(event as MouseEvent);

      expect(emitSpy).toHaveBeenCalledWith(jasmine.objectContaining({ content: 'conteúdo' }));
      expect(event.preventDefault).toHaveBeenCalled();
      expect(event.stopPropagation).toHaveBeenCalled();
    });
  });

  describe('onKeyDown', () => {
    let popover: jasmine.SpyObj<PoPopoverComponent>;

    beforeEach(() => {
      (component as any).helper = () => ({ content: 'texto de ajuda' });
      popover = jasmine.createSpyObj<PoPopoverComponent>('Popover', ['open', 'close']);
      (popover as any).isHidden = true;
      component.popover = popover;
      (component as any).disabled = () => false;
    });

    it('should prevent default and stop propagation if disabled', () => {
      spyOn(component, 'disabled').and.returnValue(true);

      const event: any = {
        code: 'Enter',
        preventDefault: jasmine.createSpy('preventDefault'),
        stopPropagation: jasmine.createSpy('stopPropagation')
      };

      component.onKeyDown(event);

      expect(event.preventDefault).toHaveBeenCalled();
      expect(event.stopPropagation).toHaveBeenCalled();
      expect(component.popover.open).not.toHaveBeenCalled();
      expect(component.popover.close).not.toHaveBeenCalled();
    });

    it('should return early if popover is undefined', () => {
      component.popover = undefined;

      const event: any = {
        code: 'Enter',
        preventDefault: jasmine.createSpy('preventDefault'),
        stopPropagation: jasmine.createSpy('stopPropagation')
      };

      component.onKeyDown(event);

      expect(event.preventDefault).toHaveBeenCalled();
      expect(component.popover).toBeUndefined();
    });

    it('should open popover on Enter', () => {
      const event = new KeyboardEvent('keydown', { code: 'Enter' });
      component.onKeyDown(event);
      expect(component.popover.open).toHaveBeenCalled();
    });

    it('should open popover on Space', () => {
      const event = new KeyboardEvent('keydown', { code: 'Space' });
      component.onKeyDown(event);
      expect(component.popover.open).toHaveBeenCalled();
    });

    it('should close popover if already open', () => {
      (component.popover as any).isHidden = false;
      const event = {
        key: 'Enter',
        code: 'Enter',
        keyCode: 13,
        preventDefault: () => {},
        stopPropagation: () => {}
      } as any;

      component.onKeyDown(event);

      expect(component.popover.close).toHaveBeenCalled();
      expect(component.popover.open).not.toHaveBeenCalled();
    });

    it('should close other open popovers', () => {
      component.popover.isHidden = true;
      const otherPopover = { isHidden: false, close: jasmine.createSpy() };
      (PoHelperComponent as any).instances.push({ popover: otherPopover });
      const event = new KeyboardEvent('keydown', { code: 'Enter' });
      component.onKeyDown(event);
      expect(otherPopover.close).toHaveBeenCalled();
      (PoHelperComponent as any).instances.pop();
    });

    it('should open popover when helper is a string (Enter)', () => {
      (component as any).helper = () => ({ content: 'ajuda simples' });

      const event = new KeyboardEvent('keydown', { code: 'Enter' });

      component.onKeyDown(event);

      expect(component.popover.open).toHaveBeenCalled();
      expect(component.popover.close).not.toHaveBeenCalled();
    });

    it('should open popover when helper has only title (no content)', () => {
      (component as any).helper = () => ({ title: 'Título de ajuda' });

      const event = new KeyboardEvent('keydown', { code: 'Enter' });

      component.onKeyDown(event);

      expect(component.popover.open).toHaveBeenCalled();
      expect(component.popover.close).not.toHaveBeenCalled();
    });

    it('should close popover when helper has no content and no title', () => {
      (component as any).helper = () => ({});

      const event = new KeyboardEvent('keydown', { code: 'Enter' });

      component.onKeyDown(event);

      expect(component.popover.close).toHaveBeenCalled();
      expect(component.popover.open).not.toHaveBeenCalled();
    });
  });

  describe('onKeyDown - eventOnClick branch', () => {
    let popover: jasmine.SpyObj<PoPopoverComponent>;

    beforeEach(() => {
      popover = jasmine.createSpyObj<PoPopoverComponent>('Popover', ['open', 'close']);
      (popover as any).isHidden = true;
      component.popover = popover;
      (component as any).disabled = () => false;
    });

    it('should call handleEmitEvent and return early when helper has eventOnClick (function)', () => {
      const event = new KeyboardEvent('keydown', { code: 'Enter' });
      const handleSpy = spyOn<any>(component, 'handleEmitEvent').and.callThrough();
      (component as any).helper = () => ({
        content: 'help',
        eventOnClick: jasmine.createSpy('eventOnClick')
      });

      component.onKeyDown(event);
      expect(handleSpy).toHaveBeenCalledWith(event);
      expect(component.popover.open).not.toHaveBeenCalled();
      expect(component.popover.close).not.toHaveBeenCalled();
    });

    it('should call handleEmitEvent and return early when helper has eventOnClick as an object (emit)', () => {
      const event = new KeyboardEvent('keydown', { code: 'Enter' });
      const handleSpy = spyOn<any>(component, 'handleEmitEvent').and.callThrough();
      (component as any).helper = () => ({
        content: 'help',
        eventOnClick: { emit: jasmine.createSpy('emit') }
      });

      component.onKeyDown(event);
      expect(handleSpy).toHaveBeenCalledWith(event);
      expect(component.popover.open).not.toHaveBeenCalled();
      expect(component.popover.close).not.toHaveBeenCalled();
    });
  });

  it('should call detectChanges on ngOnChanges when size changes', () => {
    const spy = spyOn(component['cdr'], 'detectChanges');
    component.ngOnChanges({
      size: { previousValue: 'small', currentValue: 'medium', firstChange: false, isFirstChange: () => false }
    });
    expect(spy).toHaveBeenCalled();
  });

  it('should return correct ariaLabel for info type', () => {
    const options: PoHelperOptions = {
      title: 'Ajuda',
      content: 'Conteúdo',
      type: 'info',
      eventOnClick: () => {},
      footerAction: { label: 'Ação', action: () => {} }
    };
    fixture.componentRef.setInput('p-helper', options);
    spyOnProperty(navigator, 'language', 'get').and.returnValue('en-US');
    expect(component['ariaLabel']()).toBe('Additional information');
  });

  it('should return correct ariaLabel for help type', () => {
    const options: PoHelperOptions = {
      title: 'Ajuda',
      content: 'Conteúdo',
      type: 'help',
      eventOnClick: () => {},
      footerAction: { label: 'Ação', action: () => {} }
    };
    fixture.componentRef.setInput('p-helper', options);
    spyOnProperty(navigator, 'language', 'get').and.returnValue('pt-BR');
    expect(component['ariaLabel']()).toBe('Ajuda adicional');
  });

  it('should return correct ariaLabel for string helper', () => {
    const text = 'Texto explicativo';
    fixture.componentRef.setInput('p-helper', text);
    spyOnProperty(navigator, 'language', 'get').and.returnValue('es-ES');
    expect(component['ariaLabel']()).toBe('Ayuda adicional');
  });

  it('should fallback to EN when navigator.language is falsy', () => {
    const options: PoHelperOptions = {
      title: 'Ajuda',
      content: 'Conteúdo',
      type: 'info',
      eventOnClick: () => {},
      footerAction: { label: 'Ação', action: () => {} }
    };

    fixture.componentRef.setInput('p-helper', options);
    spyOnProperty(navigator, 'language', 'get').and.returnValue(undefined);
    expect(component['ariaLabel']()).toBe('Additional information');
  });

  it('should fallback to EN literals when lang is unsupported', () => {
    const options: PoHelperOptions = {
      title: 'Ajuda',
      content: 'Conteúdo',
      type: 'info',
      eventOnClick: () => {},
      footerAction: { label: 'Ação', action: () => {} }
    };

    fixture.componentRef.setInput('p-helper', options);
    spyOnProperty(navigator, 'language', 'get').and.returnValue('fr-FR');

    expect(component['ariaLabel']()).toBe('Additional information');
  });

  describe('closePopoverOnFocusOut', () => {
    let event: FocusEvent;
    let focusNode: any;
    let targetEl: any;
    let popEl: any;

    beforeEach(() => {
      focusNode = document.createElement('div');
      targetEl = { contains: jasmine.createSpy() };
      popEl = { contains: jasmine.createSpy() };

      component.target = { nativeElement: targetEl };
      const popover = jasmine.createSpyObj<PoPopoverComponent>('Popover', ['close'], {
        isHidden: false,
        popoverElement: { nativeElement: popEl }
      });
      component.popover = popover;
    });

    it('should not call close if popover is undefined', () => {
      component.popover = undefined;
      event = new FocusEvent('focusin', { relatedTarget: focusNode });
      expect(() => component.closePopoverOnFocusOut(event)).not.toThrow();
    });

    it('should not call close if popover isHidden', () => {
      component.popover.isHidden = true;
      event = new FocusEvent('focusin', { relatedTarget: focusNode });
      component.closePopoverOnFocusOut(event);
      expect(component.popover.close).not.toHaveBeenCalled();
    });

    it('should not call close if focusNode is contained in target', () => {
      targetEl.contains.and.returnValue(true);
      popEl.contains.and.returnValue(false);
      event = new FocusEvent('focusin', { relatedTarget: focusNode });
      Object.defineProperty(event, 'target', { value: focusNode });
      component.closePopoverOnFocusOut(event);
      expect(component.popover.close).not.toHaveBeenCalled();
    });

    it('should not call close if focusNode is contained in popover', () => {
      targetEl.contains.and.returnValue(false);
      popEl.contains.and.returnValue(true);
      event = new FocusEvent('focusin', { relatedTarget: focusNode });
      Object.defineProperty(event, 'target', { value: focusNode });
      component.closePopoverOnFocusOut(event);
      expect(component.popover.close).not.toHaveBeenCalled();
    });

    it('should call close if focusNode is not contained in target or popover', () => {
      targetEl.contains.and.returnValue(false);
      popEl.contains.and.returnValue(false);
      event = new FocusEvent('focusin', { relatedTarget: focusNode });
      Object.defineProperty(event, 'target', { value: focusNode });
      component.closePopoverOnFocusOut(event);
      expect(component.popover.close).toHaveBeenCalled();
    });

    it('should not throw if focusNode is falsy', () => {
      event = new FocusEvent('focusin', { relatedTarget: null });
      Object.defineProperty(event, 'target', { value: null });
      expect(() => component.closePopoverOnFocusOut(event)).not.toThrow();
    });
  });

  describe('openHelperPopover / closeHelperPopover', () => {
    let popover: jasmine.SpyObj<PoPopoverComponent>;

    beforeEach(() => {
      spyOn(window, 'requestAnimationFrame').and.callFake((cb: FrameRequestCallback) => {
        cb(0);
        return 1;
      });

      popover = jasmine.createSpyObj<PoPopoverComponent>('Popover', ['open', 'close']);
      (popover as any).isHidden = true;
      component.popover = popover;

      (component as any).helper = () => ({ content: 'texto de ajuda' });
    });

    afterEach(() => {
      popover.open.calls.reset();
      popover.close.calls.reset();
      (window.requestAnimationFrame as jasmine.Spy).calls.reset();
    });

    it('openHelperPopover: It should call open when popover.isHidden is true', () => {
      (component.popover as any).isHidden = true;

      component.openHelperPopover();

      expect(window.requestAnimationFrame).toHaveBeenCalled();
      expect(component.popover.open).toHaveBeenCalled();
      expect(component.popover.close).not.toHaveBeenCalled();
    });

    it('openHelperPopover: It should not call open when popover.isHidden is false', () => {
      (component.popover as any).isHidden = false;

      component.openHelperPopover();

      expect(window.requestAnimationFrame).toHaveBeenCalled();
      expect(component.popover.open).not.toHaveBeenCalled();
    });

    it('closeHelperPopover: It should call close when popover.isHidden is false', () => {
      (component.popover as any).isHidden = false;

      component.closeHelperPopover();

      expect(window.requestAnimationFrame).toHaveBeenCalled();
      expect(component.popover.close).toHaveBeenCalled();
      expect(component.popover.open).not.toHaveBeenCalled();
    });

    it('closeHelperPopover: It should not call close when popover.isHidden is true', () => {
      (component.popover as any).isHidden = true;

      component.closeHelperPopover();

      expect(window.requestAnimationFrame).toHaveBeenCalled();
      expect(component.popover.close).not.toHaveBeenCalled();
    });

    it('openHelperPopover: It should call open when helper returns a string', () => {
      (component.popover as any).isHidden = true;
      (component as any).helper = () => 'texto simples';

      component.openHelperPopover();

      expect(window.requestAnimationFrame).toHaveBeenCalled();
      expect(component.popover.open).toHaveBeenCalled();
      expect(component.popover.close).not.toHaveBeenCalled();
    });

    it('openHelperPopover: It should call open when helper returns an object with title (no content)', () => {
      (component.popover as any).isHidden = true;
      (component as any).helper = () => ({ title: 'Ajuda' });

      component.openHelperPopover();

      expect(window.requestAnimationFrame).toHaveBeenCalled();
      expect(component.popover.open).toHaveBeenCalled();
      expect(component.popover.close).not.toHaveBeenCalled();
    });

    it('openHelperPopover: It should NOT call open when helper returns empty object (no content/title)', () => {
      (component.popover as any).isHidden = true;
      (component as any).helper = () => ({});

      component.openHelperPopover();

      expect(window.requestAnimationFrame).toHaveBeenCalled();
      expect(component.popover.open).not.toHaveBeenCalled();
    });
  });

  describe('helperIsVisible', () => {
    it('should return falsy when popover is undefined', () => {
      component.popover = undefined;
      const visible = (component as any).helperIsVisible();
      expect(visible).toBeFalsy();
    });

    it('should return false when popover.isHidden = true', () => {
      component.popover = { isHidden: true } as any;
      const visible = (component as any).helperIsVisible();
      expect(visible).toBeFalse();
    });

    it('should return true when popover.isHidden = false', () => {
      component.popover = { isHidden: false } as any;
      const visible = (component as any).helperIsVisible();
      expect(visible).toBeTrue();
    });
  });

  describe('handleOpen', () => {
    afterEach(() => {
      (component as any).boundFocusIn = undefined;
    });

    it('should add focusin listener and store bound function', () => {
      const addSpy = spyOn(window, 'addEventListener');

      (component as any).handleOpen();

      expect((component as any).boundFocusIn).toEqual(jasmine.any(Function));
      expect(addSpy).toHaveBeenCalledWith('focusin', (component as any).boundFocusIn, true);
    });
  });

  describe('handleClose', () => {
    it('should remove focusin listener when boundFocusIn is defined', () => {
      const removeSpy = spyOn(window, 'removeEventListener');
      const boundFn = () => {};

      (component as any).boundFocusIn = boundFn;

      (component as any).handleClose();

      expect(removeSpy).toHaveBeenCalledWith('focusin', boundFn, true);
    });

    it('should not remove focusin listener when boundFocusIn is undefined', () => {
      const removeSpy = spyOn(window, 'removeEventListener');

      (component as any).boundFocusIn = undefined;

      expect(() => (component as any).handleClose()).not.toThrow();
      expect(removeSpy).not.toHaveBeenCalled();
    });
  });

  describe('contentFragments', () => {
    it('should return empty array when helper is undefined', () => {
      fixture.componentRef.setInput('p-helper', undefined);
      expect(component['contentFragments']()).toEqual([]);
    });

    it('should parse bold tags from helper content', () => {
      fixture.componentRef.setInput('p-helper', { content: 'Texto <b>negrito</b> normal', type: 'info' });
      const fragments = component['contentFragments']();
      expect(fragments.length).toBe(3);
      expect(fragments[0]).toEqual({ text: 'Texto ', bold: false, italic: false, underline: false });
      expect(fragments[1]).toEqual({ text: 'negrito', bold: true, italic: false, underline: false });
      expect(fragments[2]).toEqual({ text: ' normal', bold: false, italic: false, underline: false });
    });

    it('should parse italic and underline tags', () => {
      fixture.componentRef.setInput('p-helper', { content: '<i>itálico</i> e <u>sublinhado</u>', type: 'help' });
      const fragments = component['contentFragments']();
      expect(fragments[0]).toEqual({ text: 'itálico', bold: false, italic: true, underline: false });
      expect(fragments[2]).toEqual({ text: 'sublinhado', bold: false, italic: false, underline: true });
    });

    it('should normalize strong to bold and em to italic', () => {
      fixture.componentRef.setInput('p-helper', { content: '<strong>bold</strong> <em>italic</em>', type: 'info' });
      const fragments = component['contentFragments']();
      expect(fragments[0]).toEqual({ text: 'bold', bold: true, italic: false, underline: false });
      expect(fragments[2]).toEqual({ text: 'italic', bold: false, italic: true, underline: false });
    });

    it('should sanitize script tags (XSS protection)', () => {
      fixture.componentRef.setInput('p-helper', {
        content: '<script>alert("xss")</script>safe <b>text</b>',
        type: 'info'
      });
      const fragments = component['contentFragments']();
      const allText = fragments.map(f => f.text).join('');
      expect(allText).toContain('safe');
      expect(allText).toContain('text');
      expect(allText).not.toContain('<script>');
    });

    it('should parse content from string helper', () => {
      fixture.componentRef.setInput('p-helper', 'Texto <b>string</b> direto');
      const fragments = component['contentFragments']();
      expect(fragments[1]).toEqual({ text: 'string', bold: true, italic: false, underline: false });
    });

    it('should handle content property from object helper', () => {
      fixture.componentRef.setInput('p-helper', { content: '<i>italic</i> text', type: 'info' });
      const fragments = component['contentFragments']();
      expect(fragments[0]).toEqual({ text: 'italic', bold: false, italic: true, underline: false });
      expect(fragments[1]).toEqual({ text: ' text', bold: false, italic: false, underline: false });
    });

    it('should generate line breaks for `\\n` and `<br>` and render `<br>` elements in the popover', () => {
      fixture.componentRef.setInput('p-helper', { content: 'A\nB<br>C<br/><br />D<BR>E', type: 'info' });
      fixture.detectChanges();
      const fragments = component['contentFragments']();
      expect(fragments.filter(f => f.lineBreak).length).toBe(5);
      expect(fragments.filter(f => !f.lineBreak).map(f => f.text)).toEqual(['A', 'B', 'C', 'D', 'E']);

      const content = fixture.nativeElement.querySelector('.po-helper-content-text') as HTMLElement;
      expect(content.querySelectorAll('br').length).toBe(5);
      expect(content.textContent).not.toContain('<br');
      expect(content.textContent).toMatch(/A\s+B\s+C\s+D\s+E/);
    });

    it('should not render line breaks at the edges of the content and keep inner ones', () => {
      fixture.componentRef.setInput('p-helper', { content: '\r\n <br><b>A</b>\n\nB<br> \n', type: 'info' });
      fixture.detectChanges();
      const fragments = component['contentFragments']();
      expect(fragments.map(f => (f.lineBreak ? '|' : f.text))).toEqual(['A', '|', '|', 'B']);
      expect(fragments[0].bold).toBeTrue();
      const content = fixture.nativeElement.querySelector('.po-helper-content-text') as HTMLElement;
      expect(content.querySelectorAll('br').length).toBe(2);
    });
    it('should return no fragments for content with only breaks', () => {
      fixture.componentRef.setInput('p-helper', { content: '\n<br> \n', type: 'info' });
      expect(component['contentFragments']()).toEqual([]);
    });
    it('should keep lines separated by whitespace in `textContent` for screen readers', () => {
      fixture.componentRef.setInput('p-helper', { content: '<b>A</b><br>B\nC<br><br>D', type: 'info' });
      fixture.detectChanges();

      const content = fixture.nativeElement.querySelector('.po-helper-content-text') as HTMLElement;
      expect(content.textContent).toMatch(/A\s+B\s+C\s+D/);
      expect(content.textContent).not.toMatch(/AB|BC|CD/);
    });

    it('should not add whitespace around formatted fragments', () => {
      fixture.componentRef.setInput('p-helper', {
        content: 'Fica<b>mos</b> bem, <u>sublinhado</u>.<i>x</i>y e (<b>negrito</b>).',
        type: 'info'
      });
      fixture.detectChanges();

      const content = fixture.nativeElement.querySelector('.po-helper-content-text') as HTMLElement;
      expect(content.textContent).toBe('Ficamos bem, sublinhado.xy e (negrito).');
    });

    it('should not create elements nor execute scripts from unsupported tags', () => {
      fixture.componentRef.setInput('p-helper', {
        content:
          '<script>alert(1)</script><img src=x onerror=alert(1)><br onclick=alert(1)><a href="javascript:alert(1)">l</a>',
        type: 'info'
      });
      fixture.detectChanges();
      const content = fixture.nativeElement.querySelector('.po-helper-content-text') as HTMLElement;
      expect(content.querySelectorAll('script, img, a, br').length).toBe(0);
      expect(content.textContent.trim()).toBe('alert(1)l');
    });

    it('should return empty array when helper content is empty', () => {
      fixture.componentRef.setInput('p-helper', { content: '', type: 'info' });
      expect(component['contentFragments']()).toEqual([]);
    });

    it('should return empty array when helper object has no content property (undefined content uses ?? "")', () => {
      const optionsWithoutContent: PoHelperOptions = { type: 'info' };
      fixture.componentRef.setInput('p-helper', optionsWithoutContent);
      expect(component['contentFragments']()).toEqual([]);
    });
  });

  describe('executeCustomAction:', () => {
    it('should call action function from customAction', () => {
      const actionSpy = jasmine.createSpy('action');
      (component as any).customAction = () => ({ icon: 'ICON_REFRESH', action: actionSpy });

      const event = new MouseEvent('click', { bubbles: true, cancelable: true });
      spyOn(event, 'preventDefault');
      spyOn(event, 'stopPropagation');

      (component as any).executeCustomAction(event);

      expect(event.preventDefault).toHaveBeenCalled();
      expect(event.stopPropagation).toHaveBeenCalled();
      expect(actionSpy).toHaveBeenCalled();
    });

    it('should set refreshAnimating to true when action is called', () => {
      const actionSpy = jasmine.createSpy('action');
      (component as any).customAction = () => ({ icon: 'ICON_REFRESH', action: actionSpy });

      const event = new MouseEvent('click');
      (component as any).executeCustomAction(event);

      expect(component.refreshAnimating).toBeTrue();
    });

    it('should not call action if customAction is undefined', () => {
      (component as any).customAction = () => undefined;

      const event = new MouseEvent('click');
      expect(() => (component as any).executeCustomAction(event)).not.toThrow();
      expect(component.refreshAnimating).toBeFalse();
    });

    it('should not call action if action is not a function', () => {
      (component as any).customAction = () => ({ icon: 'ICON_REFRESH', action: 'not a function' });

      const event = new MouseEvent('click');
      expect(() => (component as any).executeCustomAction(event)).not.toThrow();
      expect(component.refreshAnimating).toBeFalse();
    });

    it('should reset and retrigger animation on rapid successive clicks', () => {
      const actionSpy = jasmine.createSpy('action');
      (component as any).customAction = () => ({ icon: 'ICON_REFRESH', action: actionSpy });
      const cdrSpy = spyOn(component['cdr'], 'detectChanges');

      const event = new MouseEvent('click');

      // First click
      (component as any).executeCustomAction(event);
      expect(component.refreshAnimating).toBeTrue();
      expect(cdrSpy).not.toHaveBeenCalled();

      // Second click while animation is still running
      (component as any).executeCustomAction(event);
      expect(cdrSpy).toHaveBeenCalled();
      expect(component.refreshAnimating).toBeTrue();
      expect(actionSpy).toHaveBeenCalledTimes(2);
    });
  });

  describe('onRefreshAnimationEnd:', () => {
    it('should set refreshAnimating to false', () => {
      component.refreshAnimating = true;
      (component as any).onRefreshAnimationEnd();
      expect(component.refreshAnimating).toBeFalse();
    });
  });

  describe('refreshAnimating:', () => {
    it('should be false by default', () => {
      expect(component.refreshAnimating).toBeFalse();
    });
  });
});
