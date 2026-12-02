import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { EventEmitter, NO_ERRORS_SCHEMA } from '@angular/core';
import { HttpClient, HttpHandler } from '@angular/common/http';

import { PoUtils as utilsFunctions } from '../../../utils/util';
import { PoButtonModule } from '../../po-button/po-button.module';
import { PoContainerModule } from '../../po-container/po-container.module';
import { PoProgressModule } from '../../po-progress/po-progress.module';
import { PoLanguageService } from '../../../services/po-language/po-language.service';

import { PoFieldContainerBottomComponent } from './../po-field-container/po-field-container-bottom/po-field-container-bottom.component';
import { PoFieldContainerComponent } from '../po-field-container/po-field-container.component';
import { PoNotificationService, PoServicesModule } from '../../../services';
import { PoUploadComponent } from './po-upload.component';
import { PoUploadDragDropAreaComponent } from './po-upload-drag-drop/po-upload-drag-drop-area/po-upload-drag-drop-area.component';
import { PoUploadDragDropAreaOverlayComponent } from './po-upload-drag-drop/po-upload-drag-drop-area-overlay/po-upload-drag-drop-area-overlay.component';
import { PoUploadDragDropComponent } from './po-upload-drag-drop/po-upload-drag-drop.component';
import { PoUploadDragDropDirective } from './po-upload-drag-drop/po-upload-drag-drop.directive';
import { PoUploadFile } from './po-upload-file';
import { PoUploadFileRestrictionsComponent } from './po-upload-file-restrictions/po-upload-file-restrictions.component';
import { PoUploadService } from './po-upload.service';
import { PoUploadStatus } from './po-upload-status.enum';
import { PoProgressAction } from '../../po-progress';
import { PoButtonComponent } from '../../po-button';
import { PoHelperModule } from '../../po-helper/po-helper.module';

describe('PoUploadComponent:', () => {
  let component: PoUploadComponent;
  let fixture: ComponentFixture<PoUploadComponent>;

  const fileMock: any = {
    lastModified: 1504558774471,
    lastModifiedDate: new Date(),
    name: 'Teste.png',
    size: 16,
    type: 'image/png',
    webkitRelativePath: ''
  };
  let file: PoUploadFile;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PoButtonModule, PoContainerModule, PoProgressModule, PoServicesModule],
      declarations: [
        PoUploadComponent,
        PoFieldContainerComponent,
        PoFieldContainerBottomComponent,
        PoUploadDragDropAreaOverlayComponent,
        PoUploadDragDropAreaComponent,
        PoUploadDragDropComponent,
        PoUploadDragDropDirective,
        PoUploadFileRestrictionsComponent
      ],
      providers: [HttpClient, HttpHandler, PoNotificationService, PoUploadService, PoLanguageService],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();

    file = new PoUploadFile(fileMock);

    fixture = TestBed.createComponent(PoUploadComponent);
    component = fixture.componentInstance;
    spyOn(utilsFunctions, 'convertImageToBase64').and.callFake(() => Promise.resolve('data:image/png;base64,TEST'));
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });

  it('should update current files with the value param', () => {
    component.writeValue([file]);
    expect(component.currentFiles.length).toBe(1);

    component.currentFiles = [];
    component.writeValue(null);
    expect(component.currentFiles).toBe(undefined);
  });

  describe('Properties:', () => {
    it('displayDragDrop: should return true if `dragDrop` is `true` and `isMobile` is `false`', () => {
      spyOn(utilsFunctions, <any>'isMobile').and.returnValue(false);
      component.dragDrop = true;

      expect(component.displayDragDrop).toBe(true);
    });

    it('displayDragDrop: should return false if `dragDrop` is `true` and `isMobile` is `true`', () => {
      spyOn(utilsFunctions, <any>'isMobile').and.returnValue(true);
      component.dragDrop = true;

      expect(component.displayDragDrop).toBe(false);
    });

    it('displayDragDrop: should return false if `dragDrop` is `false` and `isMobile` is `true`', () => {
      spyOn(utilsFunctions, <any>'isMobile').and.returnValue(true);
      component.dragDrop = false;

      expect(component.displayDragDrop).toBe(false);
    });

    it('displayDragDrop: should return false if `dragDrop` is `false` and `isMobile` is `false`', () => {
      spyOn(utilsFunctions, <any>'isMobile').and.returnValue(false);
      component.dragDrop = false;

      expect(component.displayDragDrop).toBe(false);
    });

    it('hasFileNotUploaded: should return false when `currentFiles` is undefined', () => {
      component.currentFiles = undefined;

      expect(component.hasFileNotUploaded).toBeFalsy();
    });

    it('hasFileNotUploaded: should return true when files is not uploaded', () => {
      component.currentFiles = [file];

      expect(component.hasFileNotUploaded).toBeTruthy();
    });

    it('hasFileNotUploaded: should return false when `currentFiles` is uploaded ', () => {
      const newFile = Object.assign({}, file, { status: PoUploadStatus.Uploaded });
      component.currentFiles = [newFile];

      expect(component.hasFileNotUploaded).toBeFalsy();
    });

    it(`isDisabled: should return false if 'hasAnyFileUploading', 'disabled', 'isExceededFileLimit' are false and 'url'
      is defined`, () => {
      spyOn(component, <any>'hasAnyFileUploading').and.returnValue(false);
      spyOn(component, <any>'isExceededFileLimit').and.returnValue(false);

      component.disabled = false;
      component['url'] = 'url.com';

      expect(component.isDisabled).toBeFalsy();
    });

    it(`isDisabled: should return true if 'hasAnyFileUploading' is true`, () => {
      spyOn(component, <any>'hasAnyFileUploading').and.returnValue(true);
      spyOn(component, <any>'isExceededFileLimit').and.returnValue(false);

      component.disabled = false;
      component['url'] = 'url.com';

      expect(component.isDisabled).toBeTruthy();
    });

    it(`isDisabled: should return true if 'isExceededFileLimit' is true`, () => {
      spyOn(component, <any>'hasAnyFileUploading').and.returnValue(false);
      spyOn(component, <any>'isExceededFileLimit').and.returnValue(true);

      component.disabled = false;
      component['url'] = 'url.com';

      expect(component.isDisabled).toBeTruthy();
    });

    it(`isDisabled: should return true if 'disabled' is true`, () => {
      spyOn(component, <any>'hasAnyFileUploading').and.returnValue(false);
      spyOn(component, <any>'isExceededFileLimit').and.returnValue(false);

      component.disabled = true;
      component['url'] = 'url.com';

      expect(component.isDisabled).toBeTruthy();
    });

    it(`isDisabled: should return true if 'url' is undefined`, () => {
      spyOn(component, <any>'hasAnyFileUploading').and.returnValue(false);
      spyOn(component, <any>'isExceededFileLimit').and.returnValue(false);

      component.disabled = true;
      component['url'] = undefined;

      expect(component.isDisabled).toBeTruthy();
    });

    it(`isDisabled: should return true if 'url' is undefined and autoUpload is true`, () => {
      component.autoUpload = true;
      component['url'] = undefined;
      expect(component.isDisabled).toBe(true);
    });

    it(`isDisabled: should return true if 'requiredUrl' is true and 'url' is undefined`, () => {
      spyOn(component, <any>'hasAnyFileUploading').and.returnValue(false);
      spyOn(component, <any>'isExceededFileLimit').and.returnValue(false);

      component.disabled = false;
      component.requiredUrl = true;
      component['url'] = undefined;

      expect(component.isDisabled).toBeTruthy();
    });

    it(`isDisabled: should return false if 'requiredUrl' is true and 'url' is defined`, () => {
      spyOn(component, <any>'hasAnyFileUploading').and.returnValue(false);
      spyOn(component, <any>'isExceededFileLimit').and.returnValue(false);

      component.disabled = false;
      component.requiredUrl = true;
      component['url'] = 'url.com';

      expect(component.isDisabled).toBeFalsy();
    });

    it(`isDisabled: should return true if 'requiredUrl' is false and 'autoUpload' is true`, () => {
      spyOn(component, <any>'hasAnyFileUploading').and.returnValue(false);
      spyOn(component, <any>'isExceededFileLimit').and.returnValue(false);

      component.disabled = false;
      component.requiredUrl = false;
      component.autoUpload = true;
      component['url'] = undefined;

      expect(component.isDisabled).toBeTruthy();
    });

    it(`isDisabled: should return true if 'disabled' is true`, () => {
      spyOn(component, <any>'hasAnyFileUploading').and.returnValue(false);
      spyOn(component, <any>'isExceededFileLimit').and.returnValue(false);

      component.disabled = true;
      component['url'] = 'url.com';
      component.requiredUrl = false;

      expect(component.isDisabled).toBeTruthy();
    });

    it(`isDisabled: should return true if 'isExceededFileLimit' is true`, () => {
      spyOn(component, <any>'hasAnyFileUploading').and.returnValue(false);
      spyOn(component, <any>'isExceededFileLimit').and.returnValue(true);

      component.disabled = false;
      component['url'] = 'url.com';
      component.requiredUrl = false;

      expect(component.isDisabled).toBeTruthy();
    });

    it('isSelectButtonDisabled: should enable select button when loading and disabled are false', () => {
      component.loading = false;
      component.disabled = false;
      spyOnProperty(component, 'isDisabled').and.returnValue(false);

      expect(component.isSelectButtonDisabled).toBeFalse();
    });

    it('isSelectButtonDisabled: should disable select button when loading is true', () => {
      component.loading = true;
      component.disabled = false;
      spyOnProperty(component, 'isDisabled').and.returnValue(false);

      expect(component.isSelectButtonDisabled).toBeTrue();
    });

    it('isSelectButtonDisabled: should disable select button when disabled is true', () => {
      component.loading = false;
      component.disabled = true;
      spyOnProperty(component, 'isDisabled').and.returnValue(true);

      expect(component.isSelectButtonDisabled).toBeTrue();
    });

    it('isSelectButtonDisabled: should disable select button when both loading and disabled are true', () => {
      component.loading = true;
      component.disabled = true;
      spyOnProperty(component, 'isDisabled').and.returnValue(true);

      expect(component.isSelectButtonDisabled).toBeTrue();
    });

    it('isFieldDisabled: should return false when loading and disabled are false', () => {
      component.loading = false;
      component.disabled = false;

      expect(component.isFieldDisabled).toBeFalse();
    });

    it('isFieldDisabled: should return true when loading is true', () => {
      component.loading = true;
      component.disabled = false;

      expect(component.isFieldDisabled).toBeTrue();
    });

    it('isFieldDisabled: should return true when disabled is true', () => {
      component.loading = false;
      component.disabled = true;

      expect(component.isFieldDisabled).toBeTrue();
    });

    it('maxFiles: should return false if `isMultiple` is false', () => {
      component.isMultiple = false;

      expect(component.maxFiles).toBeFalsy();
    });

    it('maxFiles: should return false if `fileRestrictions` is undefined', () => {
      component.fileRestrictions = undefined;

      expect(component.maxFiles).toBeFalsy();
    });

    it('maxFiles: should return false if `fileRestrictions.maxFiles` is undefined', () => {
      component.fileRestrictions = { maxFiles: undefined };

      expect(component.maxFiles).toBeFalsy();
    });

    it('maxFiles: should return 2 if `fileRestrictions.maxFiles` is 2 and `isMultiple` is true', () => {
      component.fileRestrictions = { maxFiles: 2 };
      component.isMultiple = true;

      expect(component.maxFiles).toBe(2);
    });

    it(`displaySendButton: should return true if 'showSendButton' is false, 'autoUpload' false and contain
    selected files which have not already been uploaded`, () => {
      component.hideSendButton = false;
      component.autoUpload = false;
      component.currentFiles = [file];

      spyOn(component, <any>'hasFileNotUploaded').and.returnValue(true);

      expect(component.displaySendButton).toBeTruthy();
    });

    it(`displaySendButton: should return false if 'hideSendButton' is true`, () => {
      component.hideSendButton = true;
      component.autoUpload = false;
      component.currentFiles = [file];

      spyOn(component, <any>'hasFileNotUploaded').and.returnValue(true);

      expect(component.displaySendButton).toBeFalsy();
    });

    it(`displaySendButton: should return false if 'autoUpload' is true`, () => {
      component.hideSendButton = false;
      component.autoUpload = true;
      component.currentFiles = [file];

      spyOn(component, <any>'hasFileNotUploaded').and.returnValue(true);

      expect(component.displaySendButton).toBeFalsy();
    });

    it(`displaySendButton: should return false if 'currentFiles.length' is 0`, () => {
      component.hideSendButton = false;
      component.autoUpload = true;
      component.currentFiles = [];

      spyOn(component, <any>'hasFileNotUploaded').and.returnValue(true);

      expect(component.displaySendButton).toBeFalsy();
    });

    it(`displaySendButton: should return false if 'hasFileNotUploaded' is false`, () => {
      component.hideSendButton = false;
      component.autoUpload = true;
      component.currentFiles = [file];

      spyOn(component, <any>'hasFileNotUploaded').and.returnValue(false);

      expect(component.displaySendButton).toBeFalsy();
    });

    it(`displaySendButton: should display the button when 'displaySendButton' is true and 'url' is truthy`, () => {
      spyOnProperty(component, 'displaySendButton').and.returnValue(true);
      component.url = 'http://example.com';
      fixture.detectChanges();

      const buttonElement = fixture.nativeElement.querySelector('.po-upload-send-button');
      expect(buttonElement).toBeTruthy();
    });

    it('infoByUploadStatus: should return info by uploaded status', () => {
      const fileStatus = PoUploadStatus.Uploaded;
      const expectedValue = {
        text: () => component.literals.sentWithSuccess,
        icon: 'ICON_OK'
      };

      const infoByUploadStatus = component.infoByUploadStatus[fileStatus];

      expect(infoByUploadStatus.text()).toBe(expectedValue.text());
      expect(infoByUploadStatus.icon).toBe(expectedValue.icon);
    });

    it('infoByUploadStatus: should return info by error status', () => {
      const fileStatus = PoUploadStatus.Error;
      const expectedValue = {
        text: () => component.literals.errorOccurred
      };

      const infoByUploadStatus = component.infoByUploadStatus[fileStatus];

      expect(infoByUploadStatus.text()).toBe(expectedValue.text());
    });

    it('infoByUploadStatus: should return info by uploading status', () => {
      const fileStatus = PoUploadStatus.Uploading;
      const percent = 10;
      const expectedValue = percent + '%';

      const infoByUploadStatus = component.infoByUploadStatus[fileStatus];

      expect(infoByUploadStatus.text(percent)).toBe(expectedValue);
      expect(infoByUploadStatus.icon).toBeUndefined();
    });

    it('selectFileButtonLabel: should return `literals.selectFolder` if canHandleDirectory is true', () => {
      component.canHandleDirectory = true;

      expect(component.selectFileButtonLabel).toBe(component.literals.selectFolder);
    });

    it('selectFileButtonLabel: should return `literals.selectFiles` if canHandleDirectory is false and isMultiple is true', () => {
      component.canHandleDirectory = false;
      component.isMultiple = true;

      expect(component.selectFileButtonLabel).toBe(component.literals.selectFiles);
    });

    it('selectFileButtonLabel: should return `literals.selectFile` if canHandleDirectory and isMultiple are false', () => {
      component.canHandleDirectory = false;
      component.isMultiple = false;

      expect(component.selectFileButtonLabel).toBe(component.literals.selectFile);
    });

    it('hasMoreThanFourItems: should return true if currentFiles.length is greater than 4', () => {
      component.currentFiles = [fileMock, fileMock, fileMock, fileMock, fileMock];

      expect(component.hasMoreThanFourItems).toBe(true);
    });

    it('hasMoreThanFourItems: should return false if currentFiles.length is lower than 4', () => {
      component.currentFiles = [fileMock];

      expect(component.hasMoreThanFourItems).toBe(false);
    });

    it('hasMultipleFiles: should return true if currentFiles.length is greater than 1', () => {
      component.currentFiles = [fileMock, fileMock];

      expect(component.hasMultipleFiles).toBe(true);
    });

    it('hasMultipleFiles: should return false if currentFiles.length lower than 1', () => {
      component.currentFiles = [fileMock];

      expect(component.hasMultipleFiles).toBe(false);
    });
  });

  describe('Methods:', () => {
    it(`ngOnChanges: should set displayAdditionalHelp false when label changes`, () => {
      const changes: any = {
        label: 'new label'
      };

      component.ngOnChanges(changes);

      expect(component.displayAdditionalHelp).toBeFalse();
    });

    it('ngOnChanges: should set modalPrimaryAction and modalSecondaryAction when customModalActions has items', () => {
      const action1 = { label: 'Action 1', action: () => {} };
      const action2 = { label: 'Action 2', action: () => {} };
      component.customModalActions = [action1, action2];

      const changes = {
        customModalActions: {
          currentValue: component.customModalActions,
          previousValue: undefined,
          firstChange: true,
          isFirstChange: () => true
        }
      };

      component.ngOnChanges(changes);

      expect(component['modalPrimaryAction']).toEqual(action1);
      expect(component['modalSecondaryAction']).toEqual(action2);
    });

    it('ngOnChanges: should set modalPrimaryAction and modalSecondaryAction set undefined when customModalActions has items', () => {
      const action1 = { label: 'Action 1', action: () => {} };
      component.customModalActions = [action1];

      const changes = {
        customModalActions: {
          currentValue: component.customModalActions,
          previousValue: undefined,
          firstChange: true,
          isFirstChange: () => true
        }
      };

      component.ngOnChanges(changes);

      expect(component['modalPrimaryAction']).toEqual(action1);
      expect(component['modalSecondaryAction']).toEqual(undefined);
    });

    it('ngOnChanges: should call setPrimaryActionModal when customModalActions is empty', () => {
      component.customModalActions = [];

      const spySetPrimary = spyOn(component, <any>'setPrimaryActionModal');

      const changes = {
        customModalActions: {
          currentValue: [],
          previousValue: undefined,
          firstChange: true,
          isFirstChange: () => true
        }
      };

      component.ngOnChanges(changes);

      expect(spySetPrimary).toHaveBeenCalled();
    });

    describe('ngAfterViewInit:', () => {
      let inputFocus: jasmine.Spy;

      beforeEach(() => {
        inputFocus = spyOn(component, 'focus');
      });

      it('should call `focus` if autoFocus is true.', () => {
        component.autoFocus = true;
        component.ngAfterViewInit();
        expect(inputFocus).toHaveBeenCalled();
      });

      it('should not call `focus` if autoFocus is false.', () => {
        component.autoFocus = false;
        component.ngAfterViewInit();
        expect(inputFocus).not.toHaveBeenCalled();
      });
    });

    it('clear: should be clear all current files.', () => {
      component.currentFiles = fileMock;
      spyOn(component, <any>'updateModel');
      spyOn(component, <any>'cleanInputValue');
      spyOn(component['cd'], 'detectChanges');

      component.clear();

      expect(component.currentFiles).toBe(undefined);
      expect(component['updateModel']).toHaveBeenCalled();
      expect(component['cleanInputValue']).toHaveBeenCalled();
    });

    describe('emitAdditionalHelp:', () => {
      it('should emit additionalHelp when isAdditionalHelpEventTriggered returns true', () => {
        (component as any).label = 'this.label';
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
    });

    describe('focus:', () => {
      it('should call `uploadButton.focus` if `uploadButton` is defined', () => {
        component.hideSelectButton = false;
        spyOnProperty(component, 'displayDragDrop').and.returnValue(false);

        fixture.detectChanges();

        spyOn(component['uploadButton'], 'focus');

        component.focus();

        expect(component['uploadButton'].focus).toHaveBeenCalled();
      });

      it('should`t call `uploadButton.focus` if `disabled`', () => {
        component.hideSelectButton = false;
        component.disabled = true;
        spyOnProperty(component, 'displayDragDrop').and.returnValue(false);

        fixture.detectChanges();

        spyOn(component['uploadButton'], 'focus');

        component.focus();

        expect(component['uploadButton'].focus).not.toHaveBeenCalled();
      });

      it('should call `poUploadDragDropComponent.focus` if `displayDragDrop` is defined', () => {
        spyOnProperty(component, 'displayDragDrop').and.returnValue(true);

        fixture.detectChanges();

        spyOn(component['poUploadDragDropComponent'], 'focus');

        component.focus();

        expect(component['poUploadDragDropComponent'].focus).toHaveBeenCalled();
      });

      it('should`t call `poUploadDragDropComponent.focus` if `disabled`', () => {
        component.disabled = true;
        spyOnProperty(component, 'displayDragDrop').and.returnValue(true);

        fixture.detectChanges();
        const spy = spyOn(component['poUploadDragDropComponent'], 'focus');

        component.focus();

        expect(spy).not.toHaveBeenCalled();
      });

      it('should`t call `poUploadDragDropComponent.focus` if `displayDragDrop` is false ', () => {
        component.disabled = false;
        component['uploadButton'] = undefined;
        Object.defineProperty(component, 'poUploadDragDropComponent', {
          value: <any>{
            focus: () => {}
          },
          configurable: true
        });
        spyOnProperty(component, 'displayDragDrop').and.returnValue(false);

        const spy = spyOn(component['poUploadDragDropComponent'], 'focus');

        component.focus();

        expect(spy).not.toHaveBeenCalled();
      });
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

    it('onFileChangeDragDrop: should call `updateFiles` with files.', () => {
      const files = 'teste';

      spyOn(component, <any>'updateFiles');

      component.onFileChangeDragDrop(files);

      expect(component['updateFiles']).toHaveBeenCalledWith(files);
    });

    describe('onKeyDown:', () => {
      beforeEach(() => {
        component.uploadButton = {
          buttonElement: {
            nativeElement: document.createElement('button')
          }
        } as PoButtonComponent;
      });

      it('should emit event when field is focused', () => {
        const fakeEvent = new KeyboardEvent('keydown', { key: 'Enter' });
        spyOn(component.keydown, 'emit');
        spyOnProperty(document, 'activeElement', 'get').and.returnValue(
          component.uploadButton.buttonElement.nativeElement
        );

        component.onKeyDown(fakeEvent);

        expect(component.keydown.emit).toHaveBeenCalledWith(fakeEvent);
      });

      it('should not emit event when field is not focused', () => {
        const fakeEvent = new KeyboardEvent('keydown', { key: 'Enter' });
        spyOn(component.keydown, 'emit');
        spyOnProperty(document, 'activeElement', 'get').and.returnValue(document.createElement('div'));
        component.onKeyDown(fakeEvent);

        expect(component.keydown.emit).not.toHaveBeenCalled();
      });
    });

    describe('open and close modal:', () => {
      beforeEach(() => {
        component.modalComponent = {
          open: () => {},
          close: () => {}
        } as any;
      });

      it('closeModal: should call modalComponent.close and reset modalImageUrl', () => {
        const spyClose = spyOn(component.modalComponent, 'close');
        component['modalImageUrl'] = 'some-url';

        component.closeModal();

        expect(spyClose).toHaveBeenCalled();
        expect(component['modalImageUrl']).toBe('');
      });

      it('openModal: should not open modal if keydown code is not Enter or Space', () => {
        const file = { thumbnailUrl: 'url.jpg' } as any;
        const spyOpen = spyOn(component.modalComponent, 'open');
        const spyEmit = spyOn(component.onOpenModalPreview, 'emit');

        const event = new KeyboardEvent('keydown', { code: 'Escape' });
        component.openModal(file, event);

        expect(spyOpen).not.toHaveBeenCalled();
        expect(spyEmit).not.toHaveBeenCalled();
      });

      it('openModal: should not open modal if file is undefined', () => {
        const spyOpen = spyOn(component.modalComponent, 'open');
        component.openModal(undefined);
        expect(spyOpen).not.toHaveBeenCalled();
      });

      it('openModal: should not open modal if file has no thumbnailUrl', () => {
        const file = {} as any;
        const spyOpen = spyOn(component.modalComponent, 'open');
        component.openModal(file);
        expect(spyOpen).not.toHaveBeenCalled();
      });

      it('openModal: should not open modal if file has errorMessage', () => {
        const file = { thumbnailUrl: 'url.jpg', errorMessage: 'error' } as any;
        const spyOpen = spyOn(component.modalComponent, 'open');
        component.openModal(file);
        expect(spyOpen).not.toHaveBeenCalled();
      });

      it('openModal: should open modal, set modalImageUrl and emit event when valid file', () => {
        const file = { thumbnailUrl: 'url.jpg' } as any;
        const spyOpen = spyOn(component.modalComponent, 'open');
        const spyEmit = spyOn(component.onOpenModalPreview, 'emit');

        component.openModal(file);

        expect(spyOpen).toHaveBeenCalled();
        expect(component['modalImageUrl']).toBe('url.jpg');
        expect(spyEmit).toHaveBeenCalledWith(file);
      });
    });

    it('removeFile: should be remove file from currentFiles', () => {
      const fakeThis = {
        currentFiles: [file],
        updateModel: files => {}
      };

      spyOn(fakeThis, 'updateModel');

      component.removeFile.call(fakeThis, file);

      expect(fakeThis.currentFiles.length).toBeFalsy();
      expect(fakeThis.updateModel).toHaveBeenCalledWith([]);
    });

    it('selectFiles: should click on input and set `calledByCleanInputValue` to false', () => {
      const calledByCleanInputValue = 'calledByCleanInputValue';
      component['onModelTouched'] = () => {};
      spyOn(component, <any>'onModelTouched');

      component[calledByCleanInputValue] = true;
      component.selectFiles();

      expect(component['onModelTouched']).toHaveBeenCalled();
      expect(component.selectFiles).toBeTruthy();
      expect(component[calledByCleanInputValue]).toBeFalsy();
    });

    it('selectFiles: shouldn´t throw error if onModelTouched is falsy', () => {
      component['onModelTouched'] = null;

      const fnError = () => component.selectFiles();

      expect(fnError).not.toThrow();
    });

    it('sendFiles: should call `uploadFiles` if currentFile is true.', () => {
      component.currentFiles = [fileMock];
      const uploadFiles = spyOn(component, <any>'uploadFiles');

      component.sendFiles();

      expect(uploadFiles).toHaveBeenCalled();
    });

    it('sendFiles: shouldn`t call `uploadFiles` if currentFile is false.', () => {
      component.currentFiles = undefined;
      const uploadFiles = spyOn(component, <any>'uploadFiles');

      component.sendFiles();

      expect(component.currentFiles).toBe(undefined);
      expect(uploadFiles).not.toHaveBeenCalled();
    });

    it('sendFiles: shouldn`t call `uploadFiles` if currentFile is null.', () => {
      component.currentFiles = [];
      const uploadFiles = spyOn(component, <any>'uploadFiles');

      component.sendFiles();

      expect(component.currentFiles).toEqual([]);
      expect(uploadFiles).not.toHaveBeenCalled();
    });

    it('hasAnyFileUploading: should be check has any file uploading', () => {
      file.status = PoUploadStatus.Uploading;

      const hasFileUploading = component.hasAnyFileUploading([file]);
      expect(hasFileUploading).toBeTruthy();
    });

    it('stopUpload: should be call `removeFile` when `autoUpload` is true', () => {
      const fakeThis = {
        autoUpload: true,
        uploadService: {
          stopRequestByFile: function (fileParam, callBack) {
            callBack();
          }
        },
        cd: {
          markForCheck: () => {}
        },
        removeFile: function () {},
        stopUploadHandler: function () {}
      };

      spyOn(fakeThis, 'removeFile');

      component.stopUpload.call(fakeThis, file, 0);

      expect(fakeThis.removeFile).toHaveBeenCalled();
    });

    it('stopUpload: should be call `stopUploadHandler` when `autoUpload` is false', () => {
      const fakeThis = {
        autoUpload: false,
        uploadService: {
          stopRequestByFile: function (fileParam, callBack) {
            callBack();
          }
        },
        cd: {
          markForCheck: () => {}
        },
        removeFile: function () {},
        stopUploadHandler: function () {}
      };

      spyOn(fakeThis, 'stopUploadHandler');

      component.stopUpload.call(fakeThis, file, 0);

      expect(fakeThis.stopUploadHandler).toHaveBeenCalled();
    });

    it('stopUploadHandler: should set `file.status` to equal `PoUploadStatus.None`.', () => {
      const localFile: any = { name: 'filename.jpg' };

      component['stopUploadHandler'](localFile);

      expect(localFile.status).toBe(PoUploadStatus.None);
      expect(localFile.percent).toBe(0);
    });

    it('trackByFn: should return uid', () => {
      const uid = '12';

      const localFile: any = { name: 'filename.jpg', uid };

      expect(component.trackByFn(undefined, localFile)).toBe(uid);
    });

    describe('uploadFiles:', () => {
      it('should execute file change with auto upload', () => {
        const files = [file.rawFile];

        // Mock da função que é criada ao utilizar ngmodel para atualizar o mesmo.
        component.onModelChange = param => {};
        component.uploadFiles = param => {};
        component.autoUpload = true;

        const event = {
          target: {
            files
          }
        };
        spyOn(component, <any>'cleanInputValue');

        component.onFileChange(event);

        expect(component.currentFiles.length).toBeTruthy();
        expect(component['cleanInputValue']).toHaveBeenCalled();
      });

      describe('uploadFiles', () => {
        it('uploadFiles: should return if files lenght is 0', () => {
          component['uploadService'] = { upload: () => {} } as any;
          const detectChangesSpy = spyOn(component['cd'], 'detectChanges');

          component['uploadFiles']([]);

          expect(detectChangesSpy).not.toHaveBeenCalled();
        });

        it('uploadFiles: should call uploadingHandler when progress callback is triggered', () => {
          const mockFile: any = { uid: 1, status: PoUploadStatus.None };
          const mockFiles = [mockFile];

          const spyUpload = spyOn(component['uploadService'], 'upload').and.callFake(
            (url, files, headers, onUpload, onProgress, onSuccess, onError) => {
              onProgress(mockFile, 75);
            }
          );

          const spyUploadingHandler = spyOn(component as any, 'uploadingHandler');

          component['uploadFiles'](mockFiles);

          expect(spyUpload).toHaveBeenCalled();
          expect(spyUploadingHandler).toHaveBeenCalledWith(mockFile, 75);
        });

        it('should call responseHandler, emit onSuccess, and hide done content after 500ms on success', fakeAsync(() => {
          const mockFile = {
            uid: '1',
            status: PoUploadStatus.Uploading,
            name: '',
            rawFile: {} as any,
            extension: '',
            size: 1000,
            hideDoneContent: false
          };
          const eventResponse = { success: true };

          component.url = 'fake-url';
          component.headers = {};
          component.currentFiles = [{ uid: '1', hideDoneContent: false } as any];

          const responseHandlerSpy = spyOn(component, <any>'responseHandler');
          const detectChangesSpy = spyOn(component['cd'], 'detectChanges');
          const emitSuccessSpy = spyOn(component.onSuccess, 'emit');

          const uploadSpy = spyOn(component['uploadService'], 'upload').and.callFake(
            (url, files, headers, onUpload, onProgress, onSuccess, onError) => {
              onSuccess(mockFile as any, eventResponse);
            }
          );

          component.uploadFiles([mockFile as any]);

          expect(uploadSpy).toHaveBeenCalled();
          expect(responseHandlerSpy).toHaveBeenCalledWith(mockFile, PoUploadStatus.Uploaded);
          expect(emitSuccessSpy).toHaveBeenCalledWith(eventResponse);

          tick(500);

          expect(detectChangesSpy).toHaveBeenCalled();
        }));
      });

      it('should call responseHandler function when upload files', () => {
        const fakeThis = {
          uploadService: {
            upload: function (url, filez, headers, tUpload, uploadCallback, successCallback, errorCallback) {
              return errorCallback(file, 100);
            }
          },
          responseHandler: function () {},
          onError: new EventEmitter<any>()
        };
        spyOn(fakeThis, 'responseHandler');

        component.uploadFiles.call(fakeThis, [file]);

        expect(fakeThis.responseHandler).toHaveBeenCalled();
      });
    });

    it(`onFileChange: should execute file change without auto upload and not call 'event.preventDefault' and
    call 'updateFiles'`, () => {
      const files = [file.rawFile];

      // Mock da função que é criada ao utilizar ngmodel para atualizar o mesmo.
      component.onModelChange = param => {};

      const event = {
        target: {
          files
        },
        preventDefault: () => {}
      };

      spyOn(event, 'preventDefault');
      spyOn(component, <any>'cleanInputValue');
      spyOn(component, <any>'updateFiles').and.callThrough();

      component.onFileChange(event);

      expect(component.currentFiles.length).toBeTruthy();
      expect(component['cleanInputValue']).toHaveBeenCalled();
      expect(component['calledByCleanInputValue']).toBeFalsy();
      expect(event.preventDefault).not.toHaveBeenCalled();
      expect(component['updateFiles']).toHaveBeenCalled();
    });

    it('onFileChange: shoud call `event.preventDefault` when `calledByCleanInputValue` is true', () => {
      component['calledByCleanInputValue'] = true;
      const event = {
        target: {
          files: []
        },
        preventDefault: () => {}
      };

      spyOn(event, 'preventDefault');
      spyOn(component, <any>'cleanInputValue');

      component.onFileChange(event);

      expect(event.preventDefault).toHaveBeenCalled();
      expect(component['cleanInputValue']).not.toHaveBeenCalled();
      expect(component['calledByCleanInputValue']).toBeFalsy();
    });

    it('cleanInputValue: should set input value to whitespace and set `calledByCleanInputValue` to true', () => {
      spyOn(component['cd'], <any>'detectChanges');
      const calledByCleanInputValue = 'calledByCleanInputValue';

      component[calledByCleanInputValue] = false;
      component['cleanInputValue']();

      expect(component['inputFile'].nativeElement.value).toBe('');
      expect(component[calledByCleanInputValue]).toBeTruthy();
      expect(component['cd'].detectChanges).toHaveBeenCalled();
    });

    it('updateFiles: should call `parseFiles` with `files` and `updateModel` with `currentFiles`', () => {
      const files = ['fileMock'];

      spyOn(component, <any>'parseFiles').and.returnValue(files);
      spyOn(component, <any>'updateModel');

      component['updateFiles'](files);

      expect(component['parseFiles']).toHaveBeenCalledWith(<any>files);
      expect(component['updateModel']).toHaveBeenCalledWith(<any>files);
    });

    it('updateFiles: should call `uploadFiles` with files if `autoUpload` is `true`', () => {
      const files = ['fileMock'];
      component.autoUpload = true;

      spyOn(component, <any>'parseFiles').and.returnValue(files);
      spyOn(component, <any>'uploadFiles');
      spyOn(component, <any>'updateModel');

      component['updateFiles'](files);

      expect(component['uploadFiles']).toHaveBeenCalledWith(<any>files);
      expect(component['updateModel']).toHaveBeenCalled();
    });

    it('updateFiles: shouldn`t call `uploadFiles` with files if `autoUpload` is `false`', () => {
      const files = ['fileMock'];
      component.autoUpload = false;

      spyOn(component, <any>'parseFiles').and.returnValue(files);
      spyOn(component, <any>'uploadFiles');
      spyOn(component, <any>'updateModel');

      component['updateFiles'](files);

      expect(component['uploadFiles']).not.toHaveBeenCalled();
      expect(component['updateModel']).toHaveBeenCalled();
    });

    it('sendFeedback: should call `setPipeArguments` if `sizeNotAllowed`', () => {
      component['sizeNotAllowed'] = 1;
      component.fileRestrictions = {
        minFileSize: 0,
        maxFiles: 2,
        maxFileSize: 31457,
        allowedExtensions: ['.png', '.zip']
      };
      const expectedValueSizeNotAllowed = 1;
      const expectedValueMinFileSize = '0';
      const expectedValueMaxFileSize = '30.72 KB';
      const literalAttr = 'invalidSize';

      spyOn(component, <any>'setPipeArguments');

      component['sendFeedback']();

      expect(component['setPipeArguments']).toHaveBeenCalledWith(
        literalAttr,
        [expectedValueSizeNotAllowed, expectedValueMinFileSize, expectedValueMaxFileSize],
        undefined
      );
    });

    it('sendFeedback: should call `setPipeArguments` if `extensionNotAllowed`', () => {
      component['extensionNotAllowed'] = 1;
      component.fileRestrictions = {
        minFileSize: 1,
        maxFiles: 2,
        maxFileSize: 31457,
        allowedExtensions: ['.png', '.zip']
      };
      const expectedValueExtensionNotAllowed = 1;
      const expectedValueAllowedExtensionsFormatted = '.PNG, .ZIP';
      const literalAttr = 'invalidFormat';

      spyOn(component, <any>'setPipeArguments');

      component['sendFeedback']();

      expect(component['setPipeArguments']).toHaveBeenCalledWith(
        literalAttr,
        [expectedValueExtensionNotAllowed, expectedValueAllowedExtensionsFormatted],
        undefined
      );
    });

    it('sendFeedback: should call `setPipeArguments` if `quantityNotAllowed`', () => {
      component['quantityNotAllowed'] = 1;
      component.fileRestrictions = {
        minFileSize: 1,
        maxFiles: 2,
        maxFileSize: 31457,
        allowedExtensions: ['.png', '.zip']
      };
      const literalAttr = 'invalidAmount';
      const expectedValueQuantityNotAllowed = 1;

      spyOn(component, <any>'setPipeArguments');

      component['sendFeedback']();
      expect(component['setPipeArguments']).toHaveBeenCalledWith(literalAttr, [expectedValueQuantityNotAllowed]);
    });

    it('sendFeedback: should call `setPipeArguments` if `quantityNotAllowed`, `extensionNotAllowed ` and `sizeNotAllowed `', () => {
      component['quantityNotAllowed'] = 1;
      component.fileRestrictions = {
        minFileSize: 1,
        maxFiles: 2,
        maxFileSize: 31457,
        allowedExtensions: ['.png', '.zip']
      };

      spyOn(component, <any>'setPipeArguments');

      component['sendFeedback']({ sizeNotAllowed: 1, extensionNotAllowed: 1, quantityNotAllowed: 1 });
      expect(component['setPipeArguments']).toHaveBeenCalled();
    });

    it('setPipeArguments: should call `notification.information`', () => {
      const arg = 'invalidAmount';
      const literalAttr = 'invalidAmount';

      Object.defineProperty(component, 'notification', {
        value: {
          information: () => {}
        } as any
      });

      spyOn(component['notification'], 'information').and.callThrough();
      const file = { uui: 1234, errorMessage: '' };
      component['setPipeArguments'](literalAttr, arg, file);

      expect(component['notification'].information).toHaveBeenCalled();
    });

    it('setPipeArguments: should call `i18nPipe.transform`', () => {
      const arg = '';
      const literalAttr = '';

      spyOn(component['i18nPipe'], 'transform').and.callThrough();

      component['setPipeArguments'](literalAttr, arg);

      expect(component['i18nPipe'].transform).toHaveBeenCalled();
    });

    describe('actionIsDisabled', () => {
      it('should call action.disabled function and return its result when it is a function', () => {
        const disabledFn = jasmine.createSpy().and.returnValue(true);
        const action = { disabled: disabledFn };

        const result = component['actionIsDisabled'](action);

        expect(disabledFn).toHaveBeenCalledWith(action);
        expect(result).toBeTrue();
      });

      it('should return action.disabled when it is not a function', () => {
        const action = { disabled: false };

        const result = component['actionIsDisabled'](action);

        expect(result).toBeFalse();
      });
    });

    it('uploadingHandler: should set file.status and file.percent with respectives params', () => {
      const localFile: any = { name: 'filename.jpg', size: 1234 };
      const percent = 30;

      component['uploadingHandler'](localFile, percent);

      expect(localFile.status).toEqual(PoUploadStatus.Uploading);
      expect(localFile.percent).toBe(percent);
    });

    it('responseHandler: should set file.percent with 100 and assign status param to file.status', () => {
      const testFile: any = { name: 'filename.jpg' };

      component['responseHandler'](testFile, PoUploadStatus.Error);

      expect(testFile.status).toEqual(PoUploadStatus.Error);
      expect(testFile.percent).toBe(100);
    });

    it('showTooltipText: should show tooltip only when content overflows', () => {
      const event: any = {
        target: document.createElement('div')
      };

      const element = event.target as HTMLElement;

      // Simula overflow
      Object.defineProperty(element, 'scrollWidth', { value: 150, configurable: true });
      Object.defineProperty(element, 'offsetWidth', { value: 100, configurable: true });

      component['showTooltipText'](event, 'Long Title');
      expect(component['tooltipTitle']).toBe('Long Title');

      // Simula conteúdo sem overflow
      Object.defineProperty(element, 'scrollWidth', { value: 80, configurable: true });
      Object.defineProperty(element, 'offsetWidth', { value: 100, configurable: true });

      component['showTooltipText'](event, '');
      expect(component['tooltipTitle']).toBeUndefined();
    });

    describe('isActionVisible', () => {
      it('should return false if action is undefined', () => {
        expect(component['isActionVisible'](undefined)).toBeFalse();
      });

      it('should return false if action has no label and no icon', () => {
        const action = {};
        expect(component['isActionVisible'](action)).toBeFalse();
      });

      it('should return true if visible is undefined', () => {
        const action = { label: 'Action' };
        expect(component['isActionVisible'](action)).toBeTrue();
      });

      it('should return result of visible() if visible is a function', () => {
        const visibleFn = jasmine.createSpy().and.returnValue(true);
        const action = { label: 'Action', visible: visibleFn };
        expect(component['isActionVisible'](action)).toBeTrue();
        expect(visibleFn).toHaveBeenCalled();
      });

      it('should return boolean value of visible if it is not a function', () => {
        const action = { label: 'Action', visible: 0 };
        expect(component['isActionVisible'](action)).toBeFalse();
      });
    });

    describe('onImageError', () => {
      it('should set file.imageError to true', () => {
        const file: any = { imageError: false };
        component['onImageError'](file);
        expect(file.imageError).toBeTrue();
      });
    });

    it('updateModel: should call onModelChange with cleanFiles', () => {
      component['onModelChange'] = files => {};

      const cleanFile = {
        name: 'filename.jpg',
        size: 123,
        extension: '.jpg'
      };

      const dirtyFile = {
        ...cleanFile,
        percent: 50,
        displayName: 'filename.jpg - 1kb'
      };

      const currentFiles: any = [dirtyFile];

      const spyOnModelChange = spyOn(component, 'onModelChange');

      component['updateModel'](currentFiles);

      expect(spyOnModelChange).toHaveBeenCalledWith([cleanFile]);
    });

    it('updateModel: should call ngModelChange.emit with cleanFiles if onModelChange is undefined', () => {
      const fn: any = { emit: () => {} };

      component['onModelChange'] = undefined;
      component['ngModelChange'] = fn;

      const cleanFile = {
        name: 'filename.jpg',
        size: 123,
        extension: '.jpg'
      };

      const dirtyFile = {
        ...cleanFile,
        percent: 50,
        displayName: 'filename.jpg - 1kb'
      };

      const currentFiles: any = [dirtyFile];

      const spyNgModelChange = spyOn(component.ngModelChange, 'emit');

      component['updateModel'](currentFiles);

      expect(spyNgModelChange).toHaveBeenCalledWith([cleanFile]);
    });

    it('cancel: should call stopUpload with file if file.status is Uploading', () => {
      const localFile: any = { name: 'filename.jpg', status: PoUploadStatus.Uploading };

      const spyRemoveFile = spyOn(component, 'removeFile');
      const spyStopUpload = spyOn(component, 'stopUpload');

      component.cancel(localFile);

      expect(spyStopUpload).toHaveBeenCalledWith(localFile);
      expect(spyRemoveFile).not.toHaveBeenCalled();
    });

    it('cancel: should call removeFile with file if file.status isn´t Uploading', () => {
      const localFile: any = { name: 'filename.jpg' };

      const spyStopUpload = spyOn(component, 'stopUpload');
      const spyRemoveFile = spyOn(component, 'removeFile');

      component.cancel(localFile);

      expect(spyRemoveFile).toHaveBeenCalledWith(localFile);
      expect(spyStopUpload).not.toHaveBeenCalled();
    });

    it('cancel: should not call removeFile or stopUpload if disabledRemoveFile is true', () => {
      const localFile: any = { name: 'filename.jpg', status: PoUploadStatus.Uploaded };
      component.disabledRemoveFile = true;

      const spyStopUpload = spyOn(component, 'stopUpload');
      const spyRemoveFile = spyOn(component, 'removeFile');

      component.cancel(localFile);

      expect(spyStopUpload).not.toHaveBeenCalled();
      expect(spyRemoveFile).not.toHaveBeenCalled();
    });

    it('cancel: should not call removeFile or stopUpload if keydown is not Enter or Space', () => {
      const localFile: any = { name: 'filename.jpg', status: PoUploadStatus.Uploaded };
      const event = new KeyboardEvent('keydown', { code: 'Escape' });

      const spyStopUpload = spyOn(component, 'stopUpload');
      const spyRemoveFile = spyOn(component, 'removeFile');

      component.cancel(localFile, event);

      expect(spyStopUpload).not.toHaveBeenCalled();
      expect(spyRemoveFile).not.toHaveBeenCalled();
    });

    it('cancel: should emit onCancel if file.status is not Uploaded', () => {
      const localFile: any = { name: 'filename.jpg', status: PoUploadStatus.Error };
      const spyEmitCancel = spyOn(component.onCancel, 'emit');
      const spyEmitRemove = spyOn(component.onRemove, 'emit');
      const spyRemoveFile = spyOn(component, 'removeFile');

      component.cancel(localFile);

      expect(spyRemoveFile).toHaveBeenCalledWith(localFile);
      expect(spyEmitCancel).toHaveBeenCalledWith(localFile);
      expect(spyEmitRemove).not.toHaveBeenCalled();
    });

    it('cancel: should emit onRemove if file.status is Uploaded', () => {
      const localFile: any = { name: 'filename.jpg', status: PoUploadStatus.Uploaded };
      const spyEmitCancel = spyOn(component.onCancel, 'emit');
      const spyEmitRemove = spyOn(component.onRemove, 'emit');
      const spyRemoveFile = spyOn(component, 'removeFile');

      component.cancel(localFile);

      expect(spyRemoveFile).toHaveBeenCalledWith(localFile);
      expect(spyEmitRemove).toHaveBeenCalledWith(localFile);
      expect(spyEmitCancel).not.toHaveBeenCalled();
    });

    it('isAllowCancelEvent: should return true if `status` is different than Uploaded', () => {
      const fileStatus = PoUploadStatus.Error;

      expect(component.isAllowCancelEvent(fileStatus)).toBe(true);
    });

    it('isAllowCancelEvent: should return false if `status` is Uploaded', () => {
      const fileStatus = PoUploadStatus.Uploaded;

      expect(component.isAllowCancelEvent(fileStatus)).toBe(false);
    });

    it(`setDirectoryAttribute: should call 'setAttribute' if canHandleDirectory is true`, () => {
      const canHandleDirectory = true;

      spyOn(component.renderer, <any>'setAttribute');

      component.setDirectoryAttribute(canHandleDirectory);

      expect(component.renderer.setAttribute).toHaveBeenCalledTimes(1);
    });

    it(`setDirectoryAttribute: should call 'removeAttribute' if 'canHandleDirectory' is false`, () => {
      component.canHandleDirectory = false;

      spyOn(component.renderer, <any>'removeAttribute');

      component.setDirectoryAttribute(component.canHandleDirectory);

      expect(component.renderer.removeAttribute).toHaveBeenCalledWith(
        component['inputFile'].nativeElement,
        'webkitdirectory'
      );
      expect(component.renderer.removeAttribute).toHaveBeenCalledTimes(1);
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

      it('setHelper should access this.additionalHelp when isAdditionalHelpEventTriggered returns true', () => {
        spyOn(component as any, 'poHelperComponent').and.returnValue({});
        spyOn(component as any, 'isAdditionalHelpEventTriggered').and.returnValue(true);

        const original = (component as any).additionalHelp;
        let accessed = false;
        Object.defineProperty(component as any, 'additionalHelp', {
          get: () => {
            accessed = true;
            return original;
          },
          configurable: true
        });

        (component as any).setHelper('label', 'tooltip');

        expect((component as any).poHelperComponent).toHaveBeenCalled();
        expect(accessed).toBeTrue();

        Object.defineProperty(component as any, 'additionalHelp', {
          value: original,
          writable: true,
          configurable: true
        });
      });

      it('setHelper should not access this.additionalHelp when isAdditionalHelpEventTriggered returns false', () => {
        spyOn(component as any, 'poHelperComponent').and.returnValue({});
        spyOn(component as any, 'isAdditionalHelpEventTriggered').and.returnValue(false);

        const original = (component as any).additionalHelp;
        let accessed = false;

        Object.defineProperty(component as any, 'additionalHelp', {
          get: () => {
            accessed = true;
            return original;
          },
          configurable: true
        });

        (component as any).setHelper('label', 'tooltip');

        expect((component as any).poHelperComponent).toHaveBeenCalled();
        expect(accessed).toBeFalse();

        Object.defineProperty(component as any, 'additionalHelp', {
          value: original,
          writable: true,
          configurable: true
        });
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

    it('customClick: should emit customActionClick with the provided file if customAction is defined', () => {
      const mockFile = { name: 'mock-file.txt' } as PoUploadFile;
      component.customAction = { label: 'Download', icon: 'an-download' };

      spyOn(component.customActionClick, 'emit');

      component.customClick(mockFile);

      expect(component.customActionClick.emit).toHaveBeenCalledWith(mockFile);
    });

    it('customClick: should not emit customActionClick if customAction is undefined', () => {
      const mockFile = { name: 'mock-file.txt' } as PoUploadFile;
      component.customAction = undefined;

      spyOn(component.customActionClick, 'emit');

      component.customClick(mockFile);

      expect(component.customActionClick.emit).not.toHaveBeenCalled();
    });
  });

  describe('Templates:', () => {
    it('should show select files button if `p-hide-select-button` is false', () => {
      component.hideSelectButton = false;

      fixture.detectChanges();

      expect(fixture.debugElement.nativeElement.querySelector('.po-upload-button')).toBeTruthy();
    });

    it('should hide select files button if `p-hide-select-button` is true', () => {
      component.hideSelectButton = true;

      fixture.detectChanges();

      expect(fixture.debugElement.nativeElement.querySelector('.po-upload-button')).toBeFalsy();
    });

    it('shouldn´t show send files button if `displaySendButton` returns false', () => {
      spyOnProperty(component, 'displaySendButton').and.returnValue(false);

      fixture.detectChanges();

      expect(fixture.debugElement.nativeElement.querySelector('.po-button-primary')).toBeFalsy();
    });

    it('should show `po-upload-drag-drop` and doesn`t show upload button if `displayDragDrop` return true', () => {
      spyOnProperty(component, 'displayDragDrop').and.returnValue(true);

      fixture.detectChanges();

      expect(fixture.debugElement.nativeElement.querySelector('po-upload-drag-drop')).toBeTruthy();
      expect(fixture.debugElement.nativeElement.querySelector('.po-upload-button')).toBeNull();
    });

    it('shouldn`t show `po-upload-drag-drop` and show upload button if `displayDragDrop` return false', () => {
      spyOnProperty(component, 'displayDragDrop').and.returnValue(false);

      fixture.detectChanges();

      expect(fixture.debugElement.nativeElement.querySelector('po-upload-drag-drop')).toBeNull();
      expect(fixture.debugElement.nativeElement.querySelector('.po-upload-button')).toBeTruthy();
    });

    it('should find `po-upload-progress-container` if currentFiles is greater than 0', () => {
      component.currentFiles = [file];

      fixture.detectChanges();

      expect(fixture.debugElement.nativeElement.querySelector('.po-upload-progress-container')).toBeTruthy();
    });

    it('shouldn`t find `po-upload-progress-container` if currentFiles is 0', () => {
      component.currentFiles = [];

      fixture.detectChanges();

      expect(fixture.debugElement.nativeElement.querySelector('.po-upload-progress-container')).toBeNull();
    });

    it('shouldn`t add `po-upload-progress-container-area` class if `hasMoreThanFourItems` is false', () => {
      component.currentFiles = [file];
      spyOnProperty(component, 'hasMoreThanFourItems').and.returnValue(false);

      fixture.detectChanges();

      expect(fixture.debugElement.nativeElement.querySelector('.po-upload-progress-container-area')).toBeFalsy();
    });

    it('should fix the height of `po-container` to `auto` if `hasMoreThanFourItems` is false', () => {
      component.currentFiles = [file];
      spyOnProperty(component, 'hasMoreThanFourItems').and.returnValue(false);

      fixture.detectChanges();

      expect(fixture.debugElement.nativeElement.querySelector('.po-container-content').style.height).toBe('auto');
    });
  });
});

describe('PoUploadComponent: line breaks in `p-help`, `p-helper` and `p-additional-help-tooltip`', () => {
  let component: PoUploadComponent;
  let fixture: ComponentFixture<PoUploadComponent>;
  let nativeElement: HTMLElement;

  const maliciousContent =
    '<script>alert(1)</script><img src=x onerror=alert(1)><br onclick=alert(1)><a href="javascript:alert(1)">l</a>';

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PoButtonModule, PoContainerModule, PoProgressModule, PoServicesModule, PoHelperModule],
      declarations: [
        PoUploadComponent,
        PoFieldContainerComponent,
        PoFieldContainerBottomComponent,
        PoUploadDragDropAreaOverlayComponent,
        PoUploadDragDropAreaComponent,
        PoUploadDragDropComponent,
        PoUploadDragDropDirective,
        PoUploadFileRestrictionsComponent
      ],
      providers: [HttpClient, HttpHandler, PoNotificationService, PoUploadService, PoLanguageService],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();

    fixture = TestBed.createComponent(PoUploadComponent);
    component = fixture.componentInstance;
    nativeElement = fixture.nativeElement;
  });

  const helpSpan = () => nativeElement.querySelector('.po-field-container-bottom-help-text span');
  const helperContent = () => nativeElement.querySelector('.po-helper-content-text');

  it('should render each `p-help` excerpt in its own line for \\n and <br> variants (CA 1)', () => {
    component.help = 'Linha 1\nLinha 2<br>Linha 3<br/>Linha 4<br />Linha 5<BR>Linha 6';
    fixture.detectChanges();

    expect(helpSpan().querySelectorAll('br').length).toBe(5);
    expect(helpSpan().textContent).not.toContain('<');
    expect(helpSpan().textContent.replace(/\s+/g, '')).toBe('Linha1Linha2Linha3Linha4Linha5Linha6');
  });

  it('should render a blank line for consecutive breaks in `p-help` (CA 3)', () => {
    component.help = 'A\n\nB<br><br>C';
    fixture.detectChanges();

    expect(helpSpan().querySelectorAll('br').length).toBe(4);
  });

  it('should show other tags of `p-help` as text and create no elements (CA 4)', () => {
    component.help = maliciousContent;
    fixture.detectChanges();

    expect(helpSpan().children.length).toBe(0);
    expect(helpSpan().textContent).toContain(maliciousContent);
  });

  it('should render breaks in `p-helper` content (CA 2 and 3)', () => {
    component.label = 'Upload';
    fixture.componentRef.setInput('p-helper', { content: 'A\nB<br>C<br><br>D', type: 'help' });
    fixture.detectChanges();

    expect(helperContent().querySelectorAll('br').length).toBe(4);
    expect(helperContent().textContent.replace(/\s+/g, ' ')).toBe('A B C D');
  });

  it('should render breaks in `p-additional-help-tooltip` (CA 2)', () => {
    component.label = 'Upload';
    component.additionalHelpTooltip = 'A\nB<br>C';
    fixture.detectChanges();

    expect(helperContent().querySelectorAll('br').length).toBe(2);
    expect(helperContent().textContent.replace(/\s+/g, ' ')).toBe('A B C');
  });

  it('should keep only text, breaks and b/i/u formatting in `p-helper` content (CA 5 and 7)', () => {
    component.label = 'Upload';
    fixture.componentRef.setInput('p-helper', { content: `${maliciousContent}<b>b</b><i>i</i><u>u</u>`, type: 'help' });
    fixture.detectChanges();

    expect(helperContent().querySelector('script, img, a, br')).toBeNull();
    expect(helperContent().querySelectorAll('.po-text-bold, .po-text-italic, .po-text-underline').length).toBe(3);
  });
});
