import { expect, Page, test } from '@playwright/test';

import { expectGridScreenshot, gridUrl, open, THEMES } from './helpers';
import {
  MENUS,
  POSITION_ACTIONS,
  POSITIONS,
  SUB_ITEMS_MENU,
  TRIGGER_CONTENTS,
  TRIGGER_FORCE,
  TRIGGER_STATES
} from './po-dropdown.matrix';

/**
 * po-dropdown em grade, quatro snapshots por tema (4 × 4 = 16):
 *  1) `<tema>--trigger`: gatilho fechado. Linhas = conteúdo (label, label longo, sem label); colunas = estados
 *     (default, hover, focus, active, disabled; hover/focus/active forçados via CDP).
 *  2) `<tema>--menu`: menu aberto (9 células): básico, com ícones, item desabilitado, separador, item danger,
 *     item selecionado, label longo, item com subitens (seta) e hover forçado num item.
 *  3) `<tema>--sub-items`: menu com subitens navegado até o 2º nível (clique real no item "Exportar"); o foco
 *     fica no 1º subitem, como para o usuário. Em `menu` e `positions` o foco é tirado antes do snapshot.
 *  4) `<tema>--positions`: p-position bottom-left (padrão), bottom-right, top-left, top-right, right, left.
 *     right e left abrem em bottom-left: o po-dropdown só repassa ao popup as posições de canto
 *     (popupCustomPositions), embora a doc de p-position liste 12 posições. O snapshot registra o comportamento atual.
 * O menu é o po-popup (position: fixed, posicionado pelo PoControlPositionService com base no viewport), renderizado
 * dentro do próprio po-dropdown. Por isso: viewport fixo maior que o #stage (sem rolagem, o popup não muda de lado),
 * células com altura fixa que contêm o menu (o assertGridNotClipped confere) e abertura sem clique quando há vários
 * dropdowns na grade (diretiva harnessDropdown chama toggleDropdown(); um clique fecharia os outros abertos).
 * Fora, de propósito: p-size small (só existe com acessibilidade AA no tema; sem ela fica medium), subitens lazy
 * (subItemsLazy e p-actions como função: carregamento assíncrono com skeleton), item com `url`, `visible` como
 * função, navegação por teclado no menu, e as posições restantes (right-top, right-bottom, left-top, left-bottom,
 * top, bottom). Não existem no po-dropdown: p-icon (o ícone é fixo, seta para baixo/cima), p-kind/tipo e
 * componentsSize (o tamanho é p-size).
 */
test.use({ viewport: { width: 1400, height: 1000 } });

/**
 * Espera os menus abertos (listbox dentro do po-popup) e o reposicionamento do popup assentar. `blur`: tira o foco
 * que o último menu aberto põe no 1º item (com vários abertos, só um ficaria com o contorno de foco).
 */
async function waitMenus(page: Page, count: number, blur = false): Promise<void> {
  await expect(page.locator('.po-popup .po-listbox')).toHaveCount(count);
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  if (blur) await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
}

for (const theme of THEMES) {
  test.describe(`po-dropdown grid (${theme})`, () => {
    test(`${theme}--trigger`, async ({ page }) => {
      const rows = TRIGGER_CONTENTS.map(content =>
        TRIGGER_STATES.map(state => {
          const forced = state === 'hover' || state === 'focus' || state === 'active' ? state : undefined;
          return {
            component: 'dropdown',
            caption: `${theme} · medium\n${content.name} · ${state}`,
            label: content.label,
            actions: POSITION_ACTIONS,
            disabled: state === 'disabled',
            force: forced,
            forceSelector: forced ? TRIGGER_FORCE[forced] : undefined
          };
        })
      );
      await open(page, gridUrl(theme, rows));
      await expectGridScreenshot(page, `${theme}--trigger.png`);
    });

    test(`${theme}--menu`, async ({ page }) => {
      const cells = MENUS.map(menu => ({
        component: 'dropdown',
        caption: `${theme} · open\n${menu.name}`,
        label: 'Ações',
        actions: menu.actions,
        open: true,
        width: 440,
        cellHeight: 260,
        force: menu.force,
        forceSelector: menu.forceSelector
      }));
      const rows = [cells.slice(0, 3), cells.slice(3, 6), cells.slice(6, 9)];
      await open(page, gridUrl(theme, rows));
      await waitMenus(page, MENUS.length, true);
      await expectGridScreenshot(page, `${theme}--menu.png`);
    });

    test(`${theme}--sub-items`, async ({ page }) => {
      const rows = [
        [
          {
            component: 'dropdown',
            caption: `${theme} · open\nsub-items · 2º nível (Exportar)`,
            label: 'Ações',
            actions: SUB_ITEMS_MENU,
            open: true,
            width: 320,
            cellHeight: 260
          }
        ]
      ];
      await open(page, gridUrl(theme, rows));
      await waitMenus(page, 1);
      await page.locator('.po-popup li', { hasText: 'Exportar' }).click();
      await expect(page.locator('.po-popup .po-listbox-group-header')).toBeVisible();
      // o mouse fica onde estava "Exportar", que agora é o 1º subitem: tira para não virar hover acidental
      await page.mouse.move(0, 0);
      await waitMenus(page, 1);
      await expectGridScreenshot(page, `${theme}--sub-items.png`);
    });

    test(`${theme}--positions`, async ({ page }) => {
      const cells = POSITIONS.map(position => ({
        component: 'dropdown',
        caption: `${theme} · open\np-position ${position}`,
        label: 'Ações',
        actions: POSITION_ACTIONS,
        position,
        open: true,
        padding: '130px 100px',
        width: 340,
        cellHeight: 400
      }));
      await open(page, gridUrl(theme, [cells.slice(0, 3), cells.slice(3, 6)]));
      await waitMenus(page, POSITIONS.length, true);
      await expectGridScreenshot(page, `${theme}--positions.png`);
    });
  });
}
