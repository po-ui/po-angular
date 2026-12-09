/**
 * Interface que define uma opção de tamanho de página no PoPagination.
 */
export interface PoPaginationOption {
  label: string;
  value: number;
}

/**
 * Interface que define um item na trilha de navegação de páginas (página numérica ou reticências).
 */
export interface PoPaginationPageItem {
  type: 'page' | 'ellipsis';
  value?: number;
  label: string;
  active?: boolean;
  disabled?: boolean;
  ariaLabel?: string;
}
