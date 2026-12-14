import { Directive, EventEmitter, Input, Output, ChangeDetectorRef, inject } from '@angular/core';
import { PoPaginationOption, PoPaginationPageItem } from './po-pagination.interface';

const DEFAULT_PAGE_SIZE = 10;
const DEFAULT_PAGE_SIZE_OPTIONS: number[] = [10, 25, 50, 100];

/**
 * @description
 *
 * O componente `po-pagination` é responsável pela paginação numérica tradicional, desacoplada
 * e reutilizável para tabelas, listas ou qualquer apresentação paginada de dados.
 *
 * Segue os padrões oficiais do PO UI, utilizando tokens do tema EVO, layout responsivo
 * e acessibilidade WAI-ARIA.
 */
@Directive()
export abstract class PoPaginationBaseComponent {
  protected cdr = inject(ChangeDetectorRef, { optional: true });

  private _currentPage: number = 1;
  private _pageSize: number = DEFAULT_PAGE_SIZE;
  private _totalItems: number = 0;
  private _pageSizeOptions: number[] = [...DEFAULT_PAGE_SIZE_OPTIONS];
  private _disabled: boolean = false;
  private _showPageSize: boolean = true;
  private _showTotalItems: boolean = true;
  private _showFirstLast: boolean = true;
  private _showPageInput: boolean = true;
  private _ariaLabel: string = 'Paginação';

  /**
   * @optional
   *
   * @description
   * Número da página atual (iniciando em 1).
   *
   * @default `1`
   */
  @Input('p-current-page')
  set currentPage(value: number) {
    const parsedValue = parseInt(value as any, 10);
    this._currentPage = isNaN(parsedValue) || parsedValue < 1 ? 1 : parsedValue;
    this.cdr?.markForCheck();
  }
  get currentPage(): number {
    return this._currentPage;
  }

  /**
   * @optional
   *
   * @description
   * Quantidade de registros exibidos por página.
   *
   * @default `10`
   */
  @Input('p-page-size')
  set pageSize(value: number) {
    const parsedValue = parseInt(value as any, 10);
    this._pageSize = isNaN(parsedValue) || parsedValue < 1 ? DEFAULT_PAGE_SIZE : parsedValue;
    this.cdr?.markForCheck();
  }
  get pageSize(): number {
    return this._pageSize;
  }

  /**
   * @optional
   *
   * @description
   * Quantidade total de registros encontrados (utilizado para calcular o total de páginas).
   *
   * @default `0`
   */
  @Input('p-total-items')
  set totalItems(value: number) {
    const parsedValue = parseInt(value as any, 10);
    this._totalItems = isNaN(parsedValue) || parsedValue < 0 ? 0 : parsedValue;
    this.cdr?.markForCheck();
  }
  get totalItems(): number {
    return this._totalItems;
  }

  /**
   * @optional
   *
   * @description
   * Opções de quantidade de registros por página exibidas no seletor.
   *
   * @default `[10, 25, 50, 100]`
   */
  @Input('p-page-size-options')
  set pageSizeOptions(options: number[]) {
    if (Array.isArray(options) && options.length > 0) {
      const positiveIntegers = options
        .map(opt => parseInt(opt as any, 10))
        .filter(opt => !isNaN(opt) && opt > 0);

      const uniqueSorted = Array.from(new Set(positiveIntegers)).sort((a, b) => a - b);
      this._pageSizeOptions = uniqueSorted.length > 0 ? uniqueSorted : [...DEFAULT_PAGE_SIZE_OPTIONS];
    } else {
      this._pageSizeOptions = [...DEFAULT_PAGE_SIZE_OPTIONS];
    }
    this.cdr?.markForCheck();
  }
  get pageSizeOptions(): number[] {
    return this._pageSizeOptions;
  }

  /**
   * @optional
   *
   * @description
   * Desabilita a interação com todos os controles de paginação.
   *
   * @default `false`
   */
  @Input('p-disabled')
  set disabled(value: boolean) {
    this._disabled = value === true || (value as any) === '';
    this.cdr?.markForCheck();
  }
  get disabled(): boolean {
    return this._disabled;
  }

  /**
   * @optional
   *
   * @description
   * Exibe ou oculta o seletor de tamanho de página.
   *
   * @default `true`
   */
  @Input('p-show-page-size')
  set showPageSize(value: boolean) {
    this._showPageSize = value !== false;
    this.cdr?.markForCheck();
  }
  get showPageSize(): boolean {
    return this._showPageSize;
  }

  /**
   * @optional
   *
   * @description
   * Exibe ou oculta o contador de total de registros.
   *
   * @default `true`
   */
  @Input('p-show-total-items')
  set showTotalItems(value: boolean) {
    this._showTotalItems = value !== false;
    this.cdr?.markForCheck();
  }
  get showTotalItems(): boolean {
    return this._showTotalItems;
  }

  /**
   * @optional
   *
   * @description
   * Exibe ou oculta os botões de navegação rápida para a Primeira e Última página.
   *
   * @default `true`
   */
  @Input('p-show-first-last')
  set showFirstLast(value: boolean) {
    this._showFirstLast = value !== false;
    this.cdr?.markForCheck();
  }
  get showFirstLast(): boolean {
    return this._showFirstLast;
  }

  /**
   * @optional
   *
   * @description
   * Exibe ou oculta o campo para inserção manual e salto direto para uma página específica.
   *
   * @default `true`
   */
  @Input('p-show-page-input')
  set showPageInput(value: boolean) {
    this._showPageInput = value !== false;
    this.cdr?.markForCheck();
  }
  get showPageInput(): boolean {
    return this._showPageInput;
  }

  /**
   * @optional
   *
   * @description
   * Rótulo acessível da região de navegação (`aria-label`).
   *
   * @default `'Paginação'`
   */
  @Input('p-aria-label')
  set ariaLabel(value: string) {
    this._ariaLabel = value?.trim() || 'Paginação';
    this.cdr?.markForCheck();
  }
  get ariaLabel(): string {
    return this._ariaLabel;
  }

  /**
   * @description
   * Evento emitido quando o usuário seleciona uma nova página.
   */
  @Output('p-page-change')
  pageChange = new EventEmitter<number>();

  /**
   * @description
   * Evento emitido quando o usuário altera o tamanho da página no seletor.
   */
  @Output('p-page-size-change')
  pageSizeChange = new EventEmitter<number>();

  /**
   * Retorna o total de páginas calculado com base no totalItems e pageSize.
   */
  get totalPages(): number {
    if (this.totalItems <= 0) {
      return 1;
    }
    return Math.max(1, Math.ceil(this.totalItems / this.pageSize));
  }

  /**
   * Retorna a página efetiva, sempre limitada entre 1 e totalPages.
   * Utilizada para garantir integridade visual e de intervalos mesmo quando
   * o totalItems é reduzido antes do componente pai atualizar o currentPage.
   */
  get effectiveCurrentPage(): number {
    if (this.totalItems <= 0) {
      return 1;
    }
    return Math.min(Math.max(1, this.currentPage), this.totalPages);
  }

  /**
   * Retorna se a navegação anterior (Primeira / Anterior) deve estar desabilitada.
   */
  get isPreviousDisabled(): boolean {
    return this.disabled || this.effectiveCurrentPage <= 1 || this.totalItems === 0;
  }

  /**
   * Retorna se a navegação posterior (Próxima / Última) deve estar desabilitada.
   */
  get isNextDisabled(): boolean {
    return this.disabled || this.effectiveCurrentPage >= this.totalPages || this.totalItems === 0;
  }

  /**
   * Retorna a lista efetiva de opções de tamanho de página para o seletor,
   * garantindo que sejam inteiros positivos, únicos, ordenados e que incluam
   * o tamanho atualmente selecionado (pageSize).
   */
  get effectivePageSizeOptions(): number[] {
    const optionsSet = new Set<number>(this.pageSizeOptions);
    if (this.pageSize > 0) {
      optionsSet.add(this.pageSize);
    }
    return Array.from(optionsSet).sort((a, b) => a - b);
  }

  /**
   * Gera a lista de opções formatadas para o seletor de tamanho de página.
   */
  get formattedPageSizeOptions(): PoPaginationOption[] {
    return this.effectivePageSizeOptions.map(size => ({
      label: `${size} / pág`,
      value: size,
    }));
  }

  /**
   * Constrói a lista de páginas e reticências conforme a página atual e o total de páginas.
   */
  get pageItems(): PoPaginationPageItem[] {
    const total = this.totalPages;
    const current = this.effectiveCurrentPage;
    const items: PoPaginationPageItem[] = [];

    if (this.totalItems === 0) {
      return [
        {
          type: 'page',
          value: 1,
          label: '1',
          active: true,
          disabled: true,
          ariaLabel: 'Página 1 (sem registros)',
        },
      ];
    }

    if (total <= 7) {
      for (let p = 1; p <= total; p++) {
        items.push(this.createPageItem(p, current));
      }
      return items;
    }

    const showLeftEllipsis = current > 4;
    const showRightEllipsis = current < total - 3;

    if (!showLeftEllipsis && showRightEllipsis) {
      for (let p = 1; p <= 5; p++) {
        items.push(this.createPageItem(p, current));
      }
      items.push({ type: 'ellipsis', label: '...' });
      items.push(this.createPageItem(total, current));
    } else if (showLeftEllipsis && !showRightEllipsis) {
      items.push(this.createPageItem(1, current));
      items.push({ type: 'ellipsis', label: '...' });
      for (let p = total - 4; p <= total; p++) {
        items.push(this.createPageItem(p, current));
      }
    } else {
      items.push(this.createPageItem(1, current));
      items.push({ type: 'ellipsis', label: '...' });
      for (let p = current - 1; p <= current + 1; p++) {
        items.push(this.createPageItem(p, current));
      }
      items.push({ type: 'ellipsis', label: '...' });
      items.push(this.createPageItem(total, current));
    }

    return items;
  }

  private createPageItem(page: number, currentPage: number): PoPaginationPageItem {
    const isActive = page === currentPage;
    return {
      type: 'page',
      value: page,
      label: page.toString(),
      active: isActive,
      disabled: this.disabled,
      ariaLabel: isActive ? `Página atual, página ${page}` : `Ir para a página ${page}`,
    };
  }
}
