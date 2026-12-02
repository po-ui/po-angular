/**
 * @usedBy PoHelperComponent, PoPageDefaultComponent
 *
 * @description
 *
 * Interface para configuração das opções de ajuda (*helper*).
 */
export interface PoHelperOptions {
  /**
   *
   * @optional
   *
   * @description
   *
   * Título do helper exibido no popover.
   */
  title?: string;

  /**
   *
   * @optional
   *
   * @description
   *
   * Texto explicativo exibido no popover.
   *
   * Suporta formatação básica com as tags `<b>` (negrito), `<strong>` (negrito), `<i>` (itálico), `<em>` (itálico) e
   * `<u>` (sublinhado).
   *
   * Também é possível quebrar linhas com `\n` ou `<br>` (também `<br/>`, `<br />` e em maiúsculas). Duas quebras
   * seguidas geram uma linha em branco. As demais tags são removidas.
   *
   * Exemplo:
   * ```typescript
   * content: 'Texto <b>importante</b> com <em>destaque</em> e <u>sublinhado</u>'
   * ```
   */
  content?: string;

  /**
   *
   * @optional
   *
   * @description
   *
   * Tipo do ícone exibido: `info` ou `help`.
   *
   * Quando o valor é `info`, o popover exibe apenas informações e não permite ações customizadas.
   *
   * Quando o valor é `help`, o popover pode exibir ações customizadas no rodapé.
   *
   * @default `help`
   */
  type?: 'info' | 'help';

  /**
   *
   * @optional
   *
   * @description
   *
   * Ação customizada exibida no rodapé do popover.
   * Compatível apenas com a propriedade type com o valor `help` e desconsiderada quando o type for `info`.
   *
   * Deve ser um objeto com as propriedades:
   * - `label`: Texto do botão.
   * - `action`: Função executada ao clicar no botão.
   *
   * Exemplo:
   * ```typescript
   * { label: 'Saiba mais', action: this.footerAction.bind(this)) }
   * ```
   */
  footerAction?: { label: string; action: Function };

  /**
   * @optional
   *
   * @description
   * Evento disparado ao clicar no ícone do helper.
   *
   * O conteúdo do popover não é exibido quando esta propriedade é definida, para controle total do evento pelo desenvolvedor.
   *
   * Pode ser uma função ou um `EventEmitter`.
   *
   * Exemplo:
   * ```
   * eventOnClick: (event) => {
   *  alert('Clicou no helper');
   *  console.log(event);
   * }
   * ```
   */
  eventOnClick?: Function;

  size?: string;
}
