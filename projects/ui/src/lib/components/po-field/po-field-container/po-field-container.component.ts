import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  HostBinding,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
  ViewChild,
  inject,
  input
} from '@angular/core';

import { PoLanguageService } from '../../../services/po-language/po-language.service';
import { splitTextLines } from '../../../utils/safe-text-parser';
import { convertToBoolean, updateTooltip } from '../../../utils/util';
import { PoHelperComponent, PoHelperOptions } from '../../po-helper';
import { poFieldContainerLiterals } from './po-field-container-literals';

/**
 * @docsPrivate
 *
 * Componente de uso interno, responsável por atribuir uma label para o campo
 */
@Component({
  selector: 'po-field-container',
  templateUrl: './po-field-container.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class PoFieldContainerComponent implements OnInit, OnChanges {
  @ViewChild('labelEl', { read: ElementRef }) labelEl!: ElementRef<HTMLElement>;
  @ViewChild('helperEl', { read: PoHelperComponent, static: false }) helperEl?: PoHelperComponent;

  /** Indica se o campo será desabilitado. */
  @Input('p-disabled') disabled: boolean;

  /** Identificador do campo */
  @Input('p-id') id: string;

  /** Label do campo. */
  @Input('p-label') label?: string;

  /**
   * Texto de apoio do campo.
   *
   * Aceita quebras de linha com `\n` ou `<br>`, `<br/>`, `<br />` (qualquer caixa). Outras tags são exibidas como texto.
   */
  @Input('p-help')
  get help(): string {
    return this._help;
  }
  set help(value: string) {
    this._help = value;
    // Converte valores não textuais (ex.: número vindo de configuração dinâmica) para texto.
    this.helpLines = splitTextLines(value == null ? value : String(value));
  }

  /** Linhas do texto de apoio, separadas por `\n` ou `<br>`. */
  helpLines: Array<string> = [];

  /** Configurações do ícone de ajuda adicional vínculado ao label. */
  poHelperComponent = input<PoHelperOptions>(undefined, { alias: 'p-helper' });

  /** Define se o componente helper estará visível através das ações customizadas */
  showHelperComponent = input<boolean>(false, { alias: 'p-show-helper' });

  /**
   * @optional
   *
   * Habilita a quebra automática do texto do componente po-label. Quando ativada, o texto que excede
   * o espaço disponível é transferido para a próxima linha em pontos apropriados para uma
   * leitura clara.
   *
   * @default `false`
   */
  textWrap = input<boolean>(false, { alias: 'p-text-wrap' });

  literals: object;
  requirement: string;
  showTip = false;

  private _help: string;
  private _optional: boolean = false;
  private _required: boolean = false;

  /** Indica se o campo será opcional. */
  @Input({ alias: 'p-optional', transform: convertToBoolean }) set optional(value: boolean) {
    this._optional = value;
  }

  get optional() {
    return this._optional;
  }

  /** Indica se o campo será obrigatório. */
  @Input({ alias: 'p-required', transform: convertToBoolean }) set required(value: boolean) {
    this._required = value;
  }

  get required() {
    return this._required;
  }

  /** Define se a indicação de campo obrigatório será exibida. */
  @Input('p-show-required') showRequired: boolean = false;

  /** Define o tamanho do componente. */
  @HostBinding('attr.p-size')
  @Input('p-size')
  size?: string;

  /**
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
   */
  compactLabel = input<boolean, unknown>(false, { alias: 'p-compact-label', transform: convertToBoolean });

  constructor(private readonly cdr: ChangeDetectorRef) {
    const languageService = inject(PoLanguageService);

    const language = languageService.getShortLanguage();

    this.literals = {
      ...poFieldContainerLiterals[language]
    };
  }

  ngOnInit(): void {
    this.setRequirement();
    this.handleLabelTooltip();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes.help ||
      changes.label ||
      changes.optional ||
      changes.required ||
      changes.showRequired ||
      changes.textWrap
    ) {
      this.setRequirement();
      queueMicrotask(() => this.handleLabelTooltip());
      this.cdr.detectChanges();
    }

    if (changes.showHelperComponent && this.showHelperComponent()) {
      if (typeof this.poHelperComponent()?.eventOnClick === 'function') {
        this.poHelperComponent()?.eventOnClick();
        return;
      }
      this.helperEl?.openHelperPopover();
    } else if (changes.showHelperComponent && !this.showHelperComponent()) {
      this.helperEl?.closeHelperPopover();
    }
  }

  private setRequirement(): void {
    if (this.label || this.help) {
      if (!this.required && this.optional) {
        this.requirement = this.literals['optional'];
      } else if (this.required && this.showRequired) {
        this.requirement = this.literals['required'];
      } else {
        this.requirement = undefined;
      }
    }
  }

  public handleLabelTooltip(): void {
    this.showTip = updateTooltip(this.showTip, this.labelEl);
    this.cdr.markForCheck();
  }
}
