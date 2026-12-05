import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PoPaginationBaseComponent } from './po-pagination-base.component';

/**
 * @docsExtends PoPaginationBaseComponent
 *
 * @example
 *
 * <example name="po-pagination-basic" title="PO Pagination Basic">
 *  <file name="sample-po-pagination-basic/sample-po-pagination-basic.component.html"> </file>
 *  <file name="sample-po-pagination-basic/sample-po-pagination-basic.component.ts"> </file>
 * </example>
 *
 * <example name="po-pagination-labs" title="PO Pagination Labs">
 *  <file name="sample-po-pagination-labs/sample-po-pagination-labs.component.html"> </file>
 *  <file name="sample-po-pagination-labs/sample-po-pagination-labs.component.ts"> </file>
 * </example>
 */
@Component({
  selector: 'po-pagination',
  templateUrl: './po-pagination.component.html',
  styleUrls: ['./po-pagination.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class PoPaginationComponent extends PoPaginationBaseComponent {
  /**
   * Solicita navegação para uma página específica emitindo o evento p-page-change.
   * Não altera diretamente o currentPage, respeitando o padrão de componente controlado.
   */
  goToPage(page: number): void {
    if (this.disabled || this.totalItems === 0) {
      return;
    }

    const targetPage = Math.min(Math.max(1, page), this.totalPages);

    if (targetPage === this.effectiveCurrentPage) {
      return;
    }

    this.pageChange.emit(targetPage);
  }

  /**
   * Navega para a primeira página.
   */
  goToFirst(): void {
    if (!this.isPreviousDisabled) {
      this.goToPage(1);
    }
  }

  /**
   * Navega para a página anterior.
   */
  goToPrevious(): void {
    if (!this.isPreviousDisabled) {
      this.goToPage(this.effectiveCurrentPage - 1);
    }
  }

  /**
   * Navega para a próxima página.
   */
  goToNext(): void {
    if (!this.isNextDisabled) {
      this.goToPage(this.effectiveCurrentPage + 1);
    }
  }

  /**
   * Navega para a última página.
   */
  goToLast(): void {
    if (!this.isNextDisabled) {
      this.goToPage(this.totalPages);
    }
  }

  /**
   * Manipula a seleção de uma nova quantidade de registros por página.
   * Emite o evento p-page-size-change sem alterar diretamente o pageSize,
   * permitindo que o componente pai controle a redefinição de estado.
   */
  onPageSizeSelect(event: Event): void {
    const target = event.target as HTMLSelectElement | null;
    if (!target) {
      return;
    }

    const newSize = parseInt(target.value, 10);
    if (!isNaN(newSize) && newSize > 0 && newSize !== this.pageSize) {
      this.pageSizeChange.emit(newSize);
    }
  }

  /**
   * Manipula a inserção manual de página no campo de salto rápido ("Ir para").
   * Emite p-page-change com a página desejada dentro do intervalo válido [1, totalPages].
   */
  onQuickPageSubmit(event: Event): void {
    const target = event.target as HTMLInputElement | null;
    if (!target) {
      return;
    }

    const page = parseInt(target.value, 10);
    if (!isNaN(page)) {
      this.goToPage(page);
    }

    target.value = this.effectiveCurrentPage.toString();
  }

  /**
   * Retorna o índice inicial dos registros exibidos na página corrente,
   * baseado na página efetiva (sempre dentro do intervalo válido).
   */
  get rangeStart(): number {
    if (this.totalItems === 0) {
      return 0;
    }
    return (this.effectiveCurrentPage - 1) * this.pageSize + 1;
  }

  /**
   * Retorna o índice final dos registros exibidos na página corrente,
   * baseado na página efetiva (sempre limitado pelo totalItems).
   */
  get rangeEnd(): number {
    if (this.totalItems === 0) {
      return 0;
    }
    return Math.min(this.effectiveCurrentPage * this.pageSize, this.totalItems);
  }
}
