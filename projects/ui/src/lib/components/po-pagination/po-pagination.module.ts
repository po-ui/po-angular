import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { PoPaginationComponent } from './po-pagination.component';

/**
 * @description
 *
 * Módulo do componente po-pagination.
 */
@NgModule({
  imports: [CommonModule],
  declarations: [PoPaginationComponent],
  exports: [PoPaginationComponent]
})
export class PoPaginationModule {}
