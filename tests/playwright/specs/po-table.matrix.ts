/** Matriz do po-table (grid). Veja po-table-grid.spec.ts. Dados fixos: nada de data relativa nem aleatório. */

/** Valores de p-spacing (PoTableColumnSpacing). */
export const SPACINGS = ['extraSmall', 'small', 'medium', 'large'];

/** Uma coluna de cada tipo estável sem rede (PoTableColumn.type). Datas com fuso fixo: não mudam de dia. */
export const TYPE_COLUMNS = [
  { property: 'code', label: 'Código', type: 'number' },
  { property: 'name', label: 'Nome' },
  { property: 'amount', label: 'Valor', type: 'currency', format: 'BRL' },
  { property: 'qty', label: 'Qtd', type: 'number', format: '1.2-2' },
  { property: 'active', label: 'Ativo', type: 'boolean' },
  { property: 'birth', label: 'Nascimento', type: 'date' },
  { property: 'updated', label: 'Atualizado', type: 'dateTime', format: 'dd/MM/yyyy HH:mm' },
  { property: 'time', label: 'Hora', type: 'time', format: 'HH:mm' },
  { property: 'site', label: 'Link', type: 'link', disabledWhen: 'blocked' },
  {
    property: 'flags',
    label: 'Ícones',
    type: 'icon',
    icons: [
      { value: 'star', icon: 'an an-star' },
      { value: 'warn', icon: 'an an-warning', color: 'color-08' }
    ]
  },
  {
    property: 'level',
    label: 'Prioridade',
    type: 'label',
    labels: [
      { value: 'high', color: 'color-07', label: 'Alta' },
      { value: 'low', color: 'color-11', label: 'Baixa' }
    ]
  },
  {
    property: 'status',
    label: 'Status',
    type: 'subtitle',
    subtitles: [
      { value: 'open', color: 'color-11', label: 'Aberto', content: 'A' },
      { value: 'closed', color: 'color-07', label: 'Fechado', content: 'F' }
    ]
  },
  { property: 'nick', label: 'Template', type: 'cellTemplate' }
];

export const TYPE_ITEMS = [
  {
    code: 1001,
    name: 'Ana Souza',
    amount: 1520.5,
    qty: 12,
    active: true,
    birth: '1990-03-15T12:00:00-03:00',
    updated: '2024-01-10T14:30:00-03:00',
    time: '08:30:00',
    site: 'Abrir',
    flags: ['star'],
    level: 'high',
    status: 'open',
    nick: 'ana'
  },
  {
    code: 1002,
    name: 'Bruno Lima',
    amount: 89.9,
    qty: 3.5,
    active: false,
    birth: '1985-11-02T12:00:00-03:00',
    updated: '2024-02-20T09:05:00-03:00',
    time: '17:45:00',
    site: 'Bloqueado',
    blocked: true,
    flags: ['star', 'warn'],
    level: 'low',
    status: 'closed',
    nick: 'bruno'
  },
  {
    code: 1003,
    name: 'Carla Dias',
    amount: 0,
    qty: 0,
    active: true,
    birth: '2001-07-30T12:00:00-03:00',
    updated: '2024-03-31T23:59:00-03:00',
    time: '00:00:00',
    site: 'Abrir',
    flags: [],
    level: 'high',
    status: 'open',
    nick: 'carla'
  }
];

/** Tabela simples para os cenários de layout/seleção. */
export const COLUMNS = [
  { property: 'id', label: 'ID', type: 'number', width: '80px' },
  { property: 'name', label: 'Nome' },
  { property: 'city', label: 'Cidade' }
];
export const ITEMS = [
  { id: 1, name: 'Ana Souza', city: 'São Paulo' },
  { id: 2, name: 'Bruno Lima', city: 'Recife', blocked: true },
  { id: 3, name: 'Carla Dias', city: 'Curitiba' }
];
const MANY_ITEMS = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  name: `Pessoa ${i + 1}`,
  city: ['São Paulo', 'Recife', 'Curitiba'][i % 3]
}));
const LONG = 'Rua das Flores, 1234, apartamento 56, bloco B, Jardim Primavera, São Paulo, SP';
const LONG_COLUMNS = [
  { property: 'id', label: 'ID', type: 'number', width: '80px' },
  { property: 'name', label: 'Nome', width: '160px' },
  { property: 'address', label: 'Endereço', width: '240px' }
];
const LONG_ITEMS = ITEMS.map(i => ({ ...i, address: LONG }));
const selected = (indexes: number[]) => ITEMS.map((item, i) => ({ ...item, $selected: indexes.includes(i) }));

/** Cada cenário = uma célula (uma tabela). `force` + `forceSelector` = estado forçado via CDP. */
export type Scenario = { name: string; [key: string]: unknown };

export const LAYOUT: Scenario[] = [
  { name: 'default' },
  { name: 'container-border', container: 'border' },
  { name: 'container-shadow', container: 'shadow' },
  { name: 'striped', striped: true },
  { name: 'sort', sort: true },
  // hover no cabeçalho só tem estilo quando a tabela é interativa (p-sort ou p-selectable)
  { name: 'sort-header-hover', sort: true, force: 'hover', forceSelector: 'thead th:nth-child(2)' },
  { name: 'columns-manager', hideColumnsManager: false },
  { name: 'ellipsis', columns: LONG_COLUMNS, items: LONG_ITEMS, allowOverflow: true },
  { name: 'text-wrap', columns: LONG_COLUMNS, items: LONG_ITEMS, textWrap: true },
  { name: 'no-data', items: [] },
  { name: 'height-sticky-header', items: MANY_ITEMS, height: 180, allowOverflow: true },
  { name: 'loading', loading: true },
  { name: 'show-more', showMore: true },
  { name: 'show-more-disabled', showMore: true, showMoreDisabled: true },
  { name: 'loading-show-more', showMore: true, loadingShowMore: true }
];

const DETAIL_COLUMNS = [
  ...COLUMNS,
  {
    property: 'orders',
    label: 'Pedidos',
    type: 'detail',
    detail: {
      columns: [
        { property: 'number', label: 'Pedido' },
        { property: 'total', label: 'Total', type: 'currency', format: 'BRL' }
      ],
      typeHeader: 'top'
    }
  }
];
const DETAIL_ITEMS = ITEMS.map((item, i) => ({
  ...item,
  orders:
    i === 2
      ? []
      : [
          { number: `PED-${i + 1}01`, total: 250 },
          { number: `PED-${i + 1}02`, total: 99.9 }
        ],
  $showDetail: i === 0
}));

const SINGLE_ACTION = [{ label: 'Editar', icon: 'an an-pencil-simple' }];
const ACTIONS = [
  { label: 'Editar', icon: 'an an-pencil-simple' },
  { label: 'Excluir', icon: 'an an-trash', type: 'danger' }
];

export const SELECTION: Scenario[] = [
  { name: 'selectable', selectable: true },
  { name: 'selectable-selected', selectable: true, items: selected([1]) },
  { name: 'selectable-header-hover', selectable: true, force: 'hover', forceSelector: 'thead th:first-child' },
  { name: 'hide-select-all', selectable: true, hideSelectAll: true },
  { name: 'single-select', selectable: true, singleSelect: true, items: selected([0]) },
  { name: 'action-single', actions: SINGLE_ACTION },
  {
    name: 'action-single-disabled',
    actions: [{ ...SINGLE_ACTION[0], disabledWhen: 'blocked' }]
  },
  {
    name: 'action-single-hover',
    actions: SINGLE_ACTION,
    force: 'hover',
    forceSelector: 'tbody:first-of-type .po-table-single-action'
  },
  { name: 'actions-menu', actions: ACTIONS },
  { name: 'actions-right', actions: ACTIONS, actionRight: true },
  { name: 'detail', columns: DETAIL_COLUMNS, items: DETAIL_ITEMS },
  { name: 'detail-selectable', columns: DETAIL_COLUMNS, items: DETAIL_ITEMS, selectable: true },
  { name: 'hide-detail', columns: DETAIL_COLUMNS, items: DETAIL_ITEMS, hideDetail: true }
];
