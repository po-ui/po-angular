import { DOCUMENT } from '@angular/common';
import { CSP_NONCE, Inject, Injectable, Optional, Renderer2, RendererFactory2 } from '@angular/core';

import { PoDensityMode } from '../../enums/po-density-mode.enum';
import { applyCspNonce } from '../../utils/csp-nonce';
import { getA11yDefaultSize, getA11yLevel, PoUtils } from '../../utils/util';
import { PoThemeA11yEnum } from './enum/po-theme-a11y.enum';
import { PoThemeTypeEnum } from './enum/po-theme-type.enum';
import { poThemeDefaultAA } from './helpers/accessibilities/po-theme-default-aa.constant';
import { poThemeDefaultAAA } from './helpers/accessibilities/po-theme-default-aaa.constant';
import { poThemeDensity } from './helpers/accessibilities/po-theme-density.constant';
import { poThemeSharedBase } from './helpers/shared/base.constant';
import { poThemeDefault } from './helpers/po-theme-poui.constant';
import { poThemeDefaultDarkValuesAA } from './helpers/types/po-theme-dark-defaults-AA.constant';
import { poThemeDefaultDarkValues } from './helpers/types/po-theme-dark-defaults.constant';
import { poThemeDefaultLightValuesAA } from './helpers/types/po-theme-light-defaults-AA.constant';
import { poThemeDefaultLightValues } from './helpers/types/po-theme-light-defaults.constant';

import { poThemeDefaultAA as poThemeDefaultAADeprecated } from './helpers/deprecated/accessibilities/po-theme-default-aa.constant';
import { poThemeDefaultAAA as poThemeDefaultAAADeprecated } from './helpers/deprecated/accessibilities/po-theme-default-aaa.constant';
// import { poThemeDensity as poThemeDensityDeprecated } from './helpers/deprecated/accessibilities/po-theme-density.constant';
import { poThemeDefault as poThemeDefaultDeprecated } from './helpers/deprecated/po-theme-poui.constant';
import { poThemeDefaultDarkValuesAA as poThemeDefaultDarkValuesAADeprecated } from './helpers/deprecated/types/po-theme-dark-defaults-AA.constant';
import { poThemeDefaultDarkValues as poThemeDefaultDarkValuesDeprecated } from './helpers/deprecated/types/po-theme-dark-defaults.constant';
import { poThemeDefaultLightValuesAA as poThemeDefaultLightValuesAADeprecated } from './helpers/deprecated/types/po-theme-light-defaults-AA.constant';
import { poThemeDefaultLightValues as poThemeDefaultLightValuesDeprecated } from './helpers/deprecated/types/po-theme-light-defaults.constant';

import { PoThemeColor } from './interfaces/po-theme-color.interface';
import { PoThemeTokens } from './interfaces/po-theme-tokens.interface';
import { PoTheme, PoThemeActive } from './interfaces/po-theme.interface';

/**
 * @description
 *
 * O serviço `PoThemeService` permite customizar as cores do tema padrão do `PO-UI` e definir o nível de acessibilidade
 * mais adequado ao projeto.
 *
 * O nível **AAA** (padrão) garante maior contraste, áreas clicáveis amplas e espaçamentos maiores entre os elementos,
 * enquanto o nível **AA** mantém a conformidade com as diretrizes de acessibilidade, mas com proporções mais equilibradas
 * e contornos mais sutis.
 *
 * O serviço também possibilita configurar a **densidade de espaçamentos**, permitindo ajustar o espaço entre e dentro dos
 * componentes. Essa configuração pode ser utilizada com qualquer nível de acessibilidade.
 *
 * > **Importante:** o novo tema padrão do PO UI (EVO, `poThemeDefault`) tem duas partes: as **cores**, que vêm do CSS
 * `po-theme-default.min.css` do `@po-ui/style`, e os **ajustes de cada componente** (raios de borda, botão `glow`,
 * campos e outros), que são aplicados por este serviço. Para ter o tema EVO completo, basta importar o `PoModule` e
 * carregar o CSS `po-theme-default.min.css`: o `PoModule` já inicia o `PoThemeService`, que aplica os ajustes sozinho.
 * Use o `setTheme` para escolher o modo claro ou escuro, o nível de acessibilidade ou o tema depreciado. Se a aplicação
 * importar só módulos de componentes, sem o `PoModule` e sem injetar este serviço, ela recebe apenas as cores do EVO.
 *
 * > Observação: a customização das cores de `feedback` não é recomendada por motivos de acessibilidade e usabilidade.
 *
 * > Para saber mais sobre como customizar o tema padrão, consulte o item
 * [Customização de Temas usando o serviço PO-UI](guides/theme-service) na aba `Guias`.
 */

/**
 * @example
 *
 * <example name="po-theme-labs" title="PO Theme Labs">
 *  <file name="sample-po-theme-labs/sample-po-theme-labs.component.html"> </file>
 *  <file name="sample-po-theme-labs/sample-po-theme-labs.component.ts"> </file>
 * </example>
 *
 * @docsCategory services
 */
@Injectable({
  providedIn: 'root'
})
export class PoThemeService {
  private readonly renderer: Renderer2;
  private theme: PoTheme;

  /**
   * Temas embutidos conhecidos pelo serviço. Ao reidratar a preferência salva no
   * `localStorage`, as cores são sempre resolvidas a partir destas constantes (código atual),
   * evitando que valores de cor antigos persistidos sejam reaplicados.
   */
  private readonly builtInThemes: Array<PoTheme> = [poThemeDefault, poThemeDefaultDeprecated];

  constructor(
    @Inject(DOCUMENT) private readonly document: Document,
    rendererFactory: RendererFactory2,
    @Optional() @Inject(CSP_NONCE) private readonly cspNonce?: string | null
  ) {
    this.renderer = rendererFactory.createRenderer(null, null);

    const activeTheme = this.getThemeActive();
    if (activeTheme?.name) {
      this.persistThemeActive();
    }
    this.setDefaultBaseStyleForCurrentTheme();
  }

  /**
   * Aplica um tema ao componente de acordo com o tipo de tema e o nível de acessibilidade especificados.
   *
   * Este método configura o tema do componente com base no objeto `themeConfig` fornecido, no `themeType` e no `a11yLevel`.
   * Além disso, ele pode opcionalmente salvar a preferência de tema no localStorage, se solicitado.
   *
   * @param {PoTheme} themeConfig - Configuração de tema a ser aplicada ao componente.
   * @param {PoThemeTypeEnum} [themeType=PoThemeTypeEnum.light] - (Opcional) Tipo de tema, podendo ser 'light' (claro) ou 'dark' (escuro). O tema claro é o padrão.
   * @param {PoThemeA11yEnum} [a11yLevel=PoThemeA11yEnum.AAA] - (Opcional) Nível de acessibilidade dos componentes, podendo ser AA ou AAA. Padrão é AAA.
   * @param {boolean} [persistPreference=true] - (Opcional) Define se a preferência de tema deve ser salva no
   * localStorage para persistência. Por padrão é `true`, ou seja, a preferência será salva automaticamente.
   */
  setTheme(
    themeConfig: PoTheme,
    themeType: PoThemeTypeEnum = PoThemeTypeEnum.light,
    a11yLevel: PoThemeA11yEnum = PoThemeA11yEnum.AAA,
    persistPreference: boolean = true
  ): Promise<void> {
    // Temas customizados não resetam a base: o consumidor pode ter aplicado as próprias personalizações
    // no `#baseStyle` antes desta chamada (ex.: o THF aplica a base e o header e depois chama `setTheme`).
    if (this.builtInThemes.includes(themeConfig)) {
      this.resetBaseTheme();
    }
    // Change theme name, remove special characteres and number, replace space with dash
    this.formatTheme(themeConfig, themeType, a11yLevel);

    const _themeActive =
      Array.isArray(themeConfig.type) && themeConfig.type.length >= 1
        ? themeConfig.type.find(e => e.a11y === a11yLevel)
        : themeConfig.type;

    const _themeType = _themeActive[PoThemeTypeEnum[themeType]];
    if (!_themeType) {
      return;
    }

    const colorStyles = _themeType.color ? this.generateThemeStyles(_themeType.color) : '';
    const perComponentStyles = _themeType.perComponent ? this.generatePerComponentStyles(_themeType.perComponent) : '';
    const onRootStyles = _themeType.onRoot ? this.generateAdditionalStyles(_themeType.onRoot) : '';
    const additionalStyles = this.generateAdditionalStyles(_themeType);

    const combinedStyles = `
      :root.${themeConfig.name}-${PoThemeTypeEnum[themeType]}-${a11yLevel} {
        ${colorStyles}
        ${perComponentStyles}
        ${onRootStyles}
        ${additionalStyles}
      }`;

    this.applyThemeStyles(combinedStyles);

    const defaultSize = localStorage.getItem('po-default-size');
    this.setDataDefaultSizeHTML(defaultSize, a11yLevel);

    document.documentElement.setAttribute('data-a11y', a11yLevel === PoThemeA11yEnum.AAA ? 'AAA' : 'AA');
    this.changeThemeType(themeConfig, persistPreference);
    this.dispatchEvent(themeConfig);

    const densityMode = localStorage.getItem('po-density-mode');
    this.setDensityMode(densityMode);
  }

  private setDataDefaultSizeHTML(size: string, a11yLevel: string): void {
    if (size === 'small' && a11yLevel === PoThemeA11yEnum.AA) {
      document.documentElement.setAttribute('data-default-size', size);
    }
  }

  /**
   * Retorna o nível de acessibilidade configurado no tema.
   * Se não estiver configurado, retorna `AAA` como padrão.
   * @returns {PoThemeA11yEnum} O nível de acessibilidade, que pode ser `AA` ou `AAA`.
   */
  getA11yLevel(): PoThemeA11yEnum {
    return getA11yLevel();
  }

  /**
   * Define o tamanho `small` como padrão para componentes que não possuem um tamanho definido. Essa configuração é
   * aplicada globalmente apenas quando o nível de acessibilidade for `AA`. O valor definido é salvo no
   * `localStorage` sob a chave `po-default-size` e o atributo `data-default-size` é adicionado ao elemento HTML
   * para que os componentes possam aplicar o tamanho
   *
   * Exemplo de uso:
   *
   * ```typescript
   * import { poThemeDefault, PoThemeService, PoThemeTypeEnum, PoThemeA11yEnum } from '@po-ui/ng-components';
   *
   * private themeService = inject(PoThemeService);
   *
   * constructor() {
   *  this.themeService.setA11yDefaultSizeSmall(true);
   *  this.themeService.setTheme(poThemeDefault, PoThemeTypeEnum.light, PoThemeA11yEnum.AA);
   * }
   * ```
   *
   * > Para garantir que o tamanho `small` seja aplicado corretamente a todos os componentes, recomendamos
   * definir esta configuração **junto com o nível de acessibilidade `AA` na inicialização da aplicação**.
   * > Para ajustar a densidade visual dos componentes agrupadores (como pages, container, etc.), utilize também
   * o método `setDensityMode` conforme necessário.
   *
   * @param {boolean} enable Habilita ou desabilita o tamanho `small` globalmente.
   */
  setA11yDefaultSizeSmall(enable: boolean): boolean {
    const a11yLevel = this.getA11yLevel();

    if (!this.isValidA11yLevel(a11yLevel)) return false;

    const defaultSize = enable ? 'small' : 'medium';
    document.documentElement.setAttribute('data-default-size', defaultSize);

    if (a11yLevel === PoThemeA11yEnum.AA && enable) {
      if (localStorage.getItem('po-default-size') !== defaultSize) {
        localStorage.setItem('po-default-size', defaultSize);
      }
      return true;
    }

    localStorage.removeItem('po-default-size');

    return false;
  }

  /**
   * Retorna o modo de adensamento dos componentes agrupadores.
   * Se não estiver configurado, retorna `medium` como padrão.
   * @returns {PoDensityMode} O modo de adensamento, que pode ser `small` ou `medium`.
   */
  getDensityMode(): PoDensityMode {
    return PoUtils.getDensityMode();
  }

  /**
   * Aplica o modo de adensamento compacto (`small`) ou espaçoso (`medium`) para os componentes agrupadores,
   * independentemente do nível de acessibilidade. O valor definido é salvo no `localStorage` sob a chave
   * `po-density-mode`.
   *
   * @param {'small' | 'medium'} mode Define o modo de densidade: `small` para compacto, `medium` para espaçoso.
   * O valor padrão é `medium`.
   */
  setDensityMode(mode: string): void {
    if (!Object.values(PoDensityMode).includes(mode as PoDensityMode)) {
      mode = PoDensityMode.Medium;
    }

    localStorage.setItem('po-density-mode', mode);
    // `getDensityMode` lê este atributo
    document.documentElement.setAttribute('po-density-mode', mode);

    const styleElement = document.head.querySelector('#baseStyle');

    if (mode === PoDensityMode.Small) {
      // Repopula as regras base (ex.: border-radius) antes de aplicar os tokens de densidade,
      // garantindo que o modo compacto tenha a mesma base visual do modo espaçoso.
      this.setDefaultBaseStyleForCurrentTheme();

      const onRootTokens = {
        ...poThemeDefaultAA.onRoot,
        ...poThemeDensity.small
      };
      this.setPerComponentAndOnRoot(undefined, poThemeDefaultAA.perComponent, onRootTokens);
    } else {
      if (styleElement) {
        let css = styleElement.textContent;
        Object.keys(poThemeDensity.small).forEach(token => {
          const regex = new RegExp(`${token}:\\s*[^;]+;`, 'g');
          css = css.replace(regex, '');
        });
        styleElement.textContent = css;
      }
      this.setDefaultBaseStyleForCurrentTheme();
    }
  }

  /**
   * @docsPrivate
   * Retorna a preferência global de tamanho dos componentes.
   *
   * @returns `'small'` ou `'medium'`.
   */
  getA11yDefaultSize(): string {
    return getA11yDefaultSize();
  }

  /**
   * @docsPrivate
   *
   * Aplica estilos customizados para o componente e para o root HTML, utilizando os tokens definidos.
   *
   * Esse método é chamado para inserir ou atualizar estilos no DOM, aplicando tanto tokens de `onRoot` (ex: `--font-family: 'Roboto'`)
   * quanto estilos específicos de componentes (`perComponent`, como `po-listbox [hidden]: { display: 'flex !important' }`).
   *
   * O seletor CSS gerado leva em consideração o tema (`type`) e as configurações de acessibilidade (`a11y`) do tema ativo.
   * A classe do tema é aplicada no HTML e pode ser formatada como `html[class*="-light-AA"]` para personalizações
   * em temas específicos.
   *
   * @param {PoThemeActive} active - Configuração do tema ativo:
   * @param {any} perComponent - Objeto contendo os estilos específicos para componentes a serem aplicados.
   * @param {any} onRoot - Objeto contendo tokens de estilo que serão aplicados diretamente no seletor `:root` do HTML.
   * @param {string | Array<string>} [classPrefix] - Prefixo(s) de classe para direcionamento preciso.
   *
   * @example
   * #### 1. Com prefixo único
   * ```typescript
   * setPerComponentAndOnRoot(
   *   { type: 'dark', a11y: 'AA' },
   *   { 'po-input': { background: '#222' } },
   *   { '--text-color': '#fff' },
   *   'myTheme'
   * );
   * ```
   * **Saída:**
   * ```css
   * :root[class*="-dark-AA"][class*="myTheme"] {
   *   --text-color: #fff;
   *   po-input { background: #222; }
   * }
   * ```
   *
   * #### 2. Com múltiplos prefixos
   * ```typescript
   * setPerComponentAndOnRoot(
   *   { type: 'light' },
   *   null,
   *   { '--primary': '#3e8ed0' },
   *   ['myTheme', 'portal-v2']
   * );
   * ```
   * **Saída:**
   * ```css
   * :root[class*="-light"][class*="myTheme"],
   * :root[class*="-light"][class*="portal-v2"] {
   *   --primary: #3e8ed0;
   * }
   * ```
   *
   * - Quando usado com array, gera um seletor CSS com múltiplos targets (separados por vírgula).
   * - Mantém a especificidade original do tema (`[class*="-type-a11y"]`) combinada com cada prefixo.
   *
   */
  public setPerComponentAndOnRoot(
    active: PoThemeActive,
    perComponent: any,
    onRoot: any,
    classPrefix?: string | Array<string>
  ) {
    const perComponentStyles = perComponent ? this.generatePerComponentStyles(perComponent) : '';
    const onRootStyles = onRoot ? this.generateAdditionalStyles(onRoot) : '';

    let selector = ':root';
    const typeSelector = active?.type !== undefined ? `-${PoThemeTypeEnum[active.type]}` : '';
    const accessibilitySelector = active?.a11y !== undefined ? `-${PoThemeA11yEnum[active.a11y]}` : '';

    if (typeSelector && accessibilitySelector) {
      selector += `[class*="${typeSelector}${accessibilitySelector}"]`;
    } else if (!typeSelector && accessibilitySelector) {
      selector += `[class$="${accessibilitySelector}"]`;
    } else if (typeSelector) {
      selector += `[class*="${typeSelector}"]`;
    }

    if (classPrefix) {
      if (Array.isArray(classPrefix)) {
        selector = classPrefix.map(prefix => selector + `[class*="${prefix}"]`).join(', ');
      } else {
        selector += `[class*="${classPrefix}"]`;
      }
    }

    const styleCss = `
      ${selector} {
        ${perComponentStyles}
        ${onRootStyles}
      }
    `;

    let styleElement = this.document.head.querySelector('#baseStyle');
    if (!styleElement) {
      styleElement = this.renderer.createElement('style');
      applyCspNonce(styleElement, this.cspNonce, this.renderer);
      styleElement.id = 'baseStyle';
      this.renderer.appendChild(styleElement, this.renderer.createText(styleCss));
      this.renderer.insertBefore(this.document.head, styleElement, this.document.head.firstChild);
    } else {
      if (!styleElement.textContent.includes(styleCss.trim())) {
        this.renderer.appendChild(styleElement, this.renderer.createText(styleCss));
      }
    }
  }

  /**
   * @docsPrivate
   *
   * Gera estilos adicionais com base nos tokens de tema fornecidos, excluindo os tokens de cor.
   * @param theme Os tokens de tema contendo os estilos adicionais a serem gerados.
   * @returns Uma string contendo os estilos adicionais formatados.
   */
  private generateAdditionalStyles(theme: PoThemeTokens): string {
    return Object.entries(theme)
      .filter(([key]) => !['color', 'perComponent', 'onRoot'].includes(key))
      .map(([key, value]) => `${key}: ${value};`)
      .join(' ');
  }

  /**
   * @docsPrivate
   *
   * Aplica os estilos de tema ao documento.
   * @param styleCss Os estilos CSS a serem aplicados.
   */
  private applyThemeStyles(styleCss: string): void {
    const styleElement = this.createStyleElement(styleCss, 'theme');
    const existingStyleElement = document.head.querySelector('#theme');

    if (existingStyleElement) {
      this.renderer.removeChild(document.head, existingStyleElement);
    }

    const existingBaseStyle = document.head.querySelector('#baseStyle');
    const referenceNode = existingBaseStyle ? existingBaseStyle.nextSibling : document.head.firstChild;

    this.renderer.insertBefore(document.head, styleElement, referenceNode);
  }

  private changeThemeType(theme: PoTheme, persistPreference: boolean = true) {
    this.cleanThemeActive(persistPreference);

    if (persistPreference) {
      this.setThemeLocal(theme);
    }

    document
      .getElementsByTagName('html')[0]
      .classList.add(
        ...[
          `${theme.name}-${PoThemeTypeEnum[this.getActiveTypeFromTheme(theme.active)]}-${PoThemeA11yEnum[this.getActiveA11yFromTheme(theme.active)]}`
        ]
      );
  }

  /**
   * Restaura e aplica as preferências visuais do usuário para o tema da aplicação, garantindo que essas preferências
   * sejam persistidas no `localStorage` para uso em recarregamentos futuros.
   *
   * @returns {PoTheme} O tema atualmente aplicado.
   */
  persistThemeActive() {
    const _theme = this.getThemeActive();
    const activeA11y = this.getActiveA11yFromTheme(_theme.active);
    this.setTheme(_theme, this.getActiveTypeFromTheme(_theme.active), activeA11y);

    const defaultSize = this.getA11yDefaultSize();
    localStorage.setItem('po-default-size', defaultSize);
    this.setDataDefaultSizeHTML(defaultSize, activeA11y);

    const densityMode = localStorage.getItem('po-density-mode');
    localStorage.setItem('po-density-mode', densityMode);

    return _theme;
  }

  private formatTheme(themeConfig, themeType, a11yLevel) {
    themeConfig.name = this.normalizeThemeName(themeConfig.name);
    themeConfig.active = { type: themeType, a11y: a11yLevel };
    this.theme = themeConfig;
  }

  /**
   * @docsPrivate
   *
   * Normaliza o nome do tema para a forma utilizada na classe/seletor aplicado ao `<html>`:
   * minúsculas, sem caracteres não alfabéticos e com espaços trocados por hífen.
   * Ex.: `'po-theme'` -> `'potheme'`.
   */
  private normalizeThemeName(name: string): string {
    return name
      .toLowerCase()
      .replace(/[^a-zA-Z ]/g, '')
      .replace(/\s+/g, '-');
  }

  applyTheme(theme?: any): any {
    const _localTheme = this.getThemeActive();

    if (!theme) {
      if (_localTheme) {
        this.persistThemeActive();
        return _localTheme;
      }
      return undefined;
    }

    const _type = this.getActiveTypeFromTheme(theme.active);
    const _accessibility = this.getActiveA11yFromTheme(theme.active);

    if (_localTheme && JSON.stringify(_localTheme) === JSON.stringify(theme)) {
      this.persistThemeActive();
      return _localTheme;
    }

    this.formatTheme(theme, _type, _accessibility);
    this.setTheme(theme, _type, _accessibility);
    return theme;
  }

  /**
   * Altera o tipo do tema armazenado e aplica os novos estilos ao documento.
   *
   * Este método altera o tipo do tema armazenado ativo (light/dark)
   *
   * @param {PoThemeTypeEnum} themeType O tipo de tema a ser aplicado, light ou dark.
   */
  changeCurrentThemeType(type: PoThemeTypeEnum): void {
    const _theme = this.getThemeActive();
    typeof _theme.active === 'object' ? (_theme.active.type = type) : (_theme.active = type);
    this.changeThemeType(_theme);
    this.dispatchEvent(_theme);
  }

  /**
   * Método remove o tema armazenado e limpa todos os estilos de tema
   * aplicados ao documento.
   *
   * @param {boolean} [persistPreference=true] - (Opcional) Define se a preferência de tema não deve ser mantida no localStorage para persistência. `true` para remover, `false` para manter.
   */
  cleanThemeActive(persistPreference: boolean = true): void {
    // Sufixo existentes hoje
    const themeSuffixes = ['-light-', '-dark-'];
    const htmlElement = document.getElementsByTagName('html')[0];

    // Converte `classList` em um array e remove as classes que terminam com os sufixos especificados
    Array.from(htmlElement.classList).forEach(className => {
      if (themeSuffixes.some(suffix => className.includes(suffix))) {
        htmlElement.classList.remove(className);
      }
    });

    // Remove o tema ativo do localStorage
    if (persistPreference) {
      localStorage.removeItem('totvs-theme');
    }
  }

  private getActiveTypeFromTheme(active): PoThemeTypeEnum {
    return typeof active === 'object' ? active.type : active;
  }

  private getActiveA11yFromTheme(active): PoThemeA11yEnum {
    return typeof active === 'object' ? active.a11y : PoThemeA11yEnum.AAA;
  }

  private isValidA11yLevel(level: string | null): boolean {
    return level === PoThemeA11yEnum.AA || level === PoThemeA11yEnum.AAA;
  }

  /**
   * @docsPrivate
   *
   * Este método define um dados do tema e o armazena.
   * @param theme Os tokens de tema contendo os estilos adicionais a serem gerados.
   */
  private setThemeLocal(theme: PoTheme): void {
    if (theme) {
      localStorage.setItem('totvs-theme', JSON.stringify(theme));
      this.theme = theme;
    }
  }

  /**
   * Retorna o tema ativo como um observable. Este método funcionará apenas se o tema estiver armazenado no `localStorage`.
   *
   * @returns {PoTheme} Tema ativo.
   */
  getThemeActive(): PoTheme {
    try {
      const themeData = JSON.parse(localStorage.getItem('totvs-theme'));
      // Reidrata a preferência salva resolvendo as cores a partir da constante atual
      // (código), preservando apenas o estado ativo (type/a11y). Evita reaplicar
      // valores de cor antigos que ficaram no cache do localStorage.
      const resolvedTheme = this.resolveBuiltInTheme(themeData);
      if (resolvedTheme && JSON.stringify(resolvedTheme) !== JSON.stringify(this.theme)) {
        this.theme = resolvedTheme;
      }
    } catch (error) {
      console.error('Erro ao obter o tema do armazenamento local:', error);
    }
    return this.theme;
  }

  /**
   * @docsPrivate
   *
   * Dado o tema persistido no `localStorage`, retorna a constante de tema embutida
   * correspondente (pelo `name`) com os valores de cor atuais do código, preservando o
   * estado ativo (`type`/`a11y`) salvo. Caso não seja um tema embutido conhecido (ex.: tema
   * customizado do consumidor), retorna o próprio objeto persistido inalterado.
   *
   * @param persistedTheme Tema lido do `localStorage`.
   * @returns {PoTheme} Tema resolvido para aplicação.
   */
  private resolveBuiltInTheme(persistedTheme: PoTheme): PoTheme {
    if (!persistedTheme?.name) {
      return persistedTheme;
    }

    const persistedName = this.normalizeThemeName(persistedTheme.name);
    const knownTheme = this.builtInThemes.find(theme => this.normalizeThemeName(theme.name) === persistedName);
    if (!knownTheme) {
      return persistedTheme;
    }

    return { ...knownTheme, active: persistedTheme.active ?? knownTheme.active };
  }

  /**
   * @docsPrivate
   *
   * Gera estilos CSS com base nos tokens de cores fornecidos.
   * @param css Os tokens de cor a serem usados para gerar os estilos.
   * @param id id do style a ser aplicado.
   * @returns Uma string contendo os estilos CSS gerados.
   */
  private createStyleElement(css: string, id: string): HTMLStyleElement {
    const styleElement = this.renderer.createElement('style');
    applyCspNonce(styleElement, this.cspNonce, this.renderer);
    styleElement.id = id;
    this.renderer.appendChild(styleElement, this.renderer.createText(css));
    return styleElement;
  }

  /**
   * @docsPrivate
   *
   * Gera estilos CSS com base nos tokens de cores fornecidos.
   * @param themeColor Os tokens de cor a serem usados para gerar os estilos.
   * @returns Uma string contendo os estilos CSS gerados.
   */
  private generateThemeStyles(themeColor: PoThemeColor): string {
    const selectBgIconStyle = this.getSelectBgIconsStyle(themeColor);

    return [
      Object.entries(themeColor)
        .flatMap(([type, values]) =>
          Object.entries(values).flatMap(([tonality, tonalityValues]) => {
            if (type === 'action') {
              return [`--color-${type}-${tonality}: ${tonalityValues};`];
            } else if (type === 'categorical' || type === 'categorical-overlay') {
              return [`--color-caption-${type}-${tonality}: ${tonalityValues};`];
            } else {
              return Object.entries(tonalityValues).map(
                ([level, colorValue]) => `--color-${type}-${tonality}-${level}: ${colorValue};`
              );
            }
          })
        )
        .join(''),
      selectBgIconStyle
    ].join('');
  }

  /**
   * @docsPrivate
   *
   * Gera estilos CSS com base nos tokens per Component fornecidos.
   * @param themePerComponent Os tokens de cor a serem usados para gerar os estilos.
   * @returns Uma string contendo os estilos CSS gerados.
   */
  private generatePerComponentStyles(themePerComponent: any): string {
    return Object.entries(themePerComponent)
      .flatMap(([type, values]) =>
        Object.entries(values).flatMap(([level, colorValue]) => [`${type} {${level}: ${colorValue};};`])
      )
      .join('');
  }

  /**
   * Define o tema atual como o tema "PoUI Padrão".
   *
   * @param {PoThemeTypeEnum} type O tipo de Tema a ser aplicado, light / dark.
   */
  setDefaultTheme(type: PoThemeTypeEnum): void {
    this.setTheme(poThemeDefault, type);
  }

  /**
   * @docsPrivate
   *
   * Retorna o estilo CSS para o fundo dos ícones do componente po-select, com base nas cores do tema.
   *
   * @param {PoThemeColor} themeColor - Objeto contendo as cores do tema.
   * @returns {string} - Estilo CSS para o fundo dos ícones do po-select.
   */
  private getSelectBgIconsStyle(themeColor: PoThemeColor): string {
    let selectBgIcon = '';

    if (themeColor?.brand?.['01']?.dark) {
      const selector = 'po-select .po-select-phosphor';
      selectBgIcon += `${selector} { --background-image: url(${this.getSelectBgIcon(themeColor.neutral.dark[70])}); };`;
    }

    if (themeColor?.feedback?.negative?.base) {
      selectBgIcon += `po-select.ng-dirty.ng-invalid select.po-select-phosphor { background-image: url(${this.getSelectBgIcon(themeColor.feedback.negative.base)}); };`;
    }

    if (themeColor?.neutral?.light?.['30']) {
      selectBgIcon += `po-select select.po-select-phosphor:disabled { background-image: url(${this.getSelectBgIcon(themeColor.neutral.light['30'])}); };`;
    }

    return selectBgIcon;
  }

  /**
   * @docsPrivate
   *
   * Retorna a imagem SVG utilizada como fundo do po-select.
   *
   * @param {string} color Cor da Imagem - Utilizada no atributo 'fill'.
   * @returns {string} Imagem SVG utilizada no po-select.
   */
  private getSelectBgIcon(color: string): string {
    let svg: string;

    svg = `"data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 256 256' fill='${color.replace('#', '%23')}' `;
    svg = svg.concat(`xmlns='http://www.w3.org/2000/svg'%3E%3Cpath `);
    svg = svg.concat(
      `d='M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z'`
    );
    svg = svg.concat(`%3E%3C/path%3E%3C/svg%3E");`);

    return svg;
  }

  private dispatchEvent(theme: any) {
    const evento = new CustomEvent('PoUiThemeChange', { detail: theme });
    window.dispatchEvent(evento);
  }

  /**
   * Define o tipo (light/dark) quando um tema está sendo aplicado.
   *
   * @param {PoTheme} theme - Objeto contendo as definições de tema a serem aplicadas no componente.
   * @param {PoThemeTypeEnum} [themeType=PoThemeTypeEnum.light] - (Opcional) Tipo de tema a ser aplicado, podendo ser 'light' (claro) ou 'dark' (escuro). Por padrão, o tema claro é aplicado.
   */
  setThemeType(theme: PoTheme, themeType: PoThemeTypeEnum = PoThemeTypeEnum.light) {
    const _accessibility = typeof theme.active === 'object' ? theme.active.a11y : PoThemeA11yEnum.AAA;
    this.setTheme(theme, themeType, _accessibility);
  }

  /**
   *  Define o tipo (light/dark) para um tema já ativo.
   *
   * @param {PoThemeTypeEnum} [themeType=PoThemeTypeEnum.light] - (Opcional) Tipo de tema a ser aplicado, podendo ser 'light' (claro) ou 'dark' (escuro). Por padrão, o tema claro é aplicado.
   */
  setCurrentThemeType(themeType: PoThemeTypeEnum = PoThemeTypeEnum.light) {
    const _theme = this.getThemeActive();
    this.setThemeType(_theme, themeType);
  }

  /**
   * Define o nível de acessibilidade quando um tema está sendo aplicado.
   *
   * @param {PoTheme} theme - Objeto contendo as definições de tema a serem aplicadas no componente.
   * @param {PoThemeA11yEnum} [a11y=PoThemeA11yEnum.AAA] - (Opcional) Nível de acessibilidade dos componentes podendo ser
   * AA ou AAA. Por padrão a acessibilidade é AAA.
   */
  setThemeA11y(theme: PoTheme, a11y: PoThemeA11yEnum = PoThemeA11yEnum.AAA) {
    const _type = (typeof theme.active === 'object' ? theme.active.type : theme.active) || 0;
    this.setTheme(theme, _type, a11y);
  }

  /**
   * Define o nível de acessibilidade para um tema já ativo.
   *
   * @param {PoThemeA11yEnum} [a11y=PoThemeA11yEnum.AAA] - (Opcional) Nível de acessibilidade dos componentes podendo ser
   * AA ou AAA. Por padrão a acessibilidade é AAA.
   */
  setCurrentThemeA11y(a11y: PoThemeA11yEnum = PoThemeA11yEnum.AAA) {
    const _theme = this.getThemeActive();
    this.setThemeA11y(_theme, a11y);
  }

  public resetBaseTheme() {
    const styleElement = this.document.head.querySelector('#baseStyle');
    if (styleElement) {
      styleElement.textContent = '';
    }
  }

  private setDefaultBaseStyleForCurrentTheme() {
    const themeActive = this.getThemeActive();

    if (themeActive) {
      const currentThemeName = this.normalizeThemeName(themeActive.name ?? '');
      const normalizedDeprecatedThemeName = this.normalizeThemeName(poThemeDefaultDeprecated.name);

      if (currentThemeName === normalizedDeprecatedThemeName) {
        this.setDefaultBaseStyleDeprecated();
      } else {
        this.setDefaultBaseStyle(this.inheritsDefaultStyle(themeActive));
      }
      return;
    }

    // Sem tema ativo, a base segue o CSS estático carregado pela aplicação. Só o CSS do tema padrão atual
    // declara `--po-theme-name: default`; qualquer outro CSS (tema legado, `@totvs/po-theme` ou temas
    // customizados gerados antes do token) recebe a base legada.
    if (this.getStaticThemeName() === this.normalizeThemeName(poThemeDefault.name)) {
      this.setDefaultBaseStyle();
    } else {
      this.setDefaultBaseStyleDeprecated();
    }
  }

  /**
   * @docsPrivate
   *
   * Retorna o nome do tema declarado pelo CSS estático carregado na aplicação, lido do token `--po-theme-name`.
   * É usado quando não há tema ativo (nenhuma chamada a `setTheme` e nada salvo no `localStorage`), para que a
   * base de estilos corresponda ao CSS que a aplicação carrega.
   *
   * Retorna string vazia quando o token não está disponível (ex.: CSS sem o token ou ambiente sem `window`).
   */
  private getStaticThemeName(): string {
    const view = this.document.defaultView;
    if (!view?.getComputedStyle) {
      return '';
    }

    return view.getComputedStyle(this.document.documentElement).getPropertyValue('--po-theme-name').trim();
  }

  /**
   * @docsPrivate
   *
   * Indica se o tema herda a identidade visual do tema padrão. Temas sem a propriedade
   * `inheritDefaultStyle` herdam (comportamento padrão).
   */
  private inheritsDefaultStyle(theme: PoTheme): boolean {
    return theme?.inheritDefaultStyle !== false;
  }

  /**
   * @docsPrivate
   *
   * Aplica a base de estilos do tema padrão.
   *
   * A identidade visual (`poThemeSharedBase`) fica apenas no seletor `:root`, que tem a menor especificidade da
   * base. Assim, qualquer personalização aplicada com `setPerComponentAndOnRoot`, em qualquer nível, prevalece
   * sobre ela. As fontes do tema padrão não são aplicadas aqui: elas vêm do CSS do `@po-ui/style`.
   *
   * @param inheritIdentity Quando `false`, aplica apenas os estilos estruturais, sem a identidade visual.
   */
  private setDefaultBaseStyle(inheritIdentity: boolean = true) {
    // set triple A for all themes (its the base theme)
    // result: :root
    this.setPerComponentAndOnRoot(
      undefined,
      inheritIdentity
        ? { ...poThemeSharedBase.perComponent, ...poThemeDefaultAAA.perComponent }
        : poThemeDefaultAAA.perComponent,
      inheritIdentity ? { ...poThemeSharedBase.onRoot, ...poThemeDefaultAAA.onRoot } : poThemeDefaultAAA.onRoot
    );

    // set double A
    // result: :root[class$="-AA"]
    this.setPerComponentAndOnRoot({ a11y: PoThemeA11yEnum.AA }, poThemeDefaultAA.perComponent, poThemeDefaultAA.onRoot);

    // set Light mode values
    // result: :root[class*="-light"]
    this.setPerComponentAndOnRoot(
      { type: PoThemeTypeEnum.light },
      poThemeDefaultLightValues.perComponent,
      poThemeDefaultLightValues.onRoot
    );

    // set Light mode values AA
    // result: :root[class*="-light-AA"]
    this.setPerComponentAndOnRoot(
      { type: PoThemeTypeEnum.light, a11y: PoThemeA11yEnum.AA },
      poThemeDefaultLightValuesAA.perComponent,
      poThemeDefaultLightValuesAA.onRoot
    );

    // set Dark mode values
    // result: :root[class*="-dark"]
    this.setPerComponentAndOnRoot(
      { type: PoThemeTypeEnum.dark },
      poThemeDefaultDarkValues.perComponent,
      poThemeDefaultDarkValues.onRoot
    );

    // set Dark mode values AA
    // result: :root[class*="-dark-AA"]
    this.setPerComponentAndOnRoot(
      { type: PoThemeTypeEnum.dark, a11y: PoThemeA11yEnum.AA },
      poThemeDefaultDarkValuesAA.perComponent,
      poThemeDefaultDarkValuesAA.onRoot
    );
  }

  private setDefaultBaseStyleDeprecated() {
    this.resetBaseTheme();

    // set triple A for all themes (its the base theme)
    // result: :root
    this.setPerComponentAndOnRoot(
      undefined,
      poThemeDefaultAAADeprecated.perComponent,
      poThemeDefaultAAADeprecated.onRoot
    );

    // set double A
    // result: :root[class*="-AA"]
    this.setPerComponentAndOnRoot(
      { a11y: PoThemeA11yEnum.AA },
      poThemeDefaultAADeprecated.perComponent,
      poThemeDefaultAADeprecated.onRoot
    );

    // set Light mode values
    // result: :root[class*="-light"]
    this.setPerComponentAndOnRoot(
      { type: PoThemeTypeEnum.light },
      poThemeDefaultLightValuesDeprecated.perComponent,
      poThemeDefaultLightValuesDeprecated.onRoot
    );

    // set Light mode values AA
    // result: :root[class*="-light-AA"]
    this.setPerComponentAndOnRoot(
      { type: PoThemeTypeEnum.light, a11y: PoThemeA11yEnum.AA },
      poThemeDefaultLightValuesAADeprecated.perComponent,
      poThemeDefaultLightValuesAADeprecated.onRoot
    );

    // set Dark mode values
    // result: :root[class*="-dark"]
    this.setPerComponentAndOnRoot(
      { type: PoThemeTypeEnum.dark },
      poThemeDefaultDarkValuesDeprecated.perComponent,
      poThemeDefaultDarkValuesDeprecated.onRoot
    );

    // set Dark mode values
    // result: :root[class*="-dark-AA"]Add commentMore actions
    this.setPerComponentAndOnRoot(
      { type: PoThemeTypeEnum.dark, a11y: PoThemeA11yEnum.AA },
      poThemeDefaultDarkValuesAADeprecated.perComponent,
      poThemeDefaultDarkValuesAADeprecated.onRoot
    );
  }
}
