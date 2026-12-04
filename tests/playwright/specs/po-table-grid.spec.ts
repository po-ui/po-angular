import { test } from '@playwright/test';

import { expectGridScreenshot, gridUrl, open, THEMES } from './helpers';
import { COLUMNS, ITEMS, LAYOUT, Scenario, SELECTION, SPACINGS, TYPE_COLUMNS, TYPE_ITEMS } from './po-table.matrix';

/**
 * po-table em grade, três snapshots por tema (4 × 3 = 12), uma tabela por célula (uma célula por linha):
 *  1) `<tema>--columns`: todos os tipos de coluna estáveis (number, string, currency, boolean, date, dateTime, time,
 *     link com uma linha desabilitada, icon, label, subtitle com o rodapé de legendas, cellTemplate) × p-spacing
 *     (extraSmall, small, medium, large).
 *  2) `<tema>--layout`: p-container (padrão, border, shadow), p-striped, p-sort (e hover no cabeçalho),
 *     gerenciador de colunas, texto longo com reticências e com p-text-wrap, p-no-data (sem itens), p-height
 *     (cabeçalho fixo, rolagem interna), p-loading, botão "carregar mais" (normal, desabilitado, carregando).
 *  3) `<tema>--selection`: p-selectable (nenhuma, uma selecionada, hover no cabeçalho), p-hide-select-all,
 *     p-single-select, ação única (normal, desabilitada por linha, hover), menu de ações, p-actions-right, detalhe
 *     (aberto, com seleção, p-hide-detail).
 * Viewport de 1000 px: o botão "carregar mais" usa o grid system do po-style (media query).
 * Fora, de propósito: interações (ordenar por clique, abrir o menu de ações/popup, abrir o gerenciador de colunas,
 * ações em lote e modal de exclusão (a barra só aparece depois de selecionar por clique; $selected inicial não
 * conta), busca p-hide-table-search/p-search-ai-field), dados por serviço (p-service-api,
 * p-infinite-scroll, show-more com serviço), p-virtual-scroll, p-draggable, colunas fixas (`fixed`, depende de
 * larguras e de rolagem horizontal), p-table-row-template e columnTemplate, p-components-size small (só existe com
 * acessibilidade AA no tema; sem ela fica medium). Não há "linha desabilitada" no po-table: o que existe é link e
 * ação desabilitados por linha (cobertos).
 */
test.use({ viewport: { width: 1000, height: 300 } });

function cell(theme: string, group: string, s: Scenario, width = 760) {
  return {
    component: 'table',
    caption: `${theme} · ${group}\n${s.name}`,
    width,
    columns: COLUMNS,
    items: ITEMS,
    ...s
  };
}

for (const theme of THEMES) {
  test.describe(`po-table grid (${theme})`, () => {
    test(`${theme}--columns`, async ({ page }) => {
      const rows = SPACINGS.map(spacing => [
        cell(theme, 'columns', { name: `spacing-${spacing}`, spacing, columns: TYPE_COLUMNS, items: TYPE_ITEMS }, 1440)
      ]);
      await open(page, gridUrl(theme, rows));
      await expectGridScreenshot(page, `${theme}--columns.png`);
    });

    for (const [group, scenarios] of Object.entries({ layout: LAYOUT, selection: SELECTION })) {
      test(`${theme}--${group}`, async ({ page }) => {
        await open(
          page,
          gridUrl(
            theme,
            scenarios.map(s => [cell(theme, group, s)])
          )
        );
        await expectGridScreenshot(page, `${theme}--${group}.png`);
      });
    }
  });
}
