import {
  ChangeDetectorRef,
  Directive,
  EventEmitter,
  HostBinding,
  HostListener,
  input,
  Input,
  Output
} from '@angular/core';
import { AbstractControl, ControlValueAccessor, Validator } from '@angular/forms';

import { convertToBoolean, getDefaultSizeFn, isEquals, validateSizeFn, PoUtils } from '../../../utils/util';
import { PoValidators } from '../validators';

import { PoFieldSize } from '../../../enums/po-field-size.enum';
import { poLocaleDefault } from '../../../services/po-language/po-language.constant';
import { PoLanguageService } from '../../../services/po-language/po-language.service';
import { PoModalAction } from '../../po-modal';
import { PoProgressAction } from '../../po-progress';
import { PoUploadFileRestrictions } from './interfaces/po-upload-file-restriction.interface';
import { PoUploadLiterals } from './interfaces/po-upload-literals.interface';
import { PoUploadFile } from './po-upload-file';
import { PoUploadStatus } from './po-upload-status.enum';
import { PoUploadService } from './po-upload.service';
import { PoHelperOptions } from '../../po-helper';

export const poUploadLiteralsDefault = {
  en: <PoUploadLiterals>{
    files: 'files',
    folders: 'folders',
    selectFile: 'Select file',
    selectFiles: 'Select files',
    selectFolder: 'Select folder',
    startSending: 'Start sending',
    dragFilesHere: 'Drag files here',
    dragFoldersHere: 'Drag folders here',
    selectFilesOnComputer: 'or select files on your computer',
    selectFolderOnComputer: 'or select folder on your computer',
    dropFilesHere: 'Drop files here',
    dropFoldersHere: 'Drop folders here',
    invalidDropArea: '{0} were not dropped in the correct area',
    invalidFileType: 'Failed to load {0} file(s) as it is not the allowed file type.',
    invalidAmount: 'Failed to load {0} file(s), as it exceeds the limit amount of files.',
    invalidFormat: 'Failed to load {0} file(s), as it does not match the format(s): {1}.',
    invalidSize: 'Failed to load {0} files(s), as it is not the allowed size: from {1} to {2}.',
    numberOfFilesAllowed: '{0} file(s) allowed',
    allowedFormats: 'Accepted file formats: {0}.',
    allowedFileSizeRange: 'Size limit per file: from {0} to {1}',
    maxFileSizeAllowed: 'Size limit per file: {0} maximum',
    minFileSizeAllowed: 'Size limit per file: {0} minimum',
    errorOccurred: 'An error has occurred',
    sentWithSuccess: 'Sent with success',
    doneText: 'Done',
    uploadingText: 'Uploading',
    tryAgain: 'Try again',
    close: 'Close file',
    preview: 'Preview',
    thumbnail: 'thumbnail',
    continue: 'Continue'
  },
  es: <PoUploadLiterals>{
    files: 'archivos',
    folders: 'carpetas',
    selectFile: 'Seleccionar archivo',
    selectFiles: 'Seleccionar archivos',
    selectFolder: 'Seleccionar carpeta',
    startSending: 'Iniciar carga',
    dragFilesHere: 'Arrastra los archivos aquí',
    dragFoldersHere: 'Arrastra las carpetas aquí',
    selectFilesOnComputer: 'o selecciona los archivos en tu computadora',
    selectFolderOnComputer: 'o selecciona la carpeta en tu computadora',
    dropFilesHere: 'Deja los archivos aquí',
    dropFoldersHere: 'Deja las carpetas aquí',
    invalidDropArea: 'Los {0} no se insertaron en la ubicación correcta',
    invalidFileType: 'Error al cargar {0} archivo (s) ya que no es el tipo de archivo permitido',
    invalidAmount: 'Error al cargar {0} archivo (s) ya que excede la cantidad limite de archivos.',
    invalidFormat: 'Error al cargar {0} archivo (s) ya que no coincide con el formato (s): {1}.',
    invalidSize: 'Error al cargar {0} archivo (s) ya que no cumple con el tamaño permitido: desde {1} hasta {2}.',
    numberOfFilesAllowed: '{0} archivo(s) permitido(s)',
    allowedFormats: 'Formatos aceptados: {0}.',
    allowedFileSizeRange: 'Limite de tamaño de archivo: desde {0} hasta {1}',
    maxFileSizeAllowed: 'Limite de tamaño de archivo: hasta {0}',
    minFileSizeAllowed: 'Limite de tamaño de archivo: minimo {0}',
    errorOccurred: 'Ocurrio un error',
    sentWithSuccess: 'Enviado con éxito',
    doneText: 'Hecho',
    uploadingText: 'Subiendo',
    tryAgain: 'Inténtalo de nuevo',
    close: 'Cerrar archivo',
    preview: 'Vista previa',
    thumbnail: 'miniatura',
    continue: 'Continuar'
  },
  pt: <PoUploadLiterals>{
    files: 'arquivos',
    folders: 'diretórios',
    selectFile: 'Selecionar arquivo',
    selectFiles: 'Selecionar arquivos',
    selectFolder: 'Selecionar pasta',
    startSending: 'Iniciar envio',
    dragFilesHere: 'Arraste os arquivos aqui',
    dragFoldersHere: 'Arraste as pastas aqui',
    selectFilesOnComputer: 'ou selecione os arquivos no computador',
    selectFolderOnComputer: 'ou selecione a pasta no computador',
    dropFilesHere: 'Solte os arquivos aqui',
    dropFoldersHere: 'Solte as pastas aqui',
    invalidDropArea: 'Os {0} não foram inseridos no local correto',
    invalidFileType: 'Falha ao carregar {0} arquivo (s), pois não é o tipo de arquivo permitido',
    invalidAmount: 'Falha ao carregar {0} arquivo(s), pois excede(m) a quantidade limite de arquivos.',
    invalidFormat: 'Falha ao carregar {0} arquivo(s), pois não corresponde(m) ao(s) formato(s): {1}.',
    invalidSize: 'Falha ao carregar {0} arquivo(s), pois não atende ao tamanho permitido: {1} até {2}.',
    numberOfFilesAllowed: 'Quantidade máxima: {0} arquivo(s)',
    allowedFormats: 'Formatos adotados: {0}.',
    allowedFileSizeRange: 'Limite de tamanho por arquivo: de {0} até {1}',
    maxFileSizeAllowed: 'Limite de tamanho por arquivo: até {0}',
    minFileSizeAllowed: 'Limite de tamanho por arquivo: no mínimo {0}',
    errorOccurred: 'Ocorreu um erro',
    sentWithSuccess: 'Enviado com sucesso',
    doneText: 'Concluido',
    uploadingText: 'Enviando',
    tryAgain: 'Tente novamente',
    close: 'Fechar arquivo',
    preview: 'Pré-visualizar',
    thumbnail: 'miniatura',
    continue: 'Continuar'
  },
  ru: <PoUploadLiterals>{
    files: 'файлы',
    folders: 'папки с файлами',
    selectFile: 'Выберите файл',
    selectFiles: 'Выберите файлы',
    selectFolder: 'Выберите папку с файлами',
    startSending: 'Начать загрузку',
    dragFilesHere: 'Перетащите файлы сюда',
    dragFoldersHere: 'Перетащите сюда папки',
    selectFilesOnComputer: 'или выберите файлы на компьютере',
    selectFolderOnComputer: 'или выберите папку на вашем компьютере',
    dropFilesHere: 'Оставьте файлы здесь',
    dropFoldersHere: 'Перетащите сюда папки',
    invalidDropArea: '{0} не были вставлены в правильном месте.',
    invalidFileType: 'Не удалось загрузить файлы {0}, так как это неверный тип файла',
    invalidAmount: 'Não foi possível carregar os arquivos {0} porque eles excederam o limite de arquivos.',
    invalidFormat: 'Не удалось загрузить файлы {0}, так как они не соответствуют формату (ам): {1}.',
    invalidSize: 'Не удалось загрузить файлы {0}, поскольку они не соответствуют разрешенному размеру: от {1} до {2}.',
    numberOfFilesAllowed: 'Максимальное количество: {0} файлов',
    allowedFormats: 'Форматы приняты: {0}.',
    allowedFileSizeRange: 'Ограничение размера файла: от {0} до {1}',
    maxFileSizeAllowed: 'Ограничение размера файла: до {0}',
    minFileSizeAllowed: 'Ограничение размера файла: не менее {0}',
    errorOccurred: 'Произошла ошибка.',
    sentWithSuccess: 'Успешно отправлено',
    doneText: 'Сделанный',
    uploadingText: 'Загрузка',
    tryAgain: 'Попробуйте еще раз',
    close: 'Закрыть файл',
    preview: 'Просмотр',
    thumbnail: 'миниатюра',
    continue: 'Продолжить'
  }
};

const poUploadFormFieldDefault = 'files';

const poUploadMaxFileSize = 31457280; // 30MB
const poUploadMinFileSize = 0;

/**
 * @description
 *
 * O componente `po-upload` permite que o usuário envie arquivo(s) ao servidor e acompanhe o progresso.
 * Este componente também possibilita algumas configurações como:
 *  – Envio de diretórios, onde ele acessa o diretório selecionado assim como seus sub-diretórios;
 *  - Múltipla seleção, onde o usuário pode enviar mais de um arquivo ao servidor.
 *  - Auto envio, onde o arquivo é enviado imediatamente após a seleção do usuário, não necessitando que o usuário
 * clique em enviar.
 *  - Restrições de formatos de arquivo e tamanho.
 *  - Função de sucesso que será disparada quando os arquivos forem enviados com sucesso.
 *  - Função de erro que será disparada quando houver erro no envio dos arquivos.
 *  - Permite habilitar uma área onde os arquivos podem ser arrastados.
 *
 * #### Tokens customizáveis
 *
 * É possível alterar o estilo do componente usando os seguintes tokens (CSS):
 *
 * > Para maiores informações, acesse o guia [Personalizando o Tema Padrão com Tokens CSS](https://po-ui.io/guides/theme-customization).
 *
 * | Propriedade                            | Descrição                                             | Valor Padrão                                      |
 * |----------------------------------------|-------------------------------------------------------|---------------------------------------------------|
 * | **FIELD CONTAINER**                    |                                                       |                                                   |
 * | `--field-container-title-justify`      | Alinhamento horizontal do título (`justify-content`)  | `space-between`                                   |
 * | `--field-container-title-flex`         | Flex do título (`flex`)                               | `1 auto`                                          |
 * | **TEXT SUPPORT**                       |                                                       |                                                   |
 * | `--font-family-text-support`           | Família tipográfica usada no texto de suporte         | `var(--font-family-theme)`                        |
 * | `--text-color-text-support`            | Cor da fonte no texto de suporte                      | `var(--color-neutral-dark-90)`                    |
 * | **UPLOAD CONTENT**                     |                                                       |                                                   |
 * | `--background-color-content` &nbsp;    | Cor de fundo                                          | `var(--color-neutral-light-10)`                   |
 * | `--border-color-content`               | Cor da borda                                          | `var(--color-neutral-light-20)`                   |
 * | `--border-radius-content`              | Contém o valor do raio dos cantos do elemento         | `var(--border-radius-md)`                         |
 * | `--text-color-file-name`               | Cor do texto do nome do arquivo                       | `var(--color-neutral-dark-90)`                    |
 * | `--font-family-file-name`              | Família tipográfica usada no texto do arquivo         | `var(--font-family-theme)`                        |
 * | `--text-color-info-bar`                | Cor do texto de informação                            | `var(--color-neutral-mid-60)`                     |
 * | `--font-family-info-bar`               | Família tipográfica usada no texto de informação      | `var(--font-family-theme)`                        |
 * | **ERROR STATE**                        |                                                       |                                                   |
 * | `--background-color-content-error`     | Cor de fundo do container de erro                     | `var(--color-neutral-light-00)`                   |
 * | `--border-color-content-error`         | Cor da borda do container de erro                     | `var(--color-feedback-negative-base)`             |
 * | `--text-color-error`                   | Cor do texto do container de erro                     | `var(--color-feedback-negative-dark)`             |
 * | `--color-icon-error`                   | Cor do ícone no estado de erro                        | `var(--color-feedback-negative-base)`             |
 * | `--font-family-error`                  | Família tipográfica usada no texto de erro            | `var(--font-family-theme)`                        |
 * | **UPLOADED STATE**                     |                                                       |                                                   |
 * | `--background-color-content-uploaded`  | Cor de fundo do container com status de enviado       | `var(--color-neutral-light-00)`                   |
 * | `--border-color-content-uploaded`      | Cor da borda do container com status de enviado       | `var(--color-neutral-light-20)`                   |
 * | **INTERACTIVE STATE**                  |                                                       |                                                   |
 * | `--text-color-file-name-interactive`   | Cor do texto do nome do arquivo quando interativo     | `var(--color-action-default)`                     |
 * | **THUMBNAIL**                          |                                                       |                                                   |
 * | `--color-icon-thumbnail`               | Cor do ícone na thumbnail                             | `var(--color-action-default)`                     |
 * | `--border-width-thumbnail`             | Tamanho da fonte na thumbnail                         | `var(--border-width-sm)`                          |
 * | `--border-radius-thumbnail`            | Contém o valor do raio dos cantos na thumbnail        | `var(--border-radius-md)`                         |
 * | `--background-color-thumbnail`         | Cor de fundo na thumbnail                             | `var(--color-neutral-light-05)`                   |
 * | **Focused**                            |                                                       |                                                   |
 * | `--outline-color-focused`              | Cor do outline do estado de focus                     | `var(--color-action-focus)`                       |
 */
@Directive()
export abstract class PoUploadBaseComponent implements ControlValueAccessor, Validator {
  // Propriedade interna que define se o ícone de ajuda adicional terá cursor clicável (evento) ou padrão (tooltip).
  @Input() additionalHelpEventTrigger: string | undefined;

  /**
   *
   * @deprecated v23.x.x use `p-helper`
   *
   * @optional
   *
   * @description
   * Exibe um ícone de ajuda adicional, com o texto desta propriedade sendo passado para o popover do componente `po-helper`.
   * **Como boa prática, indica-se utilizar um texto com até 140 caracteres.**
   * Aceita quebras de linha com `\n` ou `<br>`, da mesma forma que o `content` de `p-helper`.
   * > Requer um recuo mínimo de 8px se o componente estiver próximo à lateral da tela.
   *
   * > Essa propriedade está **depreciada** e será removida na versão `23.x.x`. Recomendamos utilizar a propriedade `p-helper` que oferece mais recursos e flexibilidade.
   */
  @Input('p-additional-help-tooltip') additionalHelpTooltip?: string;

  /**
   * @optional
   *
   * @description
   *
   * Define que o popover (`p-helper`) será incluído no body da página e não dentro do componente. Essa
   * opção pode ser necessária em cenários com containers que possuem scroll ou overflow escondido, garantindo o
   * posicionamento correto do tooltip próximo ao elemento.
   *
   * > Quando utilizado com `p-helper`, leitores de tela como o NVDA podem não ler o conteúdo do popover.
   *
   * @default `false`
   */
  @Input({ alias: 'p-append-in-body', transform: convertToBoolean }) appendBox?: boolean = false;

  /**
   * @optional
   *
   * @description
   *
   * Aplica foco no elemento ao ser iniciado.
   *
   * > Caso mais de um elemento seja configurado com essa propriedade, apenas o último elemento declarado com ela terá o foco.
   *
   * @default `false`
   */
  @Input({ alias: 'p-auto-focus', transform: convertToBoolean }) autoFocus: boolean = false;

  /**
   * @optional
   *
   * @description
   *
   * Define em *pixels* a altura da área onde podem ser arrastados os arquivos. A altura mínima aceita é `160px`.
   *
   * > Esta propriedade funciona somente se a propriedade `p-drag-drop` estiver habilitada.
   *
   * @default `320`
   */
  @Input('p-drag-drop-height') dragDropHeight: number;

  /** Rótulo do campo. */
  @Input('p-label') label?: string;

  /**
   * @optional
   *
   * @description
   * Define se o título do campo será exibido de forma compacta.
   *
   * Quando habilitado (`true`), o modo compacto afeta o conjunto composto por:
   * - `po-label`
   * - `p-requirement (showRequired)`
   * - `po-helper`
   *
   * Ou seja, todos os elementos relacionados ao título do campo
   * (rótulo, indicador de obrigatoriedade e componente auxiliar) passam
   * a seguir o comportamento de layout compacto.
   *
   * Também é possível definir esse comportamento de forma global,
   * uma única vez, na folha de estilo geral da aplicação, por meio
   * da customização dos tokens CSS:
   *
   * - `--field-container-title-justify`
   * - `--field-container-title-flex`
   *
   * Exemplo:
   *
   * ```
   * :root {
   *   --field-container-title-justify: flex-start;
   *   --field-container-title-flex: 0 1 auto;
   * }
   * ```
   *
   * Dessa forma, o layout compacto passa a ser o padrão da aplicação,
   * sem a necessidade de definir a propriedade individualmente em cada campo.
   *
   * @default `false`
   */
  compactLabel = input<boolean, unknown>(false, { alias: 'p-compact-label', transform: convertToBoolean });

  /**
   * @description
   *
   * Texto de apoio para o campo.
   *
   * Para quebrar linhas, utilize `\n` ou a tag `<br>` (também aceita `<br/>` e `<br />`). Duas quebras seguidas
   * geram uma linha em branco. Qualquer outra tag HTML é exibida como texto.
   *
   * Exemplo:
   * ```html
   * <po-upload p-help="Formato aceito: CSV<br>Separador: ponto e vírgula"></po-upload>
   * ```
   */
  @Input('p-help') help?: string;

  /** URL que deve ser feita a requisição com os arquivos selecionados. */
  @Input('p-url') url: string;

  /** Define o valor do atributo `name` do componente. */
  @Input('name') name: string = 'file';

  /**
   * @optional
   *
   * @description
   *
   * Define se o envio do arquivo será automático ao selecionar o mesmo.
   *
   * > Esta propriedade funciona somente se a propriedade `p-url` tiver um valor atribuído.
   *
   * @default `false`
   */
  @Input('p-auto-upload') autoUpload?: boolean = false;

  /**
   * @optional
   *
   * @description
   *
   * Desabilita botão de remover o(s) arquivo(s) selecionado(s).
   *
   * @default `false`
   */
  @Input({ alias: 'p-disabled-remove-file', transform: convertToBoolean }) disabledRemoveFile: boolean = false;

  /**
   * @optional
   *
   * @description
   *
   * Define se a indicação de campo opcional será exibida.
   *
   * > Não será exibida a indicação se:
   *  - O campo conter `p-required`;
   *  - Não possuir `p-help` e/ou `p-label`.
   *
   * @default `false`
   */
  @Input('p-optional') optional: boolean;

  /**
   * @optional
   *
   * @description
   *
   * Exibe a pré-visualização de imagens ao anexá-las.
   *
   * > Propriedade funciona apenas em arquivos de formato de imagem (`.png`, `.jpg`, `.jpeg` e `.gif`).
   * Será ignorada em outros tipos de arquivo.
   *
   * @default `true`
   */
  @Input('p-show-thumbnail') showThumbnail: boolean = true;

  /** Objeto que contém os cabeçalhos que será enviado na requisição dos arquivos. */
  @Input('p-headers') headers: { [name: string]: string | Array<string> };

  /**
   * @optional
   *
   * @description
   *
   * Define se a propriedade `p-url` é obrigatória.
   *
   * Caso a propriedade seja definida como `false`:
   * - o botão de "Selecionar arquivo" ficará habilitado mesmo sem a propriedade `p-url` definida.
   * - o botão "Iniciar envio" ficará oculto até que a propriedade `p-url` seja definida.
   *
   * > Se utilizada com a propriedade `p-auto-upload` definida como `true` será necessário definir a propriedade `p-url`.
   *
   * @default `true`
   */
  @HostBinding('attr.p-required-url')
  @Input({ alias: 'p-required-url', transform: convertToBoolean })
  requiredUrl: boolean = true;

  /**
   * @optional
   *
   * @description
   *
   * Define as opções do componente de ajuda (po-helper) que será exibido ao lado do label quando a propriedade `p-label` for definida, ou, ao lado do componente na ausência da propriedade `p-label`.
   * > Para mais informações acesse: https://po-ui.io/documentation/po-helper.
   *
   * > Ao configurar esta propriedade, o antigo ícone de ajuda adicional (`p-additional-help-tooltip` e `p-additional-help`) será ignorado.
   */
  poHelperComponent = input<PoHelperOptions | string>(undefined, { alias: 'p-helper' });

  /**
   * @optional
   *
   * @description
   *
   * Habilita a quebra automática do texto da propriedade `p-label`. Quando `p-label-text-wrap` for verdadeiro, o texto que excede
   * o espaço disponível é transferido para a próxima linha em pontos apropriados para uma
   * leitura clara.
   *
   * @default `false`
   */
  labelTextWrap = input<boolean>(false, { alias: 'p-label-text-wrap' });

  /**
   *
   * @deprecated v23.x.x use `p-helper`
   *
   * @optional
   *
   * @description
   * Evento disparado ao clicar no ícone de ajuda adicional.
   *
   * > Essa propriedade está **depreciada** e será removida na versão `23.x.x`. Recomendamos utilizar a propriedade `p-helper` que oferece mais recursos e flexibilidade.
   */
  @Output('p-additional-help') additionalHelp = new EventEmitter<any>();

  /**
   * @optional
   *
   * @description
   *
   * Define uma ação personalizada no componente `po-upload`, adicionando um botão no canto inferior direito
   * de cada barra de progresso associada aos arquivos enviados ou em envio.
   *
   * A ação deve implementar a interface **PoProgressAction**, permitindo configurar propriedades como:
   * - `label`: Texto do botão.
   * - `icon`: Ícone a ser exibido no botão.
   * - `type`: Tipo de botão (ex.: `danger` ou `default`).
   * - `disabled`: Indica se o botão deve estar desabilitado.
   * - `visible`: Indica se o botão deve estar visível.
   *
   * **Exemplo de uso:**
   *
   * ```html
   * <po-upload
   *  [p-custom-action]="customAction"
   *  (p-custom-action-click)="onCustomActionClick($event)">
   * </po-upload>
   * ```
   *
   * ```typescript
   * customAction: PoProgressAction = {
   *   label: 'Baixar',
   *   icon: 'an an-download',
   *   type: 'default',
   *   visible: true
   * };
   *
   * onCustomActionClick(file: PoUploadFile) {
   *   console.log(`Ação personalizada clicada para o arquivo: ${file.name}`);
   * }
   * ```
   */
  @Input('p-custom-action') customAction?: PoProgressAction;

  /**
   * @optional
   *
   * @description
   *
   * Define uma ou duas ações personalizadas do modal de pré-visualização, adicionando um botão ou dois botões no canto inferior direito
   * do modal.
   *
   * A ação deve implementar a interface **PoModalAction**, permitindo configurar propriedades como:
   * - `label`: Texto do botão.
   * - `action`: Ícone a ser exibido no botão.
   * - `danger`: Define a propriedade `p-danger` do botão.
   * - `disabled`: Indica se o botão deve estar desabilitado.
   * - `visible`: Indica se o botão deve estar visível.
   *
   * **Exemplo de uso:**
   *
   * ```html
   * <po-upload
   *  [p-custom-modal-actions]="customActions"
   * </po-upload>
   * ```
   *
   * ```typescript
   * customActions:  Array<PoModalAction> = [
   *  { label: 'Confirmar', action: this.confirmModal.bind(this) },
   *  { label: 'Cancelar', action: this.closeModal.bind(this) }
   *];
   *
   * ```
   */
  @Input('p-custom-modal-actions') customModalActions?: Array<PoModalAction>;

  /**
   * @optional
   *
   * @description
   *
   * Evento emitido ao clicar na ação personalizada configurada no `p-custom-action`.
   *
   * O evento retorna o arquivo associado à barra de progresso onde a ação foi clicada,
   * permitindo executar operações específicas para aquele arquivo.
   *
   * **Exemplo de uso:**
   *
   * ```html
   * <po-upload
   *  [p-custom-action]="customAction"
   *  (p-custom-action-click)="onCustomActionClick($event)">
   * </po-upload>
   * ```
   *
   * ```typescript
   * customAction: PoProgressAction = {
   *   label: 'Baixar',
   *   icon: 'an an-download',
   *   type: 'default',
   *   visible: true
   * };
   *
   * onCustomActionClick(file: PoUploadFile) {
   *   console.log(`Ação personalizada clicada para o arquivo: ${file.name}`);
   *   // Lógica para download do arquivo
   *   this.downloadFile(file);
   * }
   *
   * downloadFile(file: PoUploadFile) {
   *   // Exemplo de download
   *   console.log(`Iniciando o download do arquivo: ${file.name}`);
   * }
   * ```
   */
  @Output('p-custom-action-click') customActionClick: EventEmitter<any> = new EventEmitter();

  /**
   * @optional
   *
   * @description
   * Evento disparado quando uma tecla é pressionada enquanto o foco está no componente.
   * Retorna um objeto `KeyboardEvent` com informações sobre a tecla.
   */
  @Output('p-keydown') keydown: EventEmitter<KeyboardEvent> = new EventEmitter<KeyboardEvent>();

  /**
   * @optional
   *
   * @description
   *
   * Função que será executada no momento de realizar o envio do arquivo,
   * onde será possível adicionar informações ao parâmetro que será enviado na requisição.
   * É passado por parâmetro um objeto com o arquivo e as propriedades data e extraFormData,
   * que serão enviadas em conjunto com o arquivo na requisição, por exemplo:
   *
   * > data, nesta propriedade pode ser informado algum dado
   * ```
   *   event.data = {id: 'id do usuário'};
   * ```
   * > extraFormData, nesta propriedade pode ser informado algum dado solicitado pela API
   * > que não possa estar no objeto `data`, assim o conteúdo sará extraído do objeto e
   * > enviado como parâmetro
   * ```
   *   event.extraFormData = {id: 'id do usuário'};
   * ```
   */
  @Output('p-upload') onUpload: EventEmitter<any> = new EventEmitter<any>();

  /**
   * @optional
   *
   * @description
   *
   * Evento será disparado ao clicar no ícone de fechar.
   * > Por parâmetro será passado o objeto do arquivo.
   */
  @Output('p-cancel') onCancel: EventEmitter<any> = new EventEmitter<any>();

  /**
   * @optional
   *
   * @description
   *
   * Evento será disparado ao abrir o modal de pré-visualização.
   * > Por parâmetro será passado o objeto do arquivo.
   */
  @Output('p-open-modal-preview') onOpenModalPreview: EventEmitter<any> = new EventEmitter<any>();

  /**
   * @optional
   *
   * @description
   *
   * Evento será disparado ao clicar no ícone de remover.
   * > Por parâmetro será passado o objeto do arquivo.
   */
  @Output('p-remove') onRemove: EventEmitter<any> = new EventEmitter<any>();

  /**
   * @optional
   *
   * @description
   *
   * Evento será disparado quando ocorrer algum erro no envio do arquivo.
   * > Por parâmetro será passado o objeto do retorno que é do tipo `HttpErrorResponse`.
   */
  @Output('p-error') onError: EventEmitter<any> = new EventEmitter<any>();

  /**
   * @optional
   *
   * @description
   *
   * Evento será disparado quando o envio do arquivo for realizado com sucesso.
   * > Por parâmetro será passado o objeto do retorno que é do tipo `HttpResponse`.
   */
  @Output('p-success') onSuccess: EventEmitter<any> = new EventEmitter<any>();

  /**
   * @optional
   *
   * @description
   *
   * Função para atualizar o ngModel do componente, necessário quando não for utilizado dentro da *tag* `form`.
   *
   * Na versão 12.2.0 do Angular a verificação `strictTemplates` vem true como default. Portanto, para utilizar
   * two-way binding no componente deve se utilizar da seguinte forma:
   *
   * ```
   * <po-upload ... [ngModel]="UploadModel" (ngModelChange)="uploadModel = $event"> </po-upload>
   * ```
   *
   */
  @Output('ngModelChange') ngModelChange: EventEmitter<any> = new EventEmitter<any>();

  allowedExtensions: string;
  currentFiles: Array<PoUploadFile>;

  canHandleDirectory: boolean;
  displayAdditionalHelp: boolean = false;
  onModelChange: any;

  protected extensionNotAllowed = 0;
  protected quantityNotAllowed = 0;
  protected sizeNotAllowed = 0;
  protected onModelTouched: any = null;

  private _directory?: boolean;
  private _disabled?: boolean;
  private _dragDrop?: boolean = false;
  private _fileRestrictions?: PoUploadFileRestrictions;
  private _formField?: string;
  private _hideRestrictionsInfo?: boolean;
  private _hideSelectButton?: boolean;
  private _hideSendButton?: boolean;
  private _isMultiple?: boolean;
  private _literals?: any;
  private _loading: boolean = false;
  private _required?: boolean;
  private _size?: string = undefined;
  private _initialSize?: string = undefined;
  private readonly language: string;
  private validatorChange: any;

  /**
   * @optional
   *
   * @description
   *
   * Permite a seleção de diretórios contendo um ou mais arquivos para envio.
   *
   * > A habilitação desta propriedade se restringe apenas à seleção de diretórios.
   *
   * > Definição não suportada pelo browser **Internet Explorer**, todavia será possível a seleção de arquivos padrão.
   *
   * @default `false`
   */
  @Input({ alias: 'p-directory', transform: convertToBoolean }) set directory(value: boolean) {
    this._directory = value;

    this.canHandleDirectory = this._directory && !PoUtils.isIE() && !PoUtils.isMobile();
    this.setDirectoryAttribute(this.canHandleDirectory);
  }

  get directory() {
    return this._directory;
  }

  /**
   * @optional
   *
   * @description
   *
   * Exibe a área onde é possível arrastar e selecionar os arquivos. Quando estiver definida, omite o botão para seleção de arquivos
   * automaticamente.
   *
   * > Recomendamos utilizar apenas um `po-upload` com esta funcionalidade por tela.
   *
   * @default `false`
   */
  @Input({ alias: 'p-drag-drop', transform: convertToBoolean }) set dragDrop(value: boolean) {
    this._dragDrop = value;
  }

  get dragDrop() {
    return this._dragDrop;
  }

  /**
   * @optional
   *
   * @description
   *
   * Oculta visualmente as informações de restrições para o upload.
   *
   * @default `false`
   */
  @Input({ alias: 'p-hide-restrictions-info', transform: convertToBoolean }) set hideRestrictionsInfo(value: boolean) {
    this._hideRestrictionsInfo = value;
  }

  get hideRestrictionsInfo() {
    return this._hideRestrictionsInfo;
  }

  /**
   * @optional
   *
   * @description
   *
   * Omite o botão de seleção de arquivos.
   *
   * > Caso o valor definido seja `true`, caberá ao desenvolvedor a responsabilidade
   * pela chamada do método `selectFiles()` para seleção de arquivos.
   *
   * @default `false`
   */
  @Input({ alias: 'p-hide-select-button', transform: convertToBoolean }) set hideSelectButton(value: boolean) {
    this._hideSelectButton = value;
  }
  get hideSelectButton(): boolean {
    return this._hideSelectButton;
  }

  /**
   * @optional
   *
   * @description
   *
   * Omite o botão de envio de arquivos.
   *
   * > Caso o valor definido seja `true`, caberá ao desenvolvedor a responsabilidade
   * pela chamada do método `sendFiles()` para envio do(s) arquivo(s) selecionado(s).
   *
   * @default `false`
   */
  @Input({ alias: 'p-hide-send-button', transform: convertToBoolean }) set hideSendButton(value: boolean) {
    this._hideSendButton = value;
  }
  get hideSendButton(): boolean {
    return this._hideSendButton;
  }

  /**
   * @optional
   *
   * @description
   *
   * Objeto com as literais usadas no `po-upload`.
   *
   * Existem duas maneiras de customizar o componente:
   *
   * - passando um objeto implementando a interface `PoUploadLiterals` com todas as literais disponíveis;
   * - passando apenas as literais que deseja customizar:
   *   ```
   *    const customLiterals: PoUploadLiterals = {
   *      folders: 'Pastas',
   *      selectFile: 'Buscar arquivo',
   *      startSending: 'Enviar'
   *    };
   *   ```
   *
   * E para carregar as literais customizadas, basta apenas passar o objeto para o componente:
   *
   * ```
   * <po-upload
   *   [p-literals]="customLiterals">
   * </po-upload>
   * ```
   *
   * > O objeto padrão de literais será traduzido de acordo com o idioma do *browser* (pt, en, es, ru).
   */
  @Input('p-literals') set literals(value: PoUploadLiterals) {
    if (value instanceof Object && !(value instanceof Array)) {
      this._literals = {
        ...poUploadLiteralsDefault[poLocaleDefault],
        ...poUploadLiteralsDefault[this.language],
        ...value
      };
    } else {
      this._literals = poUploadLiteralsDefault[this.language];
    }
  }
  get literals() {
    return this._literals || poUploadLiteralsDefault[this.language];
  }

  /**
   * @optional
   *
   * @description
   *
   * Objeto que segue a definição da interface `PoUploadFileRestrictions`,
   * que possibilita definir tamanho máximo/mínimo e extensão dos arquivos permitidos.
   */
  @Input('p-restrictions') set fileRestrictions(restrictions: PoUploadFileRestrictions) {
    this._fileRestrictions = this.initRestrictions(restrictions);

    this.setAllowedExtensions(restrictions);
  }

  get fileRestrictions(): PoUploadFileRestrictions {
    return this._fileRestrictions;
  }

  /**
   * @optional
   *
   * @description
   *
   * Nome do campo de formulário que será enviado para o serviço informado na propriedade `p-url`.
   *
   * @default `files`
   */
  @Input('p-form-field') set formField(value: string) {
    this._formField = value && typeof value === 'string' ? value : poUploadFormFieldDefault;

    this.getUploadService().formField = this.formField;
  }

  get formField(): string {
    return this._formField;
  }

  /**
   * @optional
   *
   * @description
   *
   * Indica que o campo será desabilitado.
   */
  @Input({ alias: 'p-disabled', transform: convertToBoolean }) set disabled(value: boolean) {
    this._disabled = value;

    this.validateModel(this.currentFiles);
  }

  get disabled() {
    return this._disabled;
  }

  /**
   * @optional
   *
   * @description
   * Exibe um ícone de carregamento no botão `Selecionar arquivo`, à esquerda do texto, sinalizando que uma operação está em andamento.
   *
   * > Incompatível com `p-drag-drop` e `p-hide-select-button`, pois o estado de loading depende da exibição do botão `Selecionar arquivo`.
   *
   * @default `false`
   */
  @Input({ alias: 'p-loading', transform: convertToBoolean })
  set loading(value: boolean) {
    this._loading = value;
    this.cd?.markForCheck();
  }

  get loading(): boolean {
    return this._loading;
  }

  get isDisabled(): boolean {
    return this.disabled || this.loading;
  }

  /**
   * @optional
   *
   * @description
   *
   * Define se pode selecionar mais de um arquivo.
   *
   * > Se utilizada a `p-directory`, habilita-se automaticamente esta propriedade.
   */
  @Input({ alias: 'p-multiple', transform: convertToBoolean }) set isMultiple(value: boolean) {
    this._isMultiple = value;
  }

  get isMultiple() {
    return this.canHandleDirectory ? true : this._isMultiple;
  }

  /**
   * @optional
   *
   * @description
   *
   * Define que o campo será obrigatório.
   *
   * @default `false`
   */
  @Input({ alias: 'p-required', transform: convertToBoolean }) set required(required: boolean) {
    this._required = required;

    this.validateModel(this.currentFiles);
  }

  get required() {
    return this._required;
  }

  /**
   * Define se a indicação de campo obrigatório será exibida.
   *
   * > Não será exibida a indicação se:
   * - Não possuir `p-help` e/ou `p-label`.
   */
  @Input('p-show-required') showRequired: boolean = false;

  /**
   * @optional
   *
   * @description
   *
   * Define o tamanho e as ações do componente:
   * - `small`: altura do button como 32px (disponível apenas para acessibilidade AA).
   * - `medium`: altura do button como 44px.
   *
   * > Caso a acessibilidade AA não esteja configurada, o tamanho `medium` será mantido.
   * Para mais detalhes, consulte a documentação do [po-theme](https://po-ui.io/documentation/po-theme).
   *
   * @default `medium`
   */
  set size(value: string) {
    this._initialSize = value;
    this.applySizeBasedOnA11y();
  }

  @Input('p-size')
  @HostBinding('attr.p-size')
  get size(): string {
    return this._size ?? getDefaultSizeFn(PoFieldSize);
  }

  constructor(
    protected uploadService: PoUploadService,
    languageService: PoLanguageService,
    protected cd: ChangeDetectorRef
  ) {
    this.language = languageService.getShortLanguage();
  }

  @HostListener('window:PoUiThemeChange')
  protected onThemeChange(): void {
    this.applySizeBasedOnA11y();
  }

  // Função implementada do ControlValueAccessor
  // Usada para interceptar os estados de habilitado via forms api
  setDisabledState(isDisabled: boolean) {
    this.disabled = isDisabled;
    this.cd.markForCheck();
  }

  registerOnChange(fn: any): void {
    this.onModelChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onModelTouched = fn;
  }

  registerOnValidatorChange(fn: () => void) {
    this.validatorChange = fn;
  }

  validate(abstractControl: AbstractControl): { [key: string]: any } {
    if (PoValidators.requiredFailed(this.required, this.disabled, abstractControl.value)) {
      return {
        required: {
          valid: false
        }
      };
    }
  }

  writeValue(model: any): void {
    if (model) {
      if (!isEquals(this.currentFiles, model)) {
        this.currentFiles = this.parseFiles(model);
      }
    } else {
      this.currentFiles = undefined;
    }
  }

  protected isExceededFileLimit(currentFilesLength: number): boolean {
    return (
      this.isMultiple &&
      this.fileRestrictions &&
      this.fileRestrictions.maxFiles > 0 &&
      this.fileRestrictions.maxFiles <= currentFilesLength
    );
  }

  // Faz o parse dos arquivos selecionados para arquivos do formato PoUploadFile e atualiza os arquivos correntes.
  protected parseFiles(files: Array<File>): Array<PoUploadFile> {
    let poUploadFiles: Array<PoUploadFile> = this.currentFiles || [];
    const filesLength = files.length;

    for (let i = 0; i < filesLength; i++) {
      if (this.isExceededFileLimit(poUploadFiles.length)) {
        this.quantityNotAllowed = filesLength - this.fileRestrictions.maxFiles;
        break;
      }
      const file = new PoUploadFile(files[i]);
      let currentFile: any = file;

      if (!this.checkRestrictions(file)) {
        currentFile = {
          uid: file.uid,
          displayName: file.displayName,
          name: file.name,
          extension: file.extension,
          size: file.size,
          status: 2,
          sizeNotAllowed: file.sizeNotAllowed,
          extensionNotAllowed: file.extensionNotAllowed,
          errorMessage: ''
        };
      }

      if (this.showThumbnail && currentFile.rawFile?.type?.startsWith('image/')) {
        PoUtils.convertImageToBase64(currentFile.rawFile).then(base64 => {
          currentFile.thumbnailUrl = base64;
          this.cd.detectChanges();
        });
      }

      poUploadFiles = this.insertFileInFiles(currentFile, poUploadFiles);
      this.sendFeedback(currentFile);
    }
    this.sendFeedback();
    return poUploadFiles;
  }

  protected validateModel(model: any) {
    if (this.validatorChange) {
      this.validatorChange(model);
    }
  }

  // Verifica se o arquivo está de acordo com as restrições.
  private checkRestrictions(file: PoUploadFile): boolean {
    const restrictions = this.fileRestrictions;

    if (restrictions) {
      const allowedExtensions = restrictions.allowedExtensions;
      const minFileSize = restrictions.minFileSize;
      const maxFileSize = restrictions.maxFileSize;

      const isAccept = allowedExtensions ? this.isAllowedExtension(file.extension, allowedExtensions) : true;
      const isAcceptSize = file.size >= minFileSize && file.size <= maxFileSize;

      if (!isAcceptSize) {
        file.sizeNotAllowed = true;
        this.sizeNotAllowed = this.sizeNotAllowed + 1;
      }

      if (!isAccept) {
        file.extensionNotAllowed = true;
      }

      return isAccept && isAcceptSize;
    }

    return true;
  }

  private existsFileSameName(file: PoUploadFile, files: Array<PoUploadFile>): boolean {
    return files.some(currentFile => file.name === currentFile.name);
  }

  private getUploadService(): PoUploadService {
    return this.uploadService;
  }

  private insertFileInFiles(newFile: PoUploadFile, files: Array<PoUploadFile>) {
    if (this.existsFileSameName(newFile, files)) {
      return this.updateExistsFileInFiles(newFile, files);
    }

    if (this.isMultiple) {
      files.push(newFile);
    } else {
      files.splice(0, files.length, newFile);
    }

    return files;
  }

  private isAllowedExtension(extension: string, allowedExtensions: Array<string> = []): boolean {
    const isAllowed = allowedExtensions.some(ext => ext.toLowerCase() === extension);
    if (!isAllowed) {
      this.extensionNotAllowed = this.extensionNotAllowed + 1;
    }
    return isAllowed;
  }

  private setAllowedExtensions(restrictions: PoUploadFileRestrictions = {}) {
    const _allowedExtensions = restrictions.allowedExtensions || [];

    this.allowedExtensions = _allowedExtensions.join(',');
  }

  private initRestrictions(restrictions: PoUploadFileRestrictions): PoUploadFileRestrictions {
    if (!restrictions) {
      return;
    }

    const minFileSize = restrictions.minFileSize || poUploadMinFileSize;
    const maxFileSize = restrictions.maxFileSize || poUploadMaxFileSize;

    return {
      ...restrictions,
      maxFileSize: maxFileSize,
      minFileSize: minFileSize
    };
  }

  private updateExistsFileInFiles(newFile: PoUploadFile, files: Array<PoUploadFile>) {
    const fileIndex = files.findIndex(
      currentFile => newFile.name === currentFile.name && currentFile.status !== PoUploadStatus.Uploaded
    );

    if (fileIndex !== -1) {
      files.splice(fileIndex, 1, newFile);
    }

    return files;
  }

  private applySizeBasedOnA11y(): void {
    const size = validateSizeFn(this._initialSize, PoFieldSize);
    this._size = size;
  }

  abstract sendFeedback(file?): void;

  abstract setDirectoryAttribute(value: boolean);
}
