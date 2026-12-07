import { Component } from '@angular/core';

import { PoHelperOptions } from '@po-ui/ng-components';

@Component({
  selector: 'sample-po-upload-import',
  templateUrl: 'sample-po-upload-import.component.html',
  standalone: false
})
export class SamplePoUploadImportComponent {
  readonly help: string = 'Accepted format: CSV\nSeparator: semicolon (;)\n\nExample: 0101;Head office;SP';

  readonly helper: PoHelperOptions = {
    title: 'File layout',
    content:
      '<b>Columns</b><br>Branch: branch code<br>Name: branch name<br>UF: state abbreviation<br><br><i>Header line is optional.</i>',
    type: 'help'
  };
}
