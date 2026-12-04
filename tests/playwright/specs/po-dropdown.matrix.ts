/** Matriz do po-dropdown (grid). Veja po-dropdown-grid.spec.ts. Ações = PoDropdownAction (PoPopupAction). */

export type TriggerState = 'default' | 'hover' | 'focus' | 'active' | 'disabled';
export const TRIGGER_STATES: TriggerState[] = ['default', 'hover', 'focus', 'active', 'disabled'];

export const TRIGGER_CONTENTS = [
  { name: 'label', label: 'Ações' },
  { name: 'long-label', label: 'Mais ações disponíveis para este registro' },
  { name: 'no-label' }
];

/**
 * Onde forçar o estado no gatilho, conforme o CSS do @po-ui/style: hover e active no .po-dropdown-button;
 * foco (e o outline do active) no .po-dropdown (div com tabindex).
 */
export const TRIGGER_FORCE: Record<'hover' | 'focus' | 'active', string> = {
  hover: '.po-dropdown-button',
  focus: '.po-dropdown',
  active: '.po-dropdown, .po-dropdown-button'
};

const BASIC = [{ label: 'Editar' }, { label: 'Duplicar' }, { label: 'Arquivar' }];

/** Cada menu = uma célula com o dropdown aberto. */
export const MENUS = [
  { name: 'basic', actions: BASIC },
  {
    name: 'icons',
    actions: [
      { label: 'Editar', icon: 'an an-pencil-simple' },
      { label: 'Duplicar', icon: 'an an-copy' },
      { label: 'Excluir', icon: 'an an-trash' }
    ]
  },
  {
    name: 'disabled-item',
    actions: [{ label: 'Editar' }, { label: 'Duplicar', disabled: true }, { label: 'Arquivar' }]
  },
  { name: 'separator', actions: [{ label: 'Editar' }, { label: 'Duplicar' }, { label: 'Arquivar', separator: true }] },
  { name: 'danger', actions: [{ label: 'Editar' }, { label: 'Duplicar' }, { label: 'Excluir', type: 'danger' }] },
  { name: 'selected', actions: [{ label: 'Editar' }, { label: 'Duplicar', selected: true }, { label: 'Arquivar' }] },
  {
    name: 'long-label',
    actions: [
      { label: 'Editar' },
      { label: 'Exportar todos os registros filtrados para planilha' },
      { label: 'Arquivar' }
    ]
  },
  {
    name: 'sub-items',
    actions: [
      { label: 'Editar' },
      { label: 'Exportar', subItems: [{ label: 'PDF' }, { label: 'Planilha' }] },
      { label: 'Arquivar' }
    ]
  },
  // hover forçado no 2º item (po-item-list), como o mouse em cima
  { name: 'item-hover', actions: BASIC, force: 'hover', forceSelector: '.po-popup li:nth-child(2) .po-item-list' }
];

/** Menu com subitens, aberto e navegado até o 2º nível (clique no item "Exportar"). */
export const SUB_ITEMS_MENU = MENUS.find(m => m.name === 'sub-items')!.actions;

/** Posições de p-position cobertas (PO_CONTROL_POSITIONS). O gatilho fica no meio de uma célula grande. */
export const POSITIONS = ['bottom-left', 'bottom-right', 'top-left', 'top-right', 'right', 'left'];
export const POSITION_ACTIONS = BASIC;
