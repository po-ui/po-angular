import { TemplateRef } from '@angular/core';
/**
 * @usedBy PoButtonGroupComponent
 *
 * @description
 *
 * Interface para os itens do `po-button-group`.
 */
export interface PoButtonGroupItem {
  /** Ação executada ao clicar sobre o botão. */
  action: Function;

  /**
   * @description
   *
   * Se verdadeiro, define o botão como desabilitado.
   *
   * > Por padrão esta propriedade é `false`.
   */
  disabled?: boolean;

  /**
   * Ícone exibido ao lado esquerdo do label do botão.
   *
   * É possível usar qualquer um dos ícones da [Biblioteca de ícones](https://po-ui.io/icons). conforme exemplo abaixo:
   * ```
   * buttons: Array<PoButtonGroupItem> = [
   *  { label: 'Button 1', action: this.action.bind(this), icon: 'an an-user' },
   * ];
   * ```
   * Também é possível utilizar outras fontes de ícones, por exemplo a biblioteca *Font Awesome*, da seguinte forma:
   * ```
   * buttons: Array<PoButtonGroupItem> = [
   *  { label: 'Button 1', action: this.action.bind(this), icon: 'fa fa-podcast' },
   * ];
   * ```
   * Outra opção seria a customização do ícone através do `TemplateRef`, conforme exemplo abaixo:
   *
   * component.html:
   * ```
   * <ng-template #iconTemplate>
   *  <ion-icon style="font-size: inherit" name="heart"></ion-icon>
   * </ng-template>
   * ```
   * component.ts:
   * ```
   * @ViewChild('iconTemplate', { static: true } ) iconTemplate : TemplateRef<void>;
   * buttons: Array<PoButtonGroupItem> = [];
   * ...
   *
   * this.buttons = [
   *   { label: 'Button 1', action: this.action.bind(this), icon: this.iconTemplate }
   * ];
   * ```
   * > Para o ícone enquadrar corretamente, deve-se utilizar `font-size: inherit` caso o ícone utilizado não aplique-o.
   */
  icon?: string | TemplateRef<void>;

  /** Label do botão. */
  label?: string;

  /** Define se o botão está selecionado. Utilizado juntamente à propriedade `p-toggle`. */
  selected?: boolean;

  /**
   * Define a mensagem a ser exibida ao posicionar o *mouse* sobre o botão.
   */
  tooltip?: string;

  /**
   * @optional
   *
   * @description
   *
   * Define a posição em que o tooltip do botão será exibido em relação a ele. Cada botão do grupo possui
   * a sua própria posição. O tooltip é rotacionado automaticamente para se adequar à tela, caso necessário.
   *
   * Posições válidas:
   * - `right`: Posiciona o tooltip no lado direito do botão.
   * - `right-bottom`: Posiciona o tooltip no lado direito inferior do botão.
   * - `right-top`: Posiciona o tooltip no lado direito superior do botão.
   * - `bottom`: Posiciona o tooltip abaixo do botão.
   * - `bottom-left`: Posiciona o tooltip abaixo e à esquerda do botão.
   * - `bottom-right`: Posiciona o tooltip abaixo e à direita do botão.
   * - `left`: Posiciona o tooltip no lado esquerdo do botão.
   * - `left-top`: Posiciona o tooltip no lado esquerdo superior do botão.
   * - `left-bottom`: Posiciona o tooltip no lado esquerdo inferior do botão.
   * - `top`: Posiciona o tooltip acima do botão.
   * - `top-right`: Posiciona o tooltip acima e à direita do botão.
   * - `top-left`: Posiciona o tooltip acima e à esquerda do botão.
   *
   * > Se não for informada ou se o valor for inválido, será utilizada a posição `bottom`.
   *
   * @default `bottom`
   */
  tooltipPosition?: string;
}
