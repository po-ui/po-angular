import { AfterViewInit, Component, Directive, inject, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { bootstrapApplication } from '@angular/platform-browser';

import { PoButtonModule } from '../../../projects/ui/src/lib/components/po-button';
import { PoButtonGroupModule } from '../../../projects/ui/src/lib/components/po-button-group';
import { PoDropdownComponent, PoDropdownModule } from '../../../projects/ui/src/lib/components/po-dropdown';
import { PoCheckboxModule } from '../../../projects/ui/src/lib/components/po-field/po-checkbox/po-checkbox.module';
import { PoCheckboxGroupModule } from '../../../projects/ui/src/lib/components/po-field/po-checkbox-group/po-checkbox-group.module';
import { PoTableComponent, PoTableModule } from '../../../projects/ui/src/lib/components/po-table';
import { PoThemeService } from '../../../projects/ui/src/lib/services/po-theme/po-theme.service';
import { poThemeDefaultDeprecated } from '../../../projects/ui/src/lib/services/po-theme/index';
import { PoThemeTypeEnum } from '../../../projects/ui/src/lib/services/po-theme/enum/po-theme-type.enum';

function withDisabledWhen(item: any): any {
  const prop = item.disabledWhen;
  return prop ? { ...item, disabled: (row: any) => !!row[prop] } : item;
}

/** Ação vazia em cada item (e subitem) do menu. */
function withNoopAction(item: any): any {
  return { action: () => {}, ...item, subItems: item.subItems?.map(withNoopAction) };
}

/** Abre o menu do po-dropdown quando a célula pede (`open: true`), sem clique (ver célula 'dropdown'). */
@Directive({ selector: 'po-dropdown[harnessDropdown]' })
class HarnessDropdownDirective implements AfterViewInit {
  @Input() harnessDropdown: any;
  private readonly dropdown = inject(PoDropdownComponent);

  ngAfterViewInit(): void {
    // abre só com as fontes carregadas: o popup mede a própria largura ao abrir, e em bottom-right/top-right a
    // posição depende dela (aberto com a fonte reserva, ficava alguns px fora do lugar em parte das execuções)
    if (this.harnessDropdown.open) document.fonts.ready.then(() => this.dropdown.toggleDropdown());
  }
}

/**
 * Liga no po-table o que não dá para ligar por binding sem mudar o padrão do componente:
 * p-container só quando a célula pede (ligado com undefined vira 'border') e um ouvinte de p-show-more (o botão
 * "carregar mais" só aparece com alguém ouvindo).
 */
@Directive({ selector: 'po-table[harnessTable]' })
class HarnessTableDirective implements OnInit {
  @Input() harnessTable: any;
  private readonly table = inject(PoTableComponent);

  ngOnInit(): void {
    if (this.harnessTable.container) this.table.container = this.harnessTable.container;
    if (this.harnessTable.showMore) this.table.showMore.subscribe(() => {});
  }
}

/**
 * Harness de regressão visual: renderiza uma GRADE de células (um componente por célula) dentro de #stage.
 *
 * /?theme=light|dark|deprecated-light|deprecated-dark&rows=[[célula, ...], ...]   (rows em JSON)
 *
 * Células por `component`:
 *  - (omitido) po-button:       {kind, danger, size, icon, label, aria, disabled, loading}
 *  - 'button-group':            {size, toggle, items: [{label, icon, selected, disabled}]}
 *  - 'checkbox' (disabled vai em p-disabled E em [disabled]: o NgModel zera o p-disabled sozinho):
 *                               {size, value: true|false|null (null = indeterminate), label, labelWrap, help, helper,
 *                                required, disabled}
 *  - 'checkbox-group' (disabled vai em p-disabled E em [disabled], como no checkbox):
 *                               {size, options: [{label, value, disabled}], value: array de values marcados (ou, com
 *                                indeterminate, objeto {value: true|false|null}), indeterminate, columns, label,
 *                                labelWrap, compactLabel, help, helper, required, showRequired, optional, disabled}
 *  - 'table':                   {columns, items, spacing, height, striped, textWrap, sort, selectable, singleSelect,
 *                                hideSelectAll, hideColumnsManager, hideDetail, actions, actionRight,
 *                                loading, showMore, showMoreDisabled, loadingShowMore, container}
 *                               Padrões do harness (diferentes do componente, para o quadro não mudar sozinho):
 *                               hideColumnsManager e hideTableSearch = true.
 *                               actions = [] quando a célula não tem (o padrão do componente; undefined quebra o
 *                               detalhe em columnCountForMasterDetail).
 *                               `container` e `showMore` vão pela diretiva harnessTable: sem ela o p-container
 *                               ligado com undefined vira 'border' e o botão "carregar mais" só aparece com
 *                               alguém ouvindo (p-show-more). Funções viram campos de dado: `disabledWhen: 'prop'`
 *                               em coluna link ou ação = desabilita quando row[prop] é verdadeiro; ações e colunas
 *                               link ganham `action` vazia (link sem action nem URL não desenha nada).
 *                               Coluna `cellTemplate` usa o template <strong> do harness.
 *  - 'dropdown':                {label, size, disabled, position, actions: [PoDropdownAction], open, padding}
 *                               `padding` (CSS) em volta do gatilho: afasta-o da borda (testes de p-position).
 *                               `open: true` abre o menu pela diretiva harnessDropdown (toggleDropdown() depois da
 *                               renderização, sem clique: um clique fecharia os outros dropdowns abertos da grade).
 *                               Ações ganham `action` vazia. O menu é `position: fixed` (po-popup): a célula precisa
 *                               de `width`/`cellHeight` que caibam o menu, e o viewport do spec precisa conter o #stage.
 *  - allowOverflow: true = a célula corta conteúdo de propósito (rolagem interna do p-height, reticências); o
 *                   assertGridNotClipped não confere os elementos de dentro dela, só a célula.
 * Comuns a todas:
 *  - caption:       legenda visível (2 linhas, "\n"); faz parte do snapshot.
 *  - width:         largura fixa em px. Sem ela a célula cresce com o conteúdo.
 *  - cellHeight:    altura fixa em px (ex.: espaço para um menu aberto em position: fixed).
 *  - force:         'hover' | 'focus' | 'active' — estado forçado pelo teste via CDP (CSS.forcePseudoState).
 *  - forceSelector: seletor CSS (dentro da célula) dos elementos que recebem o estado forçado. Padrão: 'button'.
 * Para um componente novo: importe o módulo, acrescente um bloco no @switch e documente a célula acima.
 */
@Component({
  selector: 'harness-root',
  imports: [
    FormsModule,
    PoButtonModule,
    PoButtonGroupModule,
    PoCheckboxModule,
    PoCheckboxGroupModule,
    PoTableModule,
    HarnessTableDirective,
    PoDropdownModule,
    HarnessDropdownDirective
  ],
  template: `
    <div id="stage">
      <div class="grid" [style.gridTemplateColumns]="columns">
        @for (row of rows; track $index) {
          @for (cell of row; track $index) {
            <div
              class="cell"
              [style.width.px]="cell.width"
              [attr.data-force]="cell.force"
              [attr.data-force-selector]="cell.forceSelector"
              [attr.data-allow-overflow]="cell.allowOverflow"
              [style.height.px]="cell.cellHeight"
            >
              <div class="caption">{{ cell.caption }}</div>
              @switch (cell.component) {
                @case ('button-group') {
                  <po-button-group
                    [p-buttons]="cell.items"
                    [p-toggle]="cell.toggle"
                    [p-size]="cell.size"
                  ></po-button-group>
                }
                @case ('checkbox') {
                  <po-checkbox
                    [ngModel]="cell.value"
                    [ngModelOptions]="{ standalone: true }"
                    [p-size]="cell.size"
                    [p-label]="cell.label"
                    [p-label-text-wrap]="cell.labelWrap"
                    [p-help]="cell.help"
                    [p-helper]="cell.helper"
                    [p-required]="cell.required"
                    [p-disabled]="cell.disabled"
                    [disabled]="cell.disabled"
                  ></po-checkbox>
                }
                @case ('checkbox-group') {
                  <po-checkbox-group
                    [ngModel]="cell.value"
                    [ngModelOptions]="{ standalone: true }"
                    [p-options]="cell.options"
                    [p-indeterminate]="cell.indeterminate"
                    [p-columns]="cell.columns"
                    [p-size]="cell.size"
                    [p-label]="cell.label"
                    [p-label-text-wrap]="cell.labelWrap"
                    [p-compact-label]="cell.compactLabel"
                    [p-help]="cell.help"
                    [p-helper]="cell.helper"
                    [p-required]="cell.required"
                    [p-show-required]="cell.showRequired"
                    [p-optional]="cell.optional"
                    [p-disabled]="cell.disabled"
                    [disabled]="cell.disabled"
                  ></po-checkbox-group>
                }
                @case ('table') {
                  <po-table
                    [harnessTable]="cell"
                    [p-columns]="cell.columns"
                    [p-items]="cell.items"
                    [p-spacing]="cell.spacing"
                    [p-height]="cell.height"
                    [p-striped]="cell.striped"
                    [p-text-wrap]="cell.textWrap"
                    [p-sort]="cell.sort"
                    [p-selectable]="cell.selectable"
                    [p-single-select]="cell.singleSelect"
                    [p-hide-select-all]="cell.hideSelectAll"
                    [p-hide-columns-manager]="cell.hideColumnsManager ?? true"
                    [p-hide-table-search]="true"
                    [p-hide-detail]="cell.hideDetail"
                    [p-actions]="cell.actions ?? []"
                    [p-actions-right]="cell.actionRight"
                    [p-loading]="cell.loading"
                    [p-show-more-disabled]="cell.showMoreDisabled"
                    [p-loading-show-more]="cell.loadingShowMore"
                  >
                    <ng-template p-table-cell-template let-row="row" let-column="column">
                      <strong>{{ row[column.property] }}</strong>
                    </ng-template>
                  </po-table>
                }
                @case ('dropdown') {
                  <div [style.padding]="cell.padding">
                    <po-dropdown
                      [harnessDropdown]="cell"
                      [p-label]="cell.label"
                      [p-size]="cell.size"
                      [p-disabled]="cell.disabled"
                      [p-position]="cell.position"
                      [p-actions]="cell.actions"
                    ></po-dropdown>
                  </div>
                }
                @default {
                  <po-button
                    [p-kind]="cell.kind"
                    [p-danger]="cell.danger"
                    [p-size]="cell.size"
                    [p-icon]="cell.icon"
                    [p-label]="cell.label"
                    [p-disabled]="cell.disabled"
                    [p-loading]="cell.loading"
                    [p-aria-label]="cell.aria"
                  ></po-button>
                }
              }
            </div>
          }
        }
      </div>
    </div>
  `,
  styles: `
    #stage {
      box-sizing: border-box;
      width: max-content;
      padding: 24px;
      background: var(--color-neutral-light-00, #fff);
    }
    /* Colunas alinhadas e do tamanho do conteúdo mais largo de cada coluna (max-content): nada é cortado. */
    .grid {
      display: grid;
    }
    /* Sem \`width\` a célula cresce com o conteúdo. Com \`width\` (px) a largura é fixa (ex.: testar quebra de
       linha); se o conteúdo não couber, o assertGridNotClipped do teste falha em vez de cortar em silêncio. */
    .cell {
      box-sizing: border-box;
      padding: 8px;
    }
    /* Legenda da célula (faz parte do snapshot): duas linhas, quebra de linha do caption preservada. */
    .caption {
      margin-bottom: 6px;
      font: 10px/12px var(--font-family, MonaSans); /* fonte do tema (@font-face empacotado), nunca fonte do sistema */
      white-space: pre-line;
      color: #6b6b6b;
    }
  `
})
class HarnessComponent {
  private readonly themeService = inject(PoThemeService);
  private readonly params = new URLSearchParams(location.search);
  private readonly theme = this.params.get('theme') ?? 'light';

  // itens de grupo ganham `action` uma única vez (array novo a cada ciclo quebraria o p-buttons);
  // na tabela, `disabledWhen` vira a função `disabled` (colunas link e ações)
  readonly rows = JSON.parse(this.params.get('rows') ?? '[]').map((row: Array<any>) =>
    row.map(cell => {
      if (cell.component === 'table') {
        return {
          ...cell,
          columns: cell.columns?.map((c: any) => withDisabledWhen(c.type === 'link' ? { action: () => {}, ...c } : c)),
          actions: cell.actions?.map((a: object) => withDisabledWhen({ action: () => {}, ...a }))
        };
      }
      if (cell.component === 'dropdown') {
        return { ...cell, actions: (cell.actions ?? []).map(withNoopAction) };
      }
      return cell.items ? { ...cell, items: cell.items.map((i: object) => ({ action: () => {}, ...i })) } : cell;
    })
  );
  // colunas = nº de células da 1ª linha
  readonly columns = `repeat(${this.rows[0]?.length ?? 1}, max-content)`;

  constructor() {
    const dark = this.theme.endsWith('dark');
    const type = dark ? PoThemeTypeEnum.dark : PoThemeTypeEnum.light;
    if (this.theme.startsWith('deprecated')) {
      this.themeService.setTheme(poThemeDefaultDeprecated, type);
    } else {
      this.themeService.setDefaultTheme(type);
    }
    document.body.style.margin = '0';
    document.body.style.background = dark ? '#000' : '#fff';
  }
}

/** Cada tema usa o seu próprio CSS base do @po-ui/style, como um consumidor real faria. */
function loadBaseCss(theme: string): Promise<void> {
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = theme.startsWith('deprecated') ? '/po-theme-default-deprecated.css' : '/po-theme-default.css';
  document.head.appendChild(link);
  return new Promise((resolve, reject) => {
    link.onload = () => resolve();
    link.onerror = () => reject(new Error(`falha ao carregar ${link.href}`));
  });
}

loadBaseCss(new URLSearchParams(location.search).get('theme') ?? 'light')
  .then(() => bootstrapApplication(HarnessComponent))
  .catch(err => console.error(err));
