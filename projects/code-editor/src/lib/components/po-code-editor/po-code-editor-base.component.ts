import { Input, Directive } from '@angular/core';
import { ControlValueAccessor } from '@angular/forms';

import { PoCodeEditorRegisterableSuggestion } from './interfaces/po-code-editor-registerable-suggestion.interface';

const PO_CODE_EDITOR_THEMES = ['vs-dark', 'vs', 'hc-black'];
const PO_CODE_EDITOR_THEME_DEFAULT = 'vs';

/**
 * @description
 *
 * O `po-code-editor` é um componente para edição de código fonte baseado no Monaco Editor da Microsoft.
 *
 * Sendo assim, algumas configurações presentes no Monaco podem ser utilizadas aqui, como a escolha da linguagem
 * (utilizando o highlight syntax específico), escolha do tema e opção de diff, além de ser muito similar ao Visual
 * Studio Code, com autocomplete e fechamento automático de brackets.
 *
 * Este componente pode ser usado em qualquer situação que necessite de adição de códigos, como por exemplo, criar
 * receitas utilizando Terraform para gerenciar topologias.
 * É importante ressaltar que este não é um componente para edição de textos comuns.
 *
 * A largura do editor acompanha automaticamente o redimensionamento da janela ou do container pai. A altura é
 * definida pela propriedade `p-height`.
 *
 * O [(ngModel)] deve ser usado para manipular o conteúdo do po-code-editor, ou seja, tanto para incluir um conteúdo quanto
 * para recuperar o conteúdo do po-code-editor, utiliza-se uma variável passada por [(ngModel)].
 *
 * #### Adicionando o pacote @po-ui/ng-code-editor
 *
 * Para instalar o pacote `po-code-editor` em sua aplicação execute:
 *
 * ```shell
 * `ng add @po-ui/ng-code-editor`
 * ```
 *
 * O comando `ng add` do `Angular CLI`:
 * - inclui o `po-code-editor` no seu projeto;
 * - adiciona o módulo `PoCodeEditorModule`:;
 *
 * ```
 * // app.module.ts
 * ...
 * import { PoModule } from '@po-ui/ng-components';
 * import { PoCodeEditorModule } from '@po-ui/ng-code-editor';
 * ...
 * @NgModule({
 *   imports: [
 *     ...
 *     PoModule,
 *     PoCodeEditorModule
 *   ],
 *   ...
 * })
 * export class AppModule { }
 * ```
 *
 * - adiciona o tema PO UI e também o *asset* do Monaco no arquivo `angular.json`, conforme abaixo:
 *
 * <pre ngNonBindable>
 * ...
 * "assets": [
 *    { "glob": "&#42;&#42;/&#42;", "input": "node_modules/monaco-editor/min", "output": "/assets/monaco/" }
 *  ],
 * "styles": [
 *    "./node_modules/@po-ui/style/css/po-theme-default.min.css"
 * ]
 * ...
 * </pre>
 *
 * #### Content Security Policy (CSP)
 *
 * O `po-code-editor` é compatível com políticas de segurança restritivas (CSP) baseadas em *nonce*, sem a necessidade
 * de `'unsafe-inline'` em `script-src`, `style-src`, `style-src-elem` ou `style-src-attr`.
 *
 * O *nonce* é obtido do token `CSP_NONCE` do Angular, ou do atributo `ngCspNonce` em um elemento do `body`
 * (normalmente o `<app-root>`). Não existe configuração específica do PO UI para isso e não é necessário chamar
 * nenhum método ou informar nenhuma propriedade no componente.
 *
 * ```
 * <!-- index.html -->
 * <app-root ngCspNonce="NONCE_DA_REQUISICAO"></app-root>
 * ```
 *
 * ou
 *
 * ```
 * import { CSP_NONCE } from '@angular/core';
 *
 * providers: [{ provide: CSP_NONCE, useValue: nonceDaRequisicao }]
 * ```
 *
 * Quando o *nonce* é informado, o `po-code-editor`:
 *
 * - aplica o *nonce* no `<script>` do `loader.js` do Monaco e o repassa à configuração do *loader* (`cspNonce`), que
 * o aplica nos scripts que ele mesmo carrega;
 * - aplica o *nonce* nos elementos `<style>` criados pelo Monaco, inclusive no *shadow DOM* do menu de contexto;
 * - aplica, via CSSOM (`element.style`), os estilos que o Monaco define no atributo `style` dos elementos (posição das
 * linhas, números de linha, seleção, decorações e indicadores do modo de comparação), pois o *nonce* não se aplica a
 * atributos.
 *
 * Esses ajustes valem apenas para os elementos criados pelo Monaco e não alteram o restante da aplicação.
 *
 * **Pontos de atenção**
 *
 * - O valor informado deve ser o mesmo *nonce* enviado na política (`'nonce-...'`) da requisição atual.
 * - O Monaco é carregado apenas uma vez por carregamento da página, quando o primeiro `po-code-editor` é exibido.
 * Por isso, o *nonce* deve estar disponível antes disso.
 * - O Monaco deve ser servido a partir de `assets/monaco/vs`, como configurado pelo `ng add @po-ui/ng-code-editor`.
 * - Quando o *nonce* não é informado, o componente se comporta como antes: nenhum ajuste é aplicado.
 * - A política também precisa permitir os demais recursos do Monaco (por exemplo, `worker-src` e `font-src`). Valide
 * a política utilizada em um ambiente de teste antes de aplicá-la em produção.
 *
 * > **Atenção:** não utilize `'unsafe-inline'` em `style-src`, `style-src-elem` ou `style-src-attr` para contornar
 * > bloqueios do editor. Quando a diretiva possui um *nonce*, o navegador ignora o `'unsafe-inline'`; e, caso o *nonce*
 * > seja removido para que ele valha, qualquer estilo injetado passa a ser aceito, o que enfraquece a política.
 */
@Directive()
export abstract class PoCodeEditorBaseComponent implements ControlValueAccessor {
  editor: any;
  modifiedValue: string = '';
  value: any = '';

  private _height: number = 150;
  private _language = 'plainText';
  private _readonly: boolean = false;
  private _showDiff: boolean = false;
  private _suggestions: Array<PoCodeEditorRegisterableSuggestion>;
  private _theme = PO_CODE_EDITOR_THEME_DEFAULT;

  /**
   * @optional
   *
   * @description
   *
   * Linguagem na qual será apresentado o código fonte.
   * Para saber quais são as linguagens compatíveis, consulte a documentação oficial do
   * [**Monaco Editor**](https://microsoft.github.io/monaco-editor/).
   *
   * Também é possível adicionar uma nova linguagem personalizada utilizando o serviço:
   * [**po-code-editor-register**](https://po-ui.io/documentation/po-code-editor-register?view=doc).
   *
   * @default `plainText`
   */
  @Input('p-language') set language(language: string) {
    this._language = language && language.length ? language.trim() : 'plainText';

    if (this.editor && this._language) {
      this.setLanguage(this._language);
    }
  }

  get language(): string {
    return this._language;
  }

  /**
   * @optional
   *
   * @description
   *
   * Indica se o editor será aberto em modo de leitura.
   *
   * Neste caso, não é possível editar o código inserido.
   *
   * Obs: Esta propriedade não refletirá efeito se alterada após o carregamento do componente.
   *
   * @default `false`
   */
  @Input('p-readonly') set readonly(readonly: boolean) {
    this._readonly = <any>readonly === '' ? true : this.convertToBoolean(readonly);

    if (this.editor) {
      this.setReadOnly(readonly);
    }
  }

  get readonly(): boolean {
    return this._readonly;
  }

  /**
   * @optional
   *
   * @description
   *
   * Indica se o editor será aberto em modo de comparação.
   *
   * Caso esteja habilitada esta opção, então o [(ngModel)] deverá ser passado como um array, cuja primeira opção deve
   * conter uma string com o código original e na segunda posição uma string código modificado para efeito de
   * comparação. Neste caso, o usuário conseguirá editar apenas o código modificado e isso refletirá na segunda posição
   * do array consequentemente.
   *
   * Obs: Esta propriedade não refletirá efeito se alterada após o carregamento do componente.
   *
   * @default `false`
   */
  @Input('p-show-diff') set showDiff(showDiff: boolean) {
    this._showDiff = <any>showDiff === '' ? true : this.convertToBoolean(showDiff);
  }

  get showDiff(): boolean {
    return this._showDiff;
  }

  /**
   * @optional
   *
   * @description
   *
   * Lista de sugestões usadas pelo autocomplete dentro do editor.
   *
   * Para visualizar a lista de sugestões use o comando `CTRL + SPACE`.
   *
   * Caso o editor esteja usando uma linguagem que já tenha uma lista de sugestões predefinida, o valor passado será adicionado
   * a lista preexistente, aumentando as opções para o usuário.
   *
   * Caso tenha mais de um editor da mesma linguagem na aplicação, as sugestões serão adicionadas para que todos os editores da mesma linguagem
   * tenham as mesmas sugestões.
   *
   * ```
   *  <po-code-editor
   *    [p-suggestions]="[{ label: 'po', insertText: 'PO UI' }, { label: 'ng', insertText: 'Angular' }]">
   *  </po-code-editor>
   * ```
   *
   * Ao fornecer uma lista de sugestões é possível acelerar a escrita de scripts pelos usuários.
   */
  @Input('p-suggestions') set suggestions(values: Array<PoCodeEditorRegisterableSuggestion>) {
    this._suggestions = values;

    if (this.editor && this._suggestions) {
      this.setSuggestions(this._suggestions);
    }
  }

  get suggestions(): Array<PoCodeEditorRegisterableSuggestion> {
    return this._suggestions;
  }

  /**
   * @optional
   *
   * @description
   *
   * Define um tema para o editor.
   *
   * Temas válidos:
   *  - `vs-dark`
   *  - `vs`
   *  - `hc-black`
   *
   * É importante salientar que o tema será aplicados a todos os componentes po-code-editor existentes na tela,
   * ou seja, todas as instâncias do componente receberão o último tema atribuído ou o tema da última instância
   * criada.
   *
   * @default `vs`
   */
  @Input('p-theme') set theme(theme: string) {
    this._theme = PO_CODE_EDITOR_THEMES.includes(theme) ? theme : PO_CODE_EDITOR_THEME_DEFAULT;

    if (this.editor) {
      this.setTheme(theme);
    }
  }

  get theme(): string {
    return this._theme;
  }

  /**
   * @optional
   *
   * @description
   *
   * Define a altura do componente em pixels do po-code-editor.
   * A altura mínima é 150 pixels.
   */
  @Input('p-height') set height(height: string) {
    this._height = parseFloat(height) >= 150 ? parseFloat(height) : 150;
  }

  get height(): string {
    return `${this._height}px`;
  }

  /* istanbul ignore next */
  onTouched = (value: any) => {};
  /* istanbul ignore next */
  onChangePropagate = (value: any) => {};

  getOptions() {
    return { language: this.language, theme: this.theme, readOnly: this.readonly, automaticLayout: true };
  }

  registerOnChange(fn: any): void {
    this.onChangePropagate = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  protected convertToBoolean(val: any): boolean {
    if (typeof val === 'string') {
      val = val.toLowerCase().trim();
      return val === 'true' || val === 'on' || val === '';
    }

    if (typeof val === 'number') {
      return val === 1;
    }

    return !!val;
  }

  abstract writeValue(value: any);

  abstract setLanguage(value: any);

  abstract setTheme(value: any);

  abstract setReadOnly(value: any);

  abstract setSuggestions(value: any);
}
