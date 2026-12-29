# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

### [22.5.1](https://github.com/po-ui/po-angular/compare/v22.5.0...v22.5.1) (2026-12-29)

Compatibilidade com @totvs/thf-components@22.5.1

## [22.5.0](https://github.com/po-ui/po-angular/compare/v22.4.0...v22.5.0) (2026-12-28)

Compatibilidade com @po-ui/ng-components@21.43.0


## [22.4.0](https://github.com/po-ui/po-angular/compare/v22.3.0...v22.4.0) (2026-12-21)

Compatibilidade com @po-ui/ng-components@21.42.0



## [22.3.0](https://github.com/po-ui/po-angular/compare/v22.2.0...v22.3.0) (2026-12-07)


Compatibilidade com @po-ui/ng-components@21.41.0



## [22.2.0](https://github.com/po-ui/po-angular/compare/v22.1.0...v22.2.0) (2026-12-07)


Compatibilidade com @po-ui/ng-components@21.40.0



## [22.1.0](https://github.com/po-ui/po-angular/compare/v22.0.0...v22.1.0) (2026-11-30)


Compatibilidade com @po-ui/ng-components@21.39.0


## [22.0.0](https://github.com/po-ui/po-angular/compare/v21.38.0...v22.0.0) (2026-11-26)


### ⚠ BREAKING CHANGES

* **schematics:** removidos os schematics de ng generate de páginas

Os comandos "ng generate @po-ui/ng-templates:po-page-*" e
"ng generate @po-ui/ng-components:po-page-*" para geração de páginas
deixam de existir. A alternativa recomendada passa a ser o uso do
MCP do PO UI para geração de páginas e componentes, conforme a
documentação em https://po-ui.io/documentation/ia-tools-mcp.

* **gauge:** removido componente po-gauge

O componente po-gauge foi removido por completo da biblioteca.
Utilize o po-chart com type=gauge como alternativa. A migração pode
ser aplicada automaticamente via ng update do PO UI para a v22.

Antes:
<po-gauge [p-value]="72" [p-ranges]="ranges"></po-gauge>

Depois:
<po-chart
  p-type="gauge"
  [p-options]="gaugeOptions"
  [p-series]="gaugeSeries"
></po-chart>

### Features

* **angular:** atualiza projeto para o Angular 22 ([8b19e41](https://github.com/po-ui/po-angular/commit/8b19e41ff40361f90cf98ce7204e96e8610a4750))
* **button:** adiciona kind glow ([def8e8f](https://github.com/po-ui/po-angular/commit/def8e8f6e02bf07a40b323ff626de40d1a3a63de))
* **portal:** aprimora experiência do portal com busca, menu e nova home ([450fcc8](https://github.com/po-ui/po-angular/commit/450fcc8429b76f8cc512ed538caf26c8988f8c05))
* **portal:** aprimora listagem de componentes com previews ao vivo ([e5ef5b5](https://github.com/po-ui/po-angular/commit/e5ef5b5a889a360c666a2021257b8b9865567664))
* **schematics:** detecta e preserva o nome da classe do App no sidemenu ([fbf4baf](https://github.com/po-ui/po-angular/commit/fbf4bafe8d7764f21c2220461bad0a55691dd6dd))
* **theme:** implementa novo tema Evo ([409c3e7](https://github.com/po-ui/po-angular/commit/409c3e7afc117af93f86f4c5eafa6ee0bc11355b))

### Code Refactoring

* **theme:** deprecia o tema padrão anterior do PO UI ([935388d](https://github.com/po-ui/po-angular/commit/935388dbffc825274752b7e7c3b7c0b5be514ba4))
* **gauge:** remove componente po-gauge depreciado ([2add4d7](https://github.com/po-ui/po-angular/commit/2add4d7bbe85a70dc15fd604b66432ab326d4f5c))
* **schematics:** remove ng generate de páginas e templates ([f6c3fb4](https://github.com/po-ui/po-angular/commit/f6c3fb4cbce7fddca709a9d45cd6c8174f4090aa))

### [21.43.0](https://github.com/po-ui/po-angular/compare/v21.42.0...v21.43.0) (2026-12-28)


### Bug Fixes

* **multiselect:** corrige erro ao abrir com dropdown não inicializado ([79f91aa](https://github.com/po-ui/po-angular/commit/79f91aa217c2d4b7bc70e381d3eeb35fc8868104))

## [21.42.0](https://github.com/po-ui/po-angular/compare/v21.41.0...v21.42.0) (2026-12-21)


### Features

* **helper:** exibe quebras de linha no conteúdo do popover ([b8fe914](https://github.com/po-ui/po-angular/commit/b8fe91419819b75ffe90b9ed5fb6fb7fff2f63fd))


### Bug Fixes

* **code-editor:** corrige redimensionamento do editor ([a79b6d2](https://github.com/po-ui/po-angular/commit/a79b6d225f3d2338c3980ea54f7723702684524d))
* **dependencies:** corrige vulnerabilidades high e critical ([9931e48](https://github.com/po-ui/po-angular/commit/9931e486cad44b996aa243e82c21b19009b5d05f))

### [21.41.0](https://github.com/po-ui/po-angular/compare/v21.40.0...v21.41.0) (2026-12-14)


### Bug Fixes

* **dynamic-search:** corrige busca inicial com initValue assincrono ([c0bd3cb](https://github.com/po-ui/po-angular/commit/c0bd3cb973565105f57fc0e4e59cbd2eb60b41b0))
* **dynamic-search:** dispara busca inicial com filtros do p-load ([5f8e796](https://github.com/po-ui/po-angular/commit/5f8e796140049c76766082b33a6cf142788e8b03))
* **upload:** atualiza valores após limpeza do model ([113ccf3](https://github.com/po-ui/po-angular/commit/113ccf3b393be5647a9bb69914fdb08a487a4a91))


### Features

Compatibilidade com @totvs/thf-components@21.41.0

## [21.40.0](https://github.com/po-ui/po-angular/compare/v21.39.0...v21.40.0) (2026-12-07)


### Features

* **calendar:** mantém foco do tab ao fechar calendário ([b814d4c](https://github.com/po-ui/po-angular/commit/b814d4c199cf489a8708042f29b471095a3bba73))
* **datepicker:** suporta emissão de p-change-model com reactive forms ([d91c723](https://github.com/po-ui/po-angular/commit/d91c7237d21a865e92a7210642895faf0a96751d))
* **number:** adiciona propriedade p-integer ([cbe1be6](https://github.com/po-ui/po-angular/commit/cbe1be68e3013cf9140885b99de413b86e7c7df9))
* **search:** atualiza a exibição do seletor ao alterar o filtro ([99f60fb](https://github.com/po-ui/po-angular/commit/99f60fb3b61431b0f0b17c246f2f115a19829fbf))


### Bug Fixes

* **datepicker:** evita sobrescrever o model com valor vazio agendado ([2db1f52](https://github.com/po-ui/po-angular/commit/2db1f52602c5a60c677f454edf00c1d3baf924d2))

## [21.39.0](https://github.com/po-ui/po-angular/compare/v21.38.0...v21.39.0) (2026-11-30)


### Features

* **datepicker:** aceita Date na inicialização do modo year ([cce653d](https://github.com/po-ui/po-angular/commit/cce653dac8fa51aeda1645e6f9be81227e588711))
* **datepicker:** aceita p-iso-format nos modos month-year e year ([4039ed4](https://github.com/po-ui/po-angular/commit/4039ed4c32950de5c7a505d64805459e8f2515b5))
* **dynamic-search:** suporta campos date com mode no disclaimer ([3295068](https://github.com/po-ui/po-angular/commit/32950686cbad0afe2cd059008a3b4dea0e9307a0))
* **dynamic-view:** suporta format com model MM/yyyy ([450f284](https://github.com/po-ui/po-angular/commit/450f284cc3be7c26deb796793af82f06e5d33811))
* **lookup:** formata texto do disclaimer para novos modos de data ([48b2f81](https://github.com/po-ui/po-angular/commit/48b2f81cf12f89e7369a6620a95ac2c5b36d3590))


### Bug Fixes

* **components:** adiciona suporte à configuração de CSP ([aa11cf5](https://github.com/po-ui/po-angular/commit/aa11cf5f7233d678380c3ab60fb1e10448ba7017))

### [21.38.0](https://github.com/po-ui/po-angular/compare/v21.37.0...v21.38.0) (2026-11-16)


### Bug Fixes

* **icon:** renderiza TemplateRef ao alternar o p-icon de string ([75a75b7](https://github.com/po-ui/po-angular/commit/75a75b7f8f9d36942e06dacbb3293fe36cd66eab))

### [21.37.0](https://github.com/po-ui/po-angular/compare/v21.36.0...v21.37.0) (2026-11-10)

Compatibilidade com @totvs/thf-components@21.37.0

## [21.36.0](https://github.com/po-ui/po-angular/compare/v21.35.0...v21.36.0) (2026-11-03)


### Features

* **icons:** atualiza AnimaliaIcons para v1.2.0 ([c1d5e4c](https://github.com/po-ui/po-angular/commit/c1d5e4c8c46d89c1f4a8f83036c3d523464819df))


### Bug Fixes

* **datepicker:** permite selecionar qualquer ano entre 0000 e 9999 ([470e4ff](https://github.com/po-ui/po-angular/commit/470e4ff8e69e6f1a819d4c49965c9d993689f963))
* **lookup:** atualiza colunas do modal aberto sem depender de interação ([ee84a4c](https://github.com/po-ui/po-angular/commit/ee84a4c4bd7e933e05049ea3cae4dd418b287a1d))
* **lookup:** corrige busca múltipla para usar query param ([34350f1](https://github.com/po-ui/po-angular/commit/34350f16ea311a5c1ad6a330f57260f2a7c8c4e4))

### [21.35.0](https://github.com/po-ui/po-angular/compare/v21.34.1...v21.35.0) (2026-10-27)

Compatibilidade com @totvs/thf-components@21.35.0

### [21.34.1](https://github.com/po-ui/po-angular/compare/v21.34.0...v21.34.1) (2026-10-19)

Compatibilidade com @totvs/thf-components@21.34.1

## [21.34.0](https://github.com/po-ui/po-angular/compare/v21.33.0...v21.34.0) (2026-10-14)


### Features

* **popup, dropdown:** adiciona suporte a lazy loading ([7c6b13f](https://github.com/po-ui/po-angular/commit/7c6b13f33c78e80f831fad606ae463831c74e7fa))


### Bug Fixes

* **chart:** mantem tipo column após troca de tema com series coloridas ([c77ca9d](https://github.com/po-ui/po-angular/commit/c77ca9d42ef4ec651eebf661bdffd7aaa4c01c1a))

## [21.33.0](https://github.com/po-ui/po-angular/compare/v21.32.0...v21.33.0) (2026-10-05)


### Features

* **list-view:** implementa definições do AnimaliaDS ([f949427](https://github.com/po-ui/po-angular/commit/f9494272856bfa6944de09d0ef5d208ddd7d4c80))
* **lookup:** adiciona a propriedade initValue em p-advanced-filters ([6506419](https://github.com/po-ui/po-angular/commit/65064194eb388518d87778bf3a6ce78b9d567a14))
* **notification:** exibe mensagem vazia quando não informada ([3089923](https://github.com/po-ui/po-angular/commit/3089923c2fa26e29fd2cf1f364c18ff97df05752))
* **tree-view:** implementa animaliaDS ([517c402](https://github.com/po-ui/po-angular/commit/517c402583aa9f59b9818db4cc776c57604c0b74))

### [21.32.0](https://github.com/po-ui/po-angular/compare/v21.31.0...v21.32.0) (2026-09-29)


### Bug Fixes

* **calendar:** corrige exibição de anos nos modos month-year/year ([0478072](https://github.com/po-ui/po-angular/commit/047807241c4fb4d69e4d1c68d5ee085bcb82bb55))
* **chart:** compatibiliza exibição da legenda em diferentes navegadores ([94f85ac](https://github.com/po-ui/po-angular/commit/94f85ac21c54b98c2fb1561fd03a65665f42f0ac))
* **datetimepicker:** impede invalidação do campo durante seleção ([3e0b7d1](https://github.com/po-ui/po-angular/commit/3e0b7d193c7bb5b09ba4b6b178724d5dbdefd8d1))
* **decimal:** dispara p-change no clear independente de foco ([210e9f4](https://github.com/po-ui/po-angular/commit/210e9f4978131bbbaf27dbf9fa96a6e70a769a6c))

## [21.31.0](https://github.com/po-ui/po-angular/compare/v21.30.1...v21.31.0) (2026-09-15)


### Features

* **drag-drop:** nova diretiva ([6428c2a](https://github.com/po-ui/po-angular/commit/6428c2a4e4c9cdc8700a8165eeb93ad426decbb1))
* **mcp:** adiciona exemplos e boas práticas ([c4bf27f](https://github.com/po-ui/po-angular/commit/c4bf27f8380b1333c6a235a40d0102c39c92dd4c))
* **page-slide:** adiciona tamanho full ([c0587bb](https://github.com/po-ui/po-angular/commit/c0587bb561758105fcec259e7291e8c2fee52abe))

### [21.30.1](https://github.com/po-ui/po-angular/compare/v21.30.0...v21.30.1) (2026-09-01)


### Bug Fixes

* **listbox:** ajusta foco de item selecionado ([6fb23df](https://github.com/po-ui/po-angular/commit/6fb23df3279d5fbfe36ae44789f2c627a8c7c3a6))

## [21.30.0](https://github.com/po-ui/po-angular/compare/v21.29.0...v21.30.0) (2026-08-24)


### Features

* **fields:** adiciona p-change-model nos componentes de formulário ([7de2b6b](https://github.com/po-ui/po-angular/commit/7de2b6b02f8379b91119fe1362696fd812572004))


### Bug Fixes

* **combo:** corrige largura do po-listbox em diferentes navegadores ([bb5ad95](https://github.com/po-ui/po-angular/commit/bb5ad957faf9acf1e39c6602c629c721f89ca495))

## [21.29.0](https://github.com/po-ui/po-angular/compare/v21.28.0...v21.29.0) (2026-08-19)


### Features

* **decimal:** adiciona formatação avançada via p-display-format ([e50a556](https://github.com/po-ui/po-angular/commit/e50a55690cb3a0d4f648b281ca2add5817f71b55))

### [21.28.0](https://github.com/po-ui/po-angular/compare/v21.27.0...v21.28.0) (2026-08-10)


### Bug Fixes

* **datetimepicker:** corrige inconsistências no componente ([6fed4f3](https://github.com/po-ui/po-angular/commit/6fed4f3706433205e285fd08160183918d561837))
* **timepicker:** esconde ":" ao usar placeholder ou formato 12h ([e2ff037](https://github.com/po-ui/po-angular/commit/e2ff037e5a8870458bfecb056492c7f0867a0037))

## [21.27.0](https://github.com/po-ui/po-angular/compare/v21.26.0...v21.27.0) (2026-08-03)


### Features

* **header:** adiciona eventos open e close nas seções de tools e user ([b105934](https://github.com/po-ui/po-angular/commit/b105934a4ebb7f03dd3407d07bced7dadee205bf))


## [21.26.0](https://github.com/po-ui/po-angular/compare/v21.25.0...v21.26.0) (2026-07-30)


### Features

* **page-default:** habilita ação p-refresh no header ([3300840](https://github.com/po-ui/po-angular/commit/3300840282d561bf4955cc4047c8717ae7799523))
* **page-job-scheduler:** permite navegação direta em passos anteriores ([3870eec](https://github.com/po-ui/po-angular/commit/3870eecfeb6bb58451d311ea71de260ca8224564))


### Bug Fixes

* **fields:** aceita boolean, number e string nas propriedades booleanas ([a57062b](https://github.com/po-ui/po-angular/commit/a57062bcbcf5e634bfb208216dc28baa15a9036d))


## [21.25.0](https://github.com/po-ui/po-angular/compare/v21.24.0...v21.25.0) (2026-07-24)


### Features

* **components:** implementa melhorias no helper e popover ([4606118](https://github.com/po-ui/po-angular/commit/4606118ba073bc1f5986644d2b52bdbd5bb7c74f))


### [21.24.0](https://github.com/po-ui/po-angular/compare/v21.23.1...v21.24.0) (2026-07-21)


### Bug Fixes

* **button-group:** ajusta visualização do tooltip ([397e11b](https://github.com/po-ui/po-angular/commit/397e11b684bfe2896c345f44dd58ced1364e3728))
* **dependencies:** corrige vulnerabilidades high e critical ([bfdafbd](https://github.com/po-ui/po-angular/commit/bfdafbdd406d1740561e3be09f7f314dd35debb7))
* **dialog:** detecta mudanças após abertura ([2517632](https://github.com/po-ui/po-angular/commit/2517632db7cf8a03c4c748648a9924c10dcc3a6a))
* **list-view:** corrige visible como função por item nas ações ([434d37f](https://github.com/po-ui/po-angular/commit/434d37fb86bd86ddcd5b4799c2429ee6de354e63))
* **page-content:** detecta mudança de opacidade ([b5eda01](https://github.com/po-ui/po-angular/commit/b5eda01bfa2cb76de6fed991cf363a030d5360a1))
* **table:** detecta mudança de opacidade ([b287f87](https://github.com/po-ui/po-angular/commit/b287f871c7ac01e1aa52c69525b5165698ecdd7e))


### [21.23.1](https://github.com/po-ui/po-angular/compare/v21.23.0...v21.23.1) (2026-07-14)


### Bug Fixes

* **page-dynamic-search:** exibe label customizado em disclaimer boolean ([0509766](https://github.com/po-ui/po-angular/commit/050976622c81eeb12c20859f6512c5d513d28eb1))

## [21.23.0](https://github.com/po-ui/po-angular/compare/v21.22.0...v21.23.0) (2026-07-06)


### Features

* **search-ai:** novo componente ([6be47f6](https://github.com/po-ui/po-angular/commit/6be47f6b99d1f5eb528ae377d1dd839e6c049a46))
* **table:** filtra dados com linguagem natural ([1a78bd3](https://github.com/po-ui/po-angular/commit/1a78bd3dbe55e513681b394957b597ad3602cf21))
* **widget:** centraliza botão de ações com tag-position top ([1767af9](https://github.com/po-ui/po-angular/commit/1767af949292817ba5b8141138fcb3db09e6a06e))

## [21.22.0](https://github.com/po-ui/po-angular/compare/v21.21.0...v21.22.0) (2026-06-25)


### Features

* **datetimepicker:** implementa input apartado para período ([ecfc96a](https://github.com/po-ui/po-angular/commit/ecfc96a165fc68999a898304a19948f402c19732))
* **icons:** atualiza AnimaliaIcons para v1.1.0 ([868bdb2](https://github.com/po-ui/po-angular/commit/868bdb2db4935967e7855356debb4863e9a51842))
* **table:** adiciona suporte a máscara nas colunas ([15b17d1](https://github.com/po-ui/po-angular/commit/15b17d12d5c5cf744112dd3d1d1c791fe81271cb))


### Bug Fixes

* **multiselect:** corrige remoção de tags ([11f15f6](https://github.com/po-ui/po-angular/commit/11f15f68eb14a34f09f6f5718c9755daa448e364))

## [21.21.0](https://github.com/po-ui/po-angular/compare/v21.20.0...v21.21.0) (2026-06-18)


### Features

* **chart:** implementa nova paleta de cores para os temas ([7378af3](https://github.com/po-ui/po-angular/commit/7378af32728c267d852318ae1785ea23b3a5a23f))

### [21.20.0](https://github.com/po-ui/po-angular/compare/v21.19.0...v21.20.0) (2026-06-15)


### Bug Fixes

* **input:** adiciona onTouched ao método clear para disparar validação ([e562947](https://github.com/po-ui/po-angular/commit/e562947d4a01a24dac5da0369372f2d58bc10ac0)), closes [#1837](https://github.com/po-ui/po-angular/issues/1837)
* **multiselect:** corrige validação ao remover tags compactadas ([7ec593f](https://github.com/po-ui/po-angular/commit/7ec593f48baec0ee7512b04c4045e230126cfcb3)), closes [#2845](https://github.com/po-ui/po-angular/issues/2845)

### [21.19.0](https://github.com/po-ui/po-angular/compare/v21.18.0...v21.19.0) (2026-06-05)

Compatibilidade com @totvs/thf-components@21.19.0

### Reverts

* Revert "fix(table): corrige tabela piscando ao realizar scroll" ([1db713e](https://github.com/po-ui/po-angular/commit/1db713e7f1b8538cbd19710fa44f21b784a77a3f))

## [21.18.0](https://github.com/po-ui/po-angular/compare/v21.17.0...v21.18.0) (2026-06-01)


### Features

* **datetimepicker:** implementa componente po-datetimepicker ([9e28d65](https://github.com/po-ui/po-angular/commit/9e28d6547cd55b05d3437f11584e1b72d8341821))
* **user-guide:** implementa serviço po-user-guide ([f3460e1](https://github.com/po-ui/po-angular/commit/f3460e1d37291923b06a568c3019923123b2568d))


### Bug Fixes

* **table:** corrige tabela piscando ao realizar scroll ([295b419](https://github.com/po-ui/po-angular/commit/295b419b7eaa212fcd2b041501797d762d572a72))

## [21.17.0](https://github.com/po-ui/po-angular/compare/v21.16.0...v21.17.0) (2026-05-25)


### Features

* **page-default:** adiciona propriedade p-helper no subtítulo ([20669cb](https://github.com/po-ui/po-angular/commit/20669cb8ea11e6439b02ac84d20ab3bbc719558d))
* **page:** suporta tags HTML básicas no subtitle ([f93e550](https://github.com/po-ui/po-angular/commit/f93e55001d01796eaf7ba3b04db54f3b2efdc3b8))


### Bug Fixes

* **popover:** corrige crescimento automatico de width ([f144b03](https://github.com/po-ui/po-angular/commit/f144b0305b41512f5be5c9c5bbc69583deeaa23d))

## [21.16.0](https://github.com/po-ui/po-angular/compare/v21.15.0...v21.16.0) (2026-05-18)


### Features

* **filter-chip:** implementa componente po-filter-chip ([9e15565](https://github.com/po-ui/po-angular/commit/9e15565b4ba26960360bba71a767b5b10a26b2f4))

## [21.15.0](https://github.com/po-ui/po-angular/compare/v21.14.0...v21.15.0) (2026-05-14)


### Features

* **popup:** adiciona suporte a subníveis ([bf79e17](https://github.com/po-ui/po-angular/commit/bf79e177b015e4d406bce74255ccacc4b9b4480c))


### Bug Fixes

* **combo:** limpa seleção anterior ao atualizar valor via ngModel ([1d860d7](https://github.com/po-ui/po-angular/commit/1d860d7964d091d90586dab5014d2426b47b06ff))

### [21.14.0](https://github.com/po-ui/po-angular/compare/v21.13.1...v21.14.0) (2026-05-08)

Compatibilidade com @totvs/thf-components@21.14.0

### [21.13.1](https://github.com/po-ui/po-angular/compare/v21.13.0...v21.13.1) (2026-05-05)


### Bug Fixes

* **datepicker:** corrige rotina de documentação ([91044c2](https://github.com/po-ui/po-angular/commit/91044c21d3a31673639c11bc9766d44449038ca1))

## [21.13.0](https://github.com/po-ui/po-angular/compare/v21.12.0...v21.13.0) (2026-05-04)


### Features

* **datepicker:** adiciona modos de seleção monthYear e year ([6de0ea2](https://github.com/po-ui/po-angular/commit/6de0ea22908c1b5df20fe6bfb415ceaa6b92d1fb))
* **page:** adiciona tipos de header e layout de ações ([c4235c3](https://github.com/po-ui/po-angular/commit/c4235c3c79180d0f988b7d2156d6b2ad769e37b6))


### Bug Fixes

* **page:** corrige cálculo de altura do po-page-content ([ae615d2](https://github.com/po-ui/po-angular/commit/ae615d267c6cd9c583eac6cc864f2426d030649d))

## [21.12.0](https://github.com/po-ui/po-angular/compare/v21.11.0...v21.12.0) (2026-04-27)


### Features

* **chart:** adiciona variação para o tipo da legenda ([3b6b58b](https://github.com/po-ui/po-angular/commit/3b6b58bf9eb5ad7a5e1a59272e2e4de0e0daabad))
* **progress:** implementa variação circular ([d7447e2](https://github.com/po-ui/po-angular/commit/d7447e2de64dba3e09ceb1fd5478d7e41140f473))

### [21.11.0](https://github.com/po-ui/po-angular/compare/v21.10.0...v21.11.0) (2026-04-23)


### Bug Fixes

* **dependencies:** atualiza dependências Angular para ~21.2 ([e22a819](https://github.com/po-ui/po-angular/commit/e22a819c40cf3bd9fde1bf7681bf7691e21cc6c5))

## [21.10.0](https://github.com/po-ui/po-angular/compare/v21.9.0...v21.10.0) (2026-04-16)


### Features

* **po-table:** adiciona output p-change-fixed-columns ([e0ac5a4](https://github.com/po-ui/po-angular/commit/e0ac5a432a1ebba0eb7c064c753ac2f1f4c055a9))
* **tag:** adiciona suporte à nova paleta caption tag colors ([3255df0](https://github.com/po-ui/po-angular/commit/3255df087d95122d3521b30995a5fda480e90431))


### Bug Fixes

* **components:** aparta estilos ofensores ao CSP ([d809550](https://github.com/po-ui/po-angular/commit/d80955055f9d0322c22f9c166f56279d0429e2a3))

## [21.9.0](https://github.com/po-ui/po-angular/compare/v21.8.0...v21.9.0) (2026-04-09)


### Features

* **calendar:** adiciona períodos pré-estabelecidos no modo range ([c32ca35](https://github.com/po-ui/po-angular/commit/c32ca35fe5d833085883b5ac2fad61809732468a))
* **fields:** repassa propriedade loading para o componente Dynamic Form ([a432752](https://github.com/po-ui/po-angular/commit/a432752b29fff5ac2576114d52c148485cf34a72))
* **timepicker:** implementa componente po-timepicker ([3c9cc5c](https://github.com/po-ui/po-angular/commit/3c9cc5c00e81046b2c265aa5a03ef0876070cab0))

## [21.8.0](https://github.com/po-ui/po-angular/compare/v21.7.0...v21.8.0) (2026-04-01)


### Features

* **context-menu:** implementa componente po-context-menu ([cd0d303](https://github.com/po-ui/po-angular/commit/cd0d3033f2cd5646e44aed4c5dec06cf3e4da612))
* **header:** implementa variação AA small ([e5f5ec6](https://github.com/po-ui/po-angular/commit/e5f5ec68d99b81e9b00032371ceddc9b2bf6e170))
* **ia-tools:** adiciona servidor MCP @po-ui/mcp ([29fdcb4](https://github.com/po-ui/po-angular/commit/29fdcb440fbf4d1fb2ba490bd9c3f5437ae169a9))
* **ia-tools:** adiciona suporte a llms ([b90d466](https://github.com/po-ui/po-angular/commit/b90d466df84897cff8ba62b6d2ea30697d0cd131))
* **menu:** adiciona evento `p-expanded` ([4e7f2ad](https://github.com/po-ui/po-angular/commit/4e7f2ad7a6b2242505d9010b7b2c2287818d0867))
* **tabs:** adiciona output `p-actived-tab` e o método `activateTab` ([bd2eed5](https://github.com/po-ui/po-angular/commit/bd2eed5193964fee227a60f1897660cadb8699ac))

## [21.7.0](https://github.com/po-ui/po-angular/compare/v21.6.0...v21.7.0) (2026-03-26)


### Features

* **fields:** inclui estado de loading nos componentes ([2f4cb44](https://github.com/po-ui/po-angular/commit/2f4cb44349bc03e1bd7f231f33685fba336eb15e))


### Bug Fixes

* **header:** implementa correção para posicionamento do popover ([2977bc6](https://github.com/po-ui/po-angular/commit/2977bc61c6d3d4f930e8d52f97f646e8ea5bd6b3))

## [21.6.0](https://github.com/po-ui/po-angular/compare/v21.5.0...v21.6.0) (2026-03-17)


### Features

* **components:** alterna size por nível de acessibilidade ([a32dd8a](https://github.com/po-ui/po-angular/commit/a32dd8aa6e52a495775bb9fc9404cd3f5b2b3a18))
* **skeleton:** implementa componente po-skeleton ([f041d86](https://github.com/po-ui/po-angular/commit/f041d86a01d0e2d7cce45940ff9db95f1e29044a))

## [21.5.0](https://github.com/po-ui/po-angular/compare/v21.4.0...v21.5.0) (2026-03-10)


### Features

* **fields:** aplica definições de espaçamento em label ([b0ea899](https://github.com/po-ui/po-angular/commit/b0ea899a4f2dd795d8d02315189b37055955d0e1))

## [21.4.0](https://github.com/po-ui/po-angular/compare/v21.3.0...v21.4.0) (2026-03-03)


### Features

* **calendar:** implementa definições do AnimaliaDS ([7f19fbc](https://github.com/po-ui/po-angular/commit/7f19fbc8c346a4d833765dd36680ad5a5599784a))
* **datepicker:** implementa definições do AnimaliaDS ([df8623a](https://github.com/po-ui/po-angular/commit/df8623aa311cee58121f6022cd83330504c8ce9e))
* **datepicker-range:** implementa definições do AnimaliaDS ([df8623a](https://github.com/po-ui/po-angular/commit/df8623aa311cee58121f6022cd83330504c8ce9e))
* **widget:** adiciona avatar ao widget e novos posicionamentos da tag ([e032e9f](https://github.com/po-ui/po-angular/commit/e032e9f627cce1f3dd25561f9a8ca234ea9a9319))


### Bug Fixes

* **table:** ajusta a ordenação ao atualizar p-items ([6a2495b](https://github.com/po-ui/po-angular/commit/6a2495b04e2e4ddb73de968712af5179d521fe44))

## [21.3.0](https://github.com/po-ui/po-angular/compare/v21.2.0...v21.3.0) (2026-02-23)


### Features

* **fields:** inclui estado de loading nos componentes ([ce9f3a7](https://github.com/po-ui/po-angular/commit/ce9f3a7f3f2114a3d04e7bd2b60b341ad734ea47))


### Bug Fixes

* **table:** ajusta altura da linha no virtual scroll conforme spacing ([53b06a6](https://github.com/po-ui/po-angular/commit/53b06a69fcd49c72dbaac5d8a964ae6e72866efd))

### [21.2.0](https://github.com/po-ui/po-angular/compare/v21.1.0...v21.2.0) (2026-02-12)

Compatibilidade com @totvs/thf-components@21.2.0

### [21.1.0](https://github.com/po-ui/po-angular/compare/v21.0.1...v21.1.0) (2026-02-03)


### Bug Fixes

* **fields:** preserva valores falsy em select, multiselect e combo ([6ba2392](https://github.com/po-ui/po-angular/commit/6ba23925808bf1ac0f4b2bf08dec0b295b911a0c))

### [21.0.1](https://github.com/po-ui/po-angular/compare/v21.0.0...v21.0.1) (2026-01-29)

Compatibilidade com @po-ui/style@21.0.1

## [21.0.0](https://github.com/po-ui/po-angular/compare/v20.13.1...v21.0.0) (2026-01-28)


### ⚠ BREAKING CHANGES

* **angular:** deve ser utilizado o Angular v21

Atualize seu projeto para utilizar a versão 21 do Angular, acesse a documentação [Guia de Atualização do Angular](https://angular.dev/update-guide) para fazer a migração completa.

Consulte nossa documentação de migração (https://po-ui.io/guides/migration-poui) para mais detalhes sobre a atualização com o PO-UI.

* **icon:** as classes po-icon e an foram removidas.

Todos os componentes devem implementar Animalia Icons como fonte padrão.

Antes:
`<po-input p-icon='po-icon po-icon-anchor' p-label='PO input'></po-input>`

Depois:
`<po-input p-icon='an an-anchor' p-label='PO input'></po-input>`

### Code Refactoring

* **icon:** remove ícones depreciados ([ff30eee](https://github.com/po-ui/po-angular/commit/ff30eee0a9eb07b266e322a040b98b481bd25db3))

### Features

* **angular:** deve ser utilizado o Angular v21 ([5e664bf](https://github.com/po-ui/po-angular/commit/5e664bf632bf7a34ae7348a942b266c3a2a2a2d6))
* **theme:** compatibiliza tokens para novo tema ([5354f57
](https://github.com/po-ui/po-angular/commit/5354f575ee0300901f0844db2ab09431308ce92b))


### Bug Fixes

* **loading-icon:** otimiza animação via CSS ([61c34a9](https://github.com/po-ui/po-angular/commit/61c34a9f016dde9331f0ea7c624487b66b7cda84))


## [20.13.1](https://github.com/po-ui/po-angular/compare/v20.13.0...v20.13.1) (2026-01-26)

[Compatibilidade com @po-ui/ng-components@19.39.1](https://github.com/po-ui/po-angular/compare/v19.39.0...v19.39.1)

## [20.13.0](https://github.com/po-ui/po-angular/compare/v20.12.0...v20.13.0) (2026-01-12)

[Compatibilidade com @po-ui/ng-components@19.39.0](https://github.com/po-ui/po-angular/compare/v19.38.0...v19.39.0)


### Features

* **accordion:** adiciona AA no accordion ([f2b9666](https://github.com/po-ui/po-angular/commit/f2b966670ccf64d74e922be8941fe92b416f9cff))
* **search:** implementa nova propriedade p-no-autocomplete ([e9ca238](https://github.com/po-ui/po-angular/commit/e9ca238cb3cbe87bca6da491a1f4870ae89b504a))


### Bug Fixes

* **menu-item:** remove aria-hidden invalido ([e055206](https://github.com/po-ui/po-angular/commit/e055206aa9cd8d7b245aca3b6fedbbd39150142d))

## [20.12.0](https://github.com/po-ui/po-angular/compare/v20.11.0...v20.12.0) (2025-12-18)

[Compatibilidade com @po-ui/ng-components@19.38.0](https://github.com/po-ui/po-angular/compare/v19.37.0...v19.38.0)


### Features

* **chart:** implementa nova variação de tipo radar ([4b0ba4a](https://github.com/po-ui/po-angular/commit/4b0ba4abf1bab72e921f7725a190c6532557df9d))
* **fields:** inclui estado de loading ([98c0342](https://github.com/po-ui/po-angular/commit/98c0342d7c98132be0daed10de35cf972bfd7f9d))
* **popup:** customiza popup e listbox para recebimento de template ([93685f7](https://github.com/po-ui/po-angular/commit/93685f7e9e8585f047391ed7f55e7c49f5aea8c7))
* **tag:** calcula dinamicamente a cor do texto a partir do fundo ([0cffdf3](https://github.com/po-ui/po-angular/commit/0cffdf3796cc86cb500d52665f1b3ccea2dac649))

## [20.11.0](https://github.com/po-ui/po-angular/compare/v20.10.0...v20.11.0) (2025-12-01)

[Compatibilidade com @po-ui/ng-components@19.37.0](https://github.com/po-ui/po-angular/compare/v19.36.0...v19.37.0)

### Features

* **dynamic-form:** adiciona propriede maskNoLengthValidation ([34b6dc4](https://github.com/po-ui/po-angular/commit/34b6dc4d5eb65e04d2134465c4af94c4e8ffe643))


## [20.10.0](https://github.com/po-ui/po-angular/compare/v20.9.0...v20.10.0) (2025-11-25)

[Compatibilidade com @po-ui/ng-components@19.36.0](https://github.com/po-ui/po-angular/compare/v19.35.0...v19.36.0)


### Features

* **modal:** adiciona suporte a ícone nas ações do modal ([a0cd705](https://github.com/po-ui/po-angular/commit/a0cd705d3cc6cd77327df023d537dae68985b212))


### Bug Fixes

* **fields:** corrige autoheight e alinha ícones ([669e87e](https://github.com/po-ui/po-angular/commit/669e87ee5b959025d3337ad0dff04c0efba3f22f))

## [20.9.0](https://github.com/po-ui/po-angular/compare/20.8.0...v20.9.0) (2025-11-10)

[Compatibilidade com @po-ui/ng-components@19.35.0](https://github.com/po-ui/po-angular/compare/v19.34.0...v19.35.0)

Compatibilidade com @totvs/thf-components@19.35.0

## [20.8.0](https://github.com/po-ui/po-angular/compare/v20.7.0...v20.8.0) (2025-11-03)

[Compatibilidade com @po-ui/ng-components@19.34.0](https://github.com/po-ui/po-angular/compare/v19.33.0...v19.34.0)


### Features

* **dropdown:** implementa criação de subníveis ([d124f81](https://github.com/po-ui/po-angular/commit/d124f81fd080b7e285edff724e307775e3d36667))
* **page-default:** implementa suporte a subníveis no dropdown ([7be0942](https://github.com/po-ui/po-angular/commit/7be09427fc7160eeb707907e0c69e549345953e7))

## [20.7.0](https://github.com/po-ui/po-angular/compare/v20.6.0...v20.7.0) (2025-10-29)

[Compatibilidade com @po-ui/ng-components@19.33.0](https://github.com/po-ui/po-angular/compare/v19.32.0...v19.33.0)


### Features

* **chart:** implementa compatibilidade com variáveis css ([5f6cd68](https://github.com/po-ui/po-angular/commit/5f6cd6807d0d1cdf1ec6e3edbe5475485d2f8e26))
* **components:** reduz espaçamentos e adensa layout de componentes ([38ad525](https://github.com/po-ui/po-angular/commit/38ad52540f30029f525f5fc0723cf4fce4e9b2df))
* **components:** reduz tamanhos de fonte ([b547474](https://github.com/po-ui/po-angular/commit/b547474bcc42da9decd1ce0d48bc94e0807e9bb4))
* **fields:** adiciona po-helper quando não há label definida ([185cfeb](https://github.com/po-ui/po-angular/commit/185cfeb3bb41bfd58fcb73172edde286e94897a7))
* **search:** adiciona eventos p-focus e p-keydown ([2658b6f](https://github.com/po-ui/po-angular/commit/2658b6fc8e1a8ef4880498c989d4efde321b63fd))

## [20.6.0](https://github.com/po-ui/po-angular/compare/v20.5.0...v20.6.0) (2025-10-21)

[Compatibilidade com @po-ui/ng-components@19.32.0](https://github.com/po-ui/po-angular/compare/v19.31.0...v19.32.0)


### Features

* **upload:** implementa definições do AnimaliaDS ([cc66ea6](https://github.com/po-ui/po-angular/commit/cc66ea6a5567907e516f013434ec5bbfc03bc00a))
* **upload:** repassa propriedade showThumbnail ao dynamic-form ([e5eeee6](https://github.com/po-ui/po-angular/commit/e5eeee6683d25a202112e2859560da5842bf2043))

## [20.5.0](https://github.com/po-ui/po-angular/compare/v20.4.0...v20.5.0) (2025-10-13)

[Compatibilidade com @po-ui/ng-components@19.31.0](https://github.com/po-ui/po-angular/compare/v19.30.0...v19.31.0)


### Features

* **icons:** atualiza AnimaliaIcons para v1.0.5 ([08d52cb](https://github.com/po-ui/po-angular/commit/08d52cbed86aa36fa53528dd781a18d9918839f9))

## [20.4.0](https://github.com/po-ui/po-angular/compare/v20.3.0...v20.4.0) (2025-10-06)

[Compatibilidade com @po-ui/ng-components@19.30.0](https://github.com/po-ui/po-angular/compare/v19.29.0...v19.30.0)


### Features

* **components:** cria atributos para compatibilidade com edição fluída ([f783554](https://github.com/po-ui/po-angular/commit/f783554493194c53082facb36ade92a331326c65))
* **helper:** implementa novo componente de ajuda ([cbbe272](https://github.com/po-ui/po-angular/commit/cbbe272e695f3269243bdb604bd1803d7d448a8a))

## [20.3.0](https://github.com/po-ui/po-angular/compare/v20.2.1...v20.3.0) (2025-09-30)

[Compatibilidade com @po-ui/ng-components@19.29.0](https://github.com/po-ui/po-angular/compare/v19.28.1...v19.29.0)

### Features

* **scroll:** implementa definições do AnimaliaDS ([2f82142](https://github.com/po-ui/po-angular/commit/2f82142303dcaa00580bfcf7610c7f8bbe27d142))


### Bug Fixes

* **components:** ajusta detecção do estado disable via `FormControl` ([34bbb55](https://github.com/po-ui/po-angular/commit/34bbb557f5c6b2546087d41617dbc7cbbd5ed349))

## [20.2.1](https://github.com/po-ui/po-angular/compare/v20.2.0...v20.2.1) (2025-09-22)

[Compatibilidade com @po-ui/ng-components@19.28.1](https://github.com/po-ui/po-angular/compare/v19.28.0...v19.28.1)

### Bug Fixes

* **context-tabs:** ajusta adição dinâmica de tabs ([1eb2085](https://github.com/po-ui/po-angular/commit/1eb20857b5dc3108067a131ff23f79b4ffc638af))

## [20.2.0](https://github.com/po-ui/po-angular/compare/v20.1.0...v20.2.0) (2025-09-15)

[Compatibilidade com @po-ui/ng-components@19.28.0](https://github.com/po-ui/po-angular/compare/v19.27.0...v19.28.0)

### Bug Fixes

* **input-generic:** reseta modelLastUpdate ([ceba0b0](https://github.com/po-ui/po-angular/commit/ceba0b0f305baf84e0cdb177c3a2582094361c3e))
* **page-dynamic-search:** ajusta o GET request com atributo `range` ([6d97f4d](https://github.com/po-ui/po-angular/commit/6d97f4d9151fac4e17d607e8a6ffbcdc0279b11b)), closes [#1211](https://github.com/po-ui/po-angular/issues/1211)

## [20.1.0](https://github.com/po-ui/po-angular/compare/v20.0.0...v20.1.0) (2025-09-09)

[Compatibilidade com @po-ui/ng-components@19.27.0](https://github.com/po-ui/po-angular/compare/v19.26.0...v19.27.0)

### Code Refactoring

* **navbar:** marca componente po-navbar como depreciado ([05a8b5a](https://github.com/po-ui/po-angular/commit/05a8b5a93dcf5387d6f94858fe4f061d552b7d4d))


### ⚠ BREAKING CHANGES

* **navbar:** marca componente `po-navbar` como @deprecated

O componente `po-navbar` não será mais mantido e
será removido em versões futuras.
A alternativa recomendada é utilizar o `po-header`.


### Features

* **chart:** adiciona customização da tooltip via innerHtml ([44a26b5](https://github.com/po-ui/po-angular/commit/44a26b50e8b5a023f2bf0fd62a11b682a41ee3b3))

## [20.0.0](https://github.com/po-ui/po-angular/compare/v19.26.0...v20.0.0) (2025-09-03)

### BREAKING CHANGES

* **angular:** deve ser utilizado o Angular v20

Atualize seu projeto para utilizar a versão 20 do Angular, acesse a documentação [Guia de Atualização do Angular](https://update.angular.io/) para fazer a migração completa.


## [19.26.0](https://github.com/po-ui/po-angular/compare/v19.25.0...v19.26.0) (2025-09-01)


### Features

* **search:** adiciona modo execute ao p-search-type ([5a4d321](https://github.com/po-ui/po-angular/commit/5a4d321909ab86548429fa4a4d91a1a3c065ec3e))

## [19.25.0](https://github.com/po-ui/po-angular/compare/v19.24.0...v19.25.0) (2025-08-25)


### Features

* **header:** cria novo componente header ([5e90bdb](https://github.com/po-ui/po-angular/commit/5e90bdb3c19dfe0874418d1b0e33a379a4c7c802))
* **search:** adiciona modo locate ao p-search-type ([f585cf4](https://github.com/po-ui/po-angular/commit/f585cf4a7e67ace57524ae839b5361515661ec32))

## [19.24.0](https://github.com/po-ui/po-angular/compare/v19.23.0...v19.24.0) (2025-08-18)


### Features

* **context-tabs:** novo componente ([c725f07](https://github.com/po-ui/po-angular/commit/c725f07f4d9a831f127c561f7973989afd12ad49))

## [19.23.0](https://github.com/po-ui/po-angular/compare/v19.22.0...v19.23.0) (2025-08-14)


### ⚠ BREAKING CHANGES

* **widget:** deprecia variável --padding ([aef995c](https://github.com/po-ui/po-style/commit/aef995c89213556e7e709e1e2aa128b446642bb2))

A variável --padding está depreciada e será removida na v21 da biblioteca.

Utilizar --padding-header, --padding-body, e --padding-footer.


### Features

* **widget:** implementa definições do AnimaliaDS ([f09e8c2](https://github.com/po-ui/po-angular/commit/f09e8c208c6dd0d88c9b1a17b61b0caf8b5c16f8))


### Bug Fixes

* **sync:** adiciona fallback para body undefined ou null ([b017ded](https://github.com/po-ui/po-angular/commit/b017ded9582555a71e01edb3c6d1ebcf3776648e))

### [19.22.0](https://github.com/po-ui/po-angular/compare/v19.21.0...v19.22.0) (2025-08-04)

Compatibilidade com @totvs/thf-components@19.22.0

### [19.21.0](https://github.com/po-ui/po-angular/compare/v19.20.0...v19.21.0) (2025-07-28)

Compatibilidade com @totvs/thf-components@19.21.0


## [19.20.0](https://github.com/po-ui/po-angular/compare/v19.19.0...v19.20.0) (2025-07-21)


### Features

* **datepicker:** implementa acessibilidade com append-in-body ([ab96205](https://github.com/po-ui/po-angular/commit/ab9620523b3bb9d5caaccf0796db9a5d2ffe53b5))
* **i18n:** garante merge correto de literais no PO UI e THF-Components ([fd51277](https://github.com/po-ui/po-angular/commit/fd5127729fe4374e4f2a0010f2c914147436b374))
* **multiselect:** implementa acessibilidade com append-in-body ([0cdfc02](https://github.com/po-ui/po-angular/commit/0cdfc0232b23d9650da4d53f8b9a524f93fab7c9))


### Bug Fixes

* **overlay:** evita múltiplas instâncias do PoActiveOverlayService ([6a61998](https://github.com/po-ui/po-angular/commit/6a61998eb5dcafecfc47cd4de6d6edb6be5a0289))
* **table:** ajusta alinhamento de coluna fixa com ação única à esquerda ([c1c6681](https://github.com/po-ui/po-angular/commit/c1c66810ee9a5a86b1f870e514ae5e0fb08a6168))
* **table:** corrige alinhamento das colunas e mensagens sem itens ([f8cab4b](https://github.com/po-ui/po-angular/commit/f8cab4bcab75db72c879ed924ece81899ab0829d))
* **table:** corrige alinhamento do ícone e label da ação única ([aa83a75](https://github.com/po-ui/po-angular/commit/aa83a75cad8dc368858b05da72ef530c45869b5b))
* **table:** corrige sobreposição de colunas fixas com template cell


## [19.19.0](https://github.com/po-ui/po-angular/compare/v19.18.0...v19.19.0) (2025-07-07)


### Features

* **chart:** implementa nova funcionalidade stacked ([f83a733](https://github.com/po-ui/po-angular/commit/f83a733d11b286a213dae47e07492c5ee0829512))


### Bug Fixes

* **lookup:** corrige filtro aplicado indevidamente ao carregar itens ([3756412](https://github.com/po-ui/po-angular/commit/37564128ad0244a653b00dbf7a5a02fee3bae34c))
* **multiselect:** adiciona max-height ao input ([5d51c6a](https://github.com/po-ui/po-style/commit/5d51c6a734eb8de42ee778262a18435b28bf0d64))

## [19.18.0](https://github.com/po-ui/po-angular/compare/v19.17.1...v19.18.0) (2025-06-30)

### Features

* **combo:** implementar acessibilidade com append-in-body ([b9f4ee2](https://github.com/po-ui/po-angular/commit/b9f4ee203ad569586f79c21865b47400d4e2fafc))

### [19.17.1](https://github.com/po-ui/po-angular/compare/v19.17.0...v19.17.1) (2025-06-26)

Compatibilidade com @totvs/thf-components@19.17.1

### [19.17.0](https://github.com/po-ui/po-angular/compare/v19.16.0...v19.17.0) (2025-06-18)

### Features

* **combo:** adiciona espaçamento e bold no no item agrupador ([a067628](https://github.com/po-ui/po-style/commit/a067628b24b54ac05c3b4d7260073d75be0ff6a3))


### Bug Fixes

* **rich-text:** corrige alteração de cor parcial ([e3c531a](https://github.com/po-ui/po-angular/commit/e3c531a4f154254d91d695427bf7ab621bc34389))
* **tag:** cria propriedade interna ([191e212](https://github.com/po-ui/po-angular/commit/191e2127ebf0f55fe09e4038bab7cc63f24527d4))
* **toolbar:** corrige exibição do profile ao renderizar scroll ([f0719a1](https://github.com/po-ui/po-angular/commit/f0719a1304e124edced493ba8a32eddb4727956e))

## [19.16.0](https://github.com/po-ui/po-angular/compare/v19.15.0...v19.16.0) (2025-06-13)


### ⚠ BREAKING CHANGES

* **gauge:** marca componente `po-gauge` como @deprecated

O componente `po-gauge` não será mais mantido e
será removido em versões futuras.
A alternativa recomendada é utilizar o `po-chart` com `type="gauge"`.

### Features

* **chart:** implementa Animalia DS no tipo gauge ([232fe75](https://github.com/po-ui/po-angular/commit/232fe75030570a91a48221608ed1d42df079d97c))


* **gauge:** marca componente po-gauge como depreciado ([1a74f7e](https://github.com/po-ui/po-angular/commit/1a74f7e474f6e691a0a591446978f593200230b6))

### [19.15.0](https://github.com/po-ui/po-angular/compare/v19.14.0...v19.15.0) (2025-06-09)


### Bug Fixes

* **fields:** atualiza renderização de mensagens ao manipular forms ([5c0d9e7](https://github.com/po-ui/po-angular/commit/5c0d9e7fac889397b92b899724788d208e923394))

## [19.14.0](https://github.com/po-ui/po-angular/compare/v19.13.0...v19.14.0) (2025-06-02)


### Features

* **components:** adiciona emissão de evento blur ([cb70803](https://github.com/po-ui/po-angular/commit/cb70803a55f84175f28fcfb869bc1b3f16b4c6ea))


### Bug Fixes

* **dynamic-form:** corrige visible dinâmico dos campos ([80fb8c8](https://github.com/po-ui/po-angular/commit/80fb8c8a69416c4871ed958ae5178f451b9d413c))
* **rich-text:** corrige indicativo de direção nos literais ([4aeb103](https://github.com/po-ui/po-angular/commit/4aeb1038e0d61e7737b8cec1756490ddcd13b243))

## [19.13.0](https://github.com/po-ui/po-angular/compare/v19.12.0...v19.13.0) (2025-05-26)


### Features

* **table:** adiciona tamanho extraSmall ao p-spacing ([8bb30c2](https://github.com/po-ui/po-angular/commit/8bb30c2a1fad2ac0e989eb25491f80f9a9968eb4))
* **chart:** implementa Animalia DS no  chart tipo column ([89edf6d](https://github.com/po-ui/po-angular/commit/89edf6dfd1ed244d74b72880f1afac48cadcb91a)) - feature toggle
* **chart:** implementa Animalia DS no chart tipo area ([fdc4ff4](https://github.com/po-ui/po-angular/commit/fdc4ff472abbe9d5b796c66ff5a3883e26728883)) - feature toggle
* **chart:** implementa Animalia DS no chart tipo bar ([2fea61b](https://github.com/po-ui/po-angular/commit/2fea61bb6250217c12796e8f30faaac8674bee5b)) - feature toggle
* **chart:** implementa Animalia DS no chart tipo donut ([2a93eab](https://github.com/po-ui/po-angular/commit/2a93eabfb0572509815eedd6c405838565adaba0)) - feature toggle
* **chart:** implementa Animalia DS no chart tipo line ([ba9b87d](https://github.com/po-ui/po-angular/commit/ba9b87d6c186d984895b2a3aa8dee2cf23c5e2b7)) - feature toggle
* **chart:** implementa Animalia DS no chart tipo pie ([d835f23](https://github.com/po-ui/po-angular/commit/d835f2312bc9acb37c6fad87bd238a35faec2e5a)) - feature toggle

**Feature Toggle**: Adicione a chave `newChart` com o valor `true` no localStorage do navegador para ativar a nova versão dos gráficos.

A nova versão será habilitada por padrão em breve.


### Bug Fixes

* **lookup:** corrige o preenchimento do valor do componente ([17df3e1](https://github.com/po-ui/po-angular/commit/17df3e109ca2fb17819dadd1f43bde42f2ed20d2))
* **lookup:** corrige preenchimento múltiplo ao pesquisar "." ([fd6ba99](https://github.com/po-ui/po-angular/commit/fd6ba990b45b821f133fc4a1f5edeac87040b4e3)), closes [#2430](https://github.com/po-ui/po-angular/issues/2430)
* **security:** corrige dependências com vulnerabilidades reportadas ([b208098](https://github.com/po-ui/po-angular/commit/b20809892b7827c209c2fc3a64ef500018b2c17c))

## [19.12.0](https://github.com/po-ui/po-angular/compare/v19.11.0...v19.12.0) (2025-05-19)


### Features

* **switch:** adiciona propriedades para validação de erros ([32840ad](https://github.com/po-ui/po-angular/commit/32840ad4c60356475976a8665b32609149a37009))


### Bug Fixes

* **theme:** ajusta ordem de inserção de estilos no DOM ([9db6759](https://github.com/po-ui/po-angular/commit/9db67596f5407fcf71b88bcb59d59e1a4d671c32))

## [19.11.0](https://github.com/po-ui/po-angular/compare/v19.10.0...v19.11.0) (2025-05-09)


### Features

* **label:** implementa quebra de linha para textos do requirement ([d31679e](https://github.com/po-ui/po-style/commit/d31679e2ece50d300eaa1452a1a13c595249fa64))

## [19.10.0](https://github.com/po-ui/po-angular/compare/v19.9.0...v19.10.0) (2025-05-02)


### Features

* **combo/multiselect:** adiciona propriedade para controle de posição ([6c99a2f](https://github.com/po-ui/po-angular/commit/6c99a2fb077f6007a39fb270caf81af41401c032))

### [19.9.0](https://github.com/po-ui/po-angular/compare/v19.8.0...v19.9.0) (2025-04-22)

Compatibilidade com @totvs/thf-components@19.9.0


### [19.8.0](https://github.com/po-ui/po-angular/compare/v19.7.0...v19.8.0) (2025-04-14)


### Bug Fixes

* **storage:** sobrescreve dependência vulnerável @babel/runtime ([235b5ed](https://github.com/po-ui/po-angular/commit/235b5ed00e24bccf8d2615808eb7cca2c5e8ba85))

## [19.7.0](https://github.com/po-ui/po-angular/compare/v19.6.0...v19.7.0) (2025-03-31)


### Features

* **components:** ajusta buttons e fields conforme acessibilidade ([052ba28](https://github.com/po-ui/po-angular/commit/052ba28b5d54d02be2f11fca66dddc2560c7bb9b))
* **tabs:** adiciona o token --background-item-default ([d28df84](https://github.com/po-ui/po-angular/commit/d28df84c63510643dce76b177ebb89f84d80938e))
* **theme:** adiciona novo metodo para resetar tema ([c8d25d7](https://github.com/po-ui/po-angular/commit/c8d25d77b4c504a4d24ef915c7bcf2624a5789ad))


### Bug Fixes

* **lookup:** corrige seleção multipla ([86176f3](https://github.com/po-ui/po-angular/commit/86176f3aeabb00f86952134af47945179abb1640))

## [19.6.0](https://github.com/po-ui/po-angular/compare/v19.5.1...v19.6.0) (2025-03-24)


### Features

* **tabs:** adiciona tokens para customização de espaçamentos ([2e386f7](https://github.com/po-ui/po-angular/commit/2e386f767c137d5e68680bd76daecc802bcd8dbf))


### Bug Fixes

* **dynamic-view:** corrige utilização de optionsService em container ([7ba0bdb](https://github.com/po-ui/po-angular/commit/7ba0bdbe5495fe5d35412df2f7f80319979a957a))

### [19.5.1](https://github.com/po-ui/po-angular/compare/v19.5.0...v19.5.1) (2025-03-17)


### Bug Fixes

* **datapicker:** corrige validação do campo ([df1787e](https://github.com/po-ui/po-angular/commit/df1787e36bba891bd8ee3f35bd44ebda7f6d7123))
* **lookup:** corrige seleção de registros no modo múltiplo ([6995606](https://github.com/po-ui/po-angular/commit/6995606a7ed11b5249750758efe4cb104970d550))

## [19.5.0](https://github.com/po-ui/po-angular/compare/v19.4.0...v19.5.0) (2025-03-10)


### Features

* **components:** adiciona nova propriedade 'p-control-value-with-label' ([a31728d](https://github.com/po-ui/po-angular/commit/a31728d05732716a7f6d5ba703d2e282624e8bdb))


### Bug Fixes

* **dynamic-form:** ajusta emissão de evento para p-validate ([70f4b8d](https://github.com/po-ui/po-angular/commit/70f4b8d0d057c0d13670d48af76aeadf5c6b917c))
* **stepper:** corrige navegação entre os steps ([6f26e9a](https://github.com/po-ui/po-angular/commit/6f26e9a964f58e6ba6f290ac50116968c2bb4ec8))
* **table:** corrige requisição de múltiplas tabelas ([006bb7b](https://github.com/po-ui/po-angular/commit/006bb7b0d5e9058acd21ad8bd25c13e4df6be7e8))

### [19.4.0](https://github.com/po-ui/po-angular/compare/v19.3.1...v19.4.0) (2025-02-24)


### Bug Fixes

* **multiselect:** corrige remoção da tag para value 0 ([e05d5d0](https://github.com/po-ui/po-angular/commit/e05d5d0c3a5e1519dd8df6a9f7938dd7b05a5468))
* **table:** corrige warnings indesejados ao utilizar po-column-template ([0a20b6f](https://github.com/po-ui/po-angular/pull/2391/commits/0a20b6f27cfdfd602da3e55598384f18ab744e9f))
* **stepper:** evita validação excessiva de canActiveNextStep ([98f2429](https://github.com/po-ui/po-angular/pull/2388/commits/98f2429769d919d6b8e9748b2aee6c611c307f4e))

### [19.3.1](https://github.com/po-ui/po-angular/compare/v19.3.0...v19.3.1) (2025-02-20)


## Bug Fixes

* **i18n:** corrige rotina para obter literals  ([cf4a38f](https://github.com/po-ui/po-angular/commit/cf4a38ff047189986d354f173bddfff685450041))

## [19.3.0](https://github.com/po-ui/po-angular/compare/v19.2.0...v19.3.0) (2025-02-17)


### Features

* **components:** habilita exibição do help adicional através de atalho ([9799293](https://github.com/po-ui/po-angular/commit/97992932d192b310b6e8c91937a7ca0d29315f9e))


### Bug Fixes

* **i18n:** habilita o I18N_CONFIG com multi: true ([a0ac8ed](https://github.com/po-ui/po-angular/commit/a0ac8edc5e7d38ce83cc84fa8cd922e8e4b5f450))
* **table:** ajusta contagem de colunas extras na po-table ([e04017b](https://github.com/po-ui/po-angular/commit/e04017bf64466e28bde95713ec853f8470382ba3))
* **table:** corrige posição do ícone arrow para coluna detalhe ([9872a21](https://github.com/po-ui/po-angular/commit/9872a21bf96f5233bae99b248c8879d556530a1b))

### [19.2.0](https://github.com/po-ui/po-angular/compare/v19.1.0...v19.2.0) (2025-02-10)


### Bug Fixes

* **popover:** corrige posicionamento no po-table com virtual scroll ([9b51d05](https://github.com/po-ui/po-angular/commit/9b51d05f64e5589a08f70790147d431f2b180ef5))

## [19.1.0](https://github.com/po-ui/po-angular/compare/v19.0.0...v19.1.0) (2025-02-03)


### Features

* **chart:** adiciona possibilidade de formatação do eixo de valor ([8709bc6](https://github.com/po-ui/po-angular/commit/8709bc6bf1e84b8b20db7102b20d9e87024d1b44)), closes [#2358](https://github.com/po-ui/po-angular/issues/2358)
* **combo:** considera p-remove-initial-filter junto ao p-filter-service ([9eacf20](https://github.com/po-ui/po-angular/commit/9eacf204134b0e5f388e7b772fcf681ea895c165))
* **components:** implementa help adicional ao p-help ([7d5d32a](https://github.com/po-ui/po-angular/commit/7d5d32adf74e1047afb164f5d6dfc383c5bd0b73))

## [19.0.0](https://github.com/po-ui/po-angular/compare/v18.24.0...v19.0.0) (2025-01-29)


### ⚠ BREAKING CHANGES

* **icon:** substitui o prefixo 'ph' por 'an'

Substitui o prefixo 'ph' por 'an' seguindo as
definições da atualização da lib
@animaliads/animalia-icon

Antes:
`<i class="ph ph-arrow-fat-line-down"></i>`

Depois:
`<i class="an an-arrow-fat-line-down"></i>`

### Features

* **angular:** deve ser utilizado o Angular v19 ([8335b5a](https://github.com/po-ui/po-angular/commit/8335b5ad29a4ae46e993e6ccc80a8dccff1243f1))


### Bug Fixes

* **icons:** corrige migração dos ícones para v19 ([7d9c40e](https://github.com/po-ui/po-angular/commit/7d9c40e993d2833b09a2178b274da93daee9f438))


* **icons:** substitui a prefixo 'ph' por 'an' ([a59001e](https://github.com/po-ui/po-angular/commit/a59001ea22a9b25dc0f122918290b407cfffe1e5))

### [18.24.0](https://github.com/po-ui/po-angular/compare/v18.23.1...v18.24.0) (2025-01-27)


### Bug Fixes

* **accordion:** ajusta tipo do botão para evitar envio de formulário ([b4e37a8](https://github.com/po-ui/po-angular/commit/b4e37a832cc77a7a69d033841f1550d78019ae6f))
* **dynamic-form:** ajusta emissão de evento para p-validate ([6c64795](https://github.com/po-ui/po-angular/commit/6c64795f8d14d92a4db1c079353b81cadf1001b1))

### [18.23.1](https://github.com/po-ui/po-angular/compare/v18.23.0...v18.23.1) (2025-01-20)

Compatibilidade com @totvs/thf-components@18.23.1

## [18.23.0](https://github.com/po-ui/po-angular/compare/v18.22.0...v18.23.0) (2025-01-13)


### Features

* **fields:** adiciona limite na exibição de mensagens de erro ([e122d99](https://github.com/po-ui/po-angular/commit/e122d99326016f1febde97eb759dea8748d10248))
* **progress:** adiciona suporte a ações customizadas ([e7b05a8](https://github.com/po-ui/po-angular/commit/e7b05a8ecc9587dc398ae444b542c1a93b761519))

### [18.22.0](https://github.com/po-ui/po-angular/compare/v18.21.0...v18.22.0) (2024-12-23)

Compatibilidade com @totvs/thf-components@18.22.0

## [18.21.0](https://github.com/po-ui/po-angular/compare/v18.20.0...v18.21.0) (2024-12-16)


### Features

* **dynamics:** cria nova propriedade visibleFixedFilters ([1ccbbdc](https://github.com/po-ui/po-angular/commit/1ccbbdca1d40622ddb499c03be7ab672feef40b6))
* **input:** inclusão da propriedade `p-mask-no-length-validation` ([2fbbf86](https://github.com/po-ui/po-angular/commit/2fbbf861e73ae5a8967649fa46b4cd48fabf4e87))
* **stepper:** cria a propriedade p-disable-click ([c4c4239](https://github.com/po-ui/po-angular/commit/c4c42392562814db5075ce0a11fd0a9e086f20cf))

## [18.20.0](https://github.com/po-ui/po-angular/compare/v18.19.1...v18.20.0) (2024-12-11)


### Features

* **theme:** melhoria no tema para diferentes acessibilidades ([ca35dda](https://github.com/po-ui/po-angular/commit/ca35dda2bae3d25143f2a018fc6809d75f87f1fe))

### [18.19.1](https://github.com/po-ui/po-angular/compare/v18.19.0...v18.19.1) (2024-12-10)


### Bug Fixes

* **theme:** corrige quebra do tema ([4e5d67c](https://github.com/po-ui/po-angular/commit/4e5d67c481df65bf923626e46a3d4e0aa46defa9))

## [18.19.0](https://github.com/po-ui/po-angular/compare/v18.18.0...v18.19.0) (2024-12-09)


### Features

* **button:** adiciona input type ([9562105](https://github.com/po-ui/po-angular/commit/956210536bf435f5dcbfa1a8062cc427da52191d))
* **theme:** melhoria no tema para diferentes acessibilidades ([58425a1](https://github.com/po-ui/po-angular/commit/58425a13452a2de70c735dc1eba8751ecd9a0ee2))


### Bug Fixes

* **dynamic-view:** ajusta renderização do multiselect ([d77f819](https://github.com/po-ui/po-angular/commit/d77f819af58f4a005f2a145a522533c554b789a8)), closes [#2308](https://github.com/po-ui/po-angular/issues/2308)
* **page-job-scheduler:** corrige erro quando 'firstExecution' undefined ([c916ed4](https://github.com/po-ui/po-angular/commit/c916ed416e85980c5974b4c8b7db33dd0ea1b30f))

### [18.18.0](https://github.com/po-ui/po-angular/compare/v18.17.0...v18.18.0) (2024-12-03)

Compatibilidade com @po-ui/style@18.18.0


## [18.17.0](https://github.com/po-ui/po-angular/compare/v18.16.0...v18.17.0) (2024-12-02)


### Features

* **chart:** inclusão propriedade `p-data-label` para chart tipo `line` ([182d394](https://github.com/po-ui/po-angular/commit/182d394b260ada9c31e47eb5fb740e264962f72a))
* **dynamic-form:** adiciona mensagem de erro de required nos componentes ([7e74ff6](https://github.com/po-ui/po-angular/commit/7e74ff6d5ad2377cb4b278358b4b79c6b3a58e73))
* **fields:** adiciona mensagem de erro de required nos componentes ([43d1111](https://github.com/po-ui/po-angular/commit/43d1111a13f75cd63d9f4a7b460596edfec8d194))

## [18.16.0](https://github.com/po-ui/po-angular/compare/v18.15.0...v18.16.0) (2024-11-25)


### Features

* **progress:** cria propriedade p-disabled-cancel ([a820c84](https://github.com/po-ui/po-angular/commit/a820c84240e4a3fa590ce4d78bf886ee66b200b5))
* **upload:** cria propriedade p-disabled-remove-file ([ba7fe5b](https://github.com/po-ui/po-angular/commit/ba7fe5b993aaa283784783088ecb585eba408470))


### Bug Fixes

* **chart:** corrige espaço em branco ([4c81889](https://github.com/po-ui/po-angular/commit/4c818898e0b50e03e853776278ee720dc8aed7ef))
* **combo/select:** ajusta cores do chevron-down conforme AnimaliaDS ([d674f1f](https://github.com/po-ui/po-angular/commit/d674f1fac5893b37b44b1dde084493967c8e3bd5)), closes [#2154](https://github.com/po-ui/po-angular/issues/2154)
* **dynamic-form:** adiciona interface de multiselect em optionsService ([bad149c](https://github.com/po-ui/po-angular/commit/bad149caf0899433da39d546e0f261cf7f870a78))
* **dynamic-form:** corrige erro de visibilidade dos campos no container ([3647b03](https://github.com/po-ui/po-angular/commit/3647b031a7f5d7d0e5444e4ad0fbeb638d74fefe))

### [18.15.0](https://github.com/po-ui/po-angular/compare/v18.14.0...v18.15.0) (2024-11-18)

Compatibilidade com @totvs/thf-components@18.15.0


## [18.14.0](https://github.com/po-ui/po-angular/compare/v18.13.0...v18.14.0) (2024-11-11)


### Features

* **lookup:** implementa definições animalia-DS ([e694051](https://github.com/po-ui/po-angular/commit/e694051f2b8e99d329457f98950f4e034fd60b1d))
* **richtext:** inclusão propriedade para ocultar botões do toolbar ([c16dad4](https://github.com/po-ui/po-angular/commit/c16dad483eeddfec82864d879383b9408be12a9f))


### Bug Fixes

* corrige vulnerabilidades mapeadas pelo sonar ([0b0a7d3](https://github.com/po-ui/po-angular/commit/0b0a7d33c1f8e6d82f1dea6d1554ade8caa8a7dc))
* **date-picker:** corrige erro no console ([93e141c](https://github.com/po-ui/po-angular/commit/93e141c8b1dab661a70804f5682dc5293b07b50d))
* **datepicker:** corrige posicionamento do calendar ([f101416](https://github.com/po-ui/po-angular/commit/f10141662041529dea873e2670b231cfda3384c4))

## [18.13.0](https://github.com/po-ui/po-angular/compare/v18.12.0...v18.13.0) (2024-11-04)


### Features

* **dynamic-form:** cria propriedades requiredFieldErrorMessage e errorAsync ([662812f](https://github.com/po-ui/po-angular/commit/662812f8c1016ab2d8df884b56454fc35593f275))
* **fields:** cria propriedades requiredFieldErrorMessage e errorAsync ([ee20f96](https://github.com/po-ui/po-angular/commit/ee20f963b0c3aa4ccf78a65ebbd8a50c2b1b064a))


### Bug Fixes

* **page-job-scheduler:** ajusta diferença na data selecionada ([ebea302](https://github.com/po-ui/po-angular/commit/ebea3020dc52b4e8fbee2f8eab9623faf0cdf6b0))

## [18.12.0](https://github.com/po-ui/po-angular/compare/v18.11.0...v18.12.0) (2024-10-29)


### Features

* **container:** adiciona titulo ([5144053](https://github.com/po-ui/po-angular/commit/5144053a9a2ddd87cc7c4cbe7b299b7dea308194))


### Bug Fixes

* **accordion:** corrige texto grande no componente ([cc10dfc](https://github.com/po-ui/po-angular/commit/cc10dfc952673d4a7da18a3d7b0f859183c63847))
* **dynamic-form:** corrige requisição repetida ([ac8f918](https://github.com/po-ui/po-angular/commit/ac8f9183a236e70808a0b3b896f86fb8aec20546))
* **page-default:** ajusta propriedade `visible` do `PoPageAction` ([b503b19](https://github.com/po-ui/po-angular/commit/b503b1932bb5a03d03a943bca86e23af5c9d97c7)), closes [#1836](https://github.com/po-ui/po-angular/issues/1836)

## [18.11.0](https://github.com/po-ui/po-angular/compare/v18.10.0...v18.11.0) (2024-10-21)


### Features

* **dynamic-form:** cria propriedade `hideLabelStatus` na interface ([738f6f2](https://github.com/po-ui/po-angular/commit/738f6f22ea424396b797ef1e8bfa940d28e1c5b7))
* **page-slide:** implementa definições do animalia-DS ([1ae9457](https://github.com/po-ui/po-angular/commit/1ae9457351bb162b13089d1f163f7f1dd813f6d4))
* **switch:** cria propriedade `p-hide-label-status` ([929b241](https://github.com/po-ui/po-angular/commit/929b24134936397744621151f6ef7b058e78d337))


### Bug Fixes

* **page-login:** corrige literals `rememberUser` ([45c7d45](https://github.com/po-ui/po-angular/commit/45c7d4586e6606c0975e53b1feaf0bb81c12367b))
* **table:** aplica regra indeterminate no checkbox ([9b90946](https://github.com/po-ui/po-angular/commit/9b9094685f567b90285cd2d92806974bc2985cb7))

### [18.10.0](https://github.com/po-ui/po-angular/compare/v18.9.0...v18.10.0) (2024-10-14)


### Bug Fixes

* **dynamic-table:** corrige rota no `PageCustomAction` ([028dcaa](https://github.com/po-ui/po-angular/commit/028dcaa0b2906365b9e1d3e924b95dd89346ea1b))

## [18.9.0](https://github.com/po-ui/po-angular/compare/v18.8.0...v18.9.0) (2024-10-07)


### ⚠ BREAKING CHANGES

* **po-password:** Altera valor padrão da propriedade `p-no-autocomplete` de `false` para `true`
* **po-login:** Altera valor padrão da propriedade `p-no-autocomplete` de `false` para `true`
* **page-login:** Altera valor padrão da propriedade `p-no-autocomplete-login` de `false` para `true`

### Features

* **components:** permite melhor alinhamento ([67b9ca4](https://github.com/po-ui/po-angular/commit/67b9ca41c0d878212174531b0b57b4e7a3bf9e49))
* **media-query:** implementa serviço para media query customizável ([7121442](https://github.com/po-ui/po-angular/commit/71214423d494a60279c246210dd94b6f060128ce))


### Bug Fixes

* **change-password:** permite desabilitar auto-complete ([3c19a26](https://github.com/po-ui/po-angular/commit/3c19a269428e072534a947887172329791141c9e))


* **page-login:** altera valor padrão do `p-no-autocomplete-login` ([46c3380](https://github.com/po-ui/po-angular/commit/46c33801dc9e2224b13db96b6c29fe206df90365))
* **po-login:** altera valor padrão do `p-no-autocomplete` ([be35fc9](https://github.com/po-ui/po-angular/commit/be35fc9ea85380a876952fc723fb87ef84f630d3))
* **po-password:** altera valor padrão do `p-no-autocomplete` ([fa5563d](https://github.com/po-ui/po-angular/commit/fa5563da6b4fde9935874a06f76ab7f6cf2365cd))

## [18.8.0](https://github.com/po-ui/po-angular/compare/v18.7.0...v18.8.0) (2024-09-30)


### Features

* **stepper:** adiciona propriedade p-align-center ([260b596](https://github.com/po-ui/po-angular/commit/260b596e55e211881ef65c2abedb2db50f9ee390))
* **stepper:** implementa definições do AnimaliaDS ([e9b8b25](https://github.com/po-ui/po-angular/commit/e9b8b251e02435b7c22dad9a0214365ef61dfddc))


### Bug Fixes

* **table:** possibilita desabilitar a propriedade p-virtual-scroll ([a87a116](https://github.com/po-ui/po-angular/commit/a87a1163b35ede9305d1d49f51dd8deaf449e366))

## [18.7.0](https://github.com/po-ui/po-angular/compare/v18.6.0...v18.7.0) (2024-09-16)


### Features

* **menu:** customiza link do logo ([063195b](https://github.com/po-ui/po-angular/commit/063195bc177979139b7f4a0931e6a4c27baa6380))
* **sonar:** habilita análise Sonar Totvs ([ccf2aa8](https://github.com/po-ui/po-angular/commit/ccf2aa8d6d208322ed14a2c056f18cce99f9604c))

### [18.6.0](https://github.com/po-ui/po-angular/compare/v18.5.0...v18.6.0) (2024-09-09)


### Bug Fixes

* **toolbar:** corrige posicionamento do popup ao abrir notificação ([7ed23c9](https://github.com/po-ui/po-angular/commit/7ed23c9cc3c6465b267838f6e42105ac45a476a0))


### Docs

* **icons:** atualiza documentação para nova Lib Animalia Icons ([d934a92](https://github.com/po-ui/po-angular/commit/d934a92acacaa95d10f43ccfeba4afb080dbbf6f))


## [18.5.0](https://github.com/po-ui/po-angular/compare/v18.4.0...v18.5.0) (2024-09-02)


### Features

* **dynamic-view:** adiciona propriedade p-text-wrap ([119853c](https://github.com/po-ui/po-angular/commit/119853c2b31d37e79756853827d14f156257fe6d))

### [18.4.0](https://github.com/po-ui/po-angular/compare/v18.3.0...v18.4.0) (2024-08-26)


### Bug Fixes

* **listbox:** ajusta dimensões do loading-overlay no po-listbox ([77a7105](https://github.com/po-ui/po-angular/commit/77a7105961266fa9f2ab42ac9bce314df3d48e3b))
* **tabs:** corrige renderização das tabs no estado inicial do componente ([ed87c50](https://github.com/po-ui/po-angular/commit/ed87c5073ae18c122a0dd985abc1b6dc5ec1f389))

### [18.3.0](https://github.com/po-ui/po-angular/compare/v18.2.0...v18.3.0) (2024-08-19)


### Features

* **components:** implementa tokens para cor do texto em compatibilidade com tema dark ([10a5ddb](https://github.com/po-ui/po-style/commit/10a5ddb48e8663a04b0d1575b805d1403efef7b9))

## [18.2.0](https://github.com/po-ui/po-angular/compare/v18.1.0...v18.2.0) (2024-08-12)


### Features

* **job-scheduler:** cria diretiva p-job-scheduler-summary-template ([b6d69a9](https://github.com/po-ui/po-angular/commit/b6d69a940ddf32fd542497df0fb67ea0b5413bf3))

### [18.1.0](https://github.com/po-ui/po-angular/compare/v18.0.1...v18.1.0) (2024-08-05)


### Bug Fixes

* **treeview:** corrige abertura dentro de um `page-slide` ([a4c9a14](https://github.com/po-ui/po-angular/commit/a4c9a141d50d4bfdb1f04b5086d0108b5d826859))

### [18.0.1](https://github.com/po-ui/po-angular/compare/v18.0.0...v18.0.1) (2024-08-01)


### Bug Fixes

* **schematics:** corrige update em sub diretorios ([cd51737](https://github.com/po-ui/po-angular/commit/cd5173716dcafd8caee0288b54f1fdd3e1f6d4e8))

## [18.0.0](https://github.com/po-ui/po-angular/compare/v17.21.0...v18.0.0) (2024-07-29)

### BREAKING CHANGES

* **angular:** deve ser utilizado o Angular v18

Atualize seu projeto para utilizar a versão 18 do Angular, acesse a documentação [Guia de Atualização do Angular](https://update.angular.io/) para fazer a migração completa.

* **tabs:** removido propriedade `p-small`
* **tag:** removido propriedade `p-inverse`

### Code Refactoring

* **components:** remove depreciações ([39adc2d](https://github.com/po-ui/po-angular/commit/39adc2d55b99c28fb2eb711860bbf9948181a35b))


### Features

* **icon:** deprecia a lib Po Icon ([59aff87](https://github.com/po-ui/po-angular/commit/59aff8792d89813a421f2c8e2ffd4da3a7d81025))
* **dynamic-view:** adiciona `textColor` ([39adc2d](https://github.com/po-ui/po-angular/commit/39adc2d55b99c28fb2eb711860bbf9948181a35b))



## [17.21.0](https://github.com/po-ui/po-angular/compare/v17.20.0...v17.21.0) (2024-07-29)


### Features

* **mask:** disponibiliza `po-mask` ([edcc5db](https://github.com/po-ui/po-angular/commit/edcc5db34a67ac5f5e63230a480f0c2035498600))
* **upload:** adiciona o parâmetro `extraFormData` no evento `p-upload` ([08cf174](https://github.com/po-ui/po-angular/commit/08cf1742ee845bacfcdd461141fc94e63aea7e25)), closes [#1395](https://github.com/po-ui/po-angular/issues/1395)


## [17.20.0](https://github.com/po-ui/po-angular/compare/v17.19.0...v17.20.0) (2024-07-22)


### Features

* **menu:** adiciona propriedade p-search-tree-items ([d1e0480](https://github.com/po-ui/po-angular/commit/d1e048013eb0b595535742724f4413a28bc18405))


### Bug Fixes

* **lookup:** corrige itens selecionados que são omitidos após a pesquisa ([9dbdee1](https://github.com/po-ui/po-angular/commit/9dbdee15f138307c006d86aa92b6cf3822973bd1))

## [17.19.0](https://github.com/po-ui/po-angular/compare/v17.18.1...v17.19.0) (2024-07-15)


### Features

* **page-login:** permite desabilitar o autocomplete ([e6d5d61](https://github.com/po-ui/po-angular/commit/e6d5d614f5f21da77eb92e0b137f8b8e8f83a8d8))


### Bug Fixes

* **table:** corrige erro no console ([f74447b](https://github.com/po-ui/po-angular/commit/f74447b1b3978d694f7335f417a60ee8d0ed3a06))

### [17.18.1](https://github.com/po-ui/po-angular/compare/v17.18.0...v17.18.1) (2024-07-11)


### Bug Fixes

* **tabs:** corrige posicionamento do dropdown ([b0f42b5](https://github.com/po-ui/po-angular/commit/b0f42b5cc7c2916c2297134d0d98ea3ff1a254a4))

### [17.18.0](https://github.com/po-ui/po-angular/compare/v17.17.1...v17.18.0) (2024-07-08)


### Bug Fixes

* **stepper:** corrige status disabled do stepper ([27dd6e1](https://github.com/po-ui/po-angular/commit/27dd6e1e541a9f2a6f84208740914673ba606b4b))
* **tab-dropdown:** corrige posicionamento do po-listbox possibilitando uma visibilidade melhor dos itens ([8c3aa86](https://github.com/po-ui/po-angular/commit/8c3aa8690922e66e6eaf004bac1da89ce4048a67))
* **table:** corrige erro no console ao incluir o componente dentro de um po-modal ([b7e4dbf](https://github.com/po-ui/po-angular/commit/b7e4dbfeb4797aee043b5ffaaf860bed8ffe711a))
* **toaster:** corrige z-index e cor ícone warning no tema dark ([b575b81](https://github.com/po-ui/po-angular/commit/b575b8156effec5e6719f01b089c614b54865505))

### [17.17.1](https://github.com/po-ui/po-angular/compare/v17.17.0...v17.17.1) (2024-07-02)

Compatibilidade com @totvs/thf-components@17.17.1


### [17.17.0](https://github.com/po-ui/po-angular/compare/v17.16.1...v17.17.0) (2024-07-01)

* **icon:** remove import svg da lib Phosphor ([8d60b23](https://github.com/po-ui/po-style/commit/8d60b23db2bfc080ce072f54e4a4eefca86fec49))

Compatibilidade com @totvs/thf-components@17.17.0


### [17.16.1](https://github.com/po-ui/po-angular/compare/v17.16.0...v17.16.1) (2024-06-25)

Compatibilidade com @totvs/thf-components@17.16.1

## [17.16.0](https://github.com/po-ui/po-angular/compare/v17.15.2...v17.16.0) (2024-06-24)


### Features

* **icon:** adiciona biblioteca de ícones phosphor ([1d759e0](https://github.com/po-ui/po-style/commit/1d759e0bc4602e0effbe514a8f44c6935e8ad1cc))
* **icon:** permite chavear lib de ícones ([ff2426a](https://github.com/po-ui/po-angular/commit/ff2426abee238e12778e265336143fa99ce237a0))
* **toaster:** criação do componente po-toaster ([d39f20c](https://github.com/po-ui/po-angular/commit/d39f20c1c1b5d8a78a39333844f61797e844bc7e))


### Bug Fixes

* **tabs:** ajusta reposicionamento de tabs filhas ([0fed393](https://github.com/po-ui/po-angular/commit/0fed393b311154c4483aa48ad895ce6bc3d8fd31))

### [17.15.2](https://github.com/po-ui/po-angular/compare/v17.15.1...v17.15.2) (2024-06-18)


### Bug Fixes

* **tabs:** corrige emissão de evento p-click ([08b7f8d](https://github.com/po-ui/po-angular/commit/08b7f8da55092504cc5c061244043dbfb92c5526))

### [17.15.1](https://github.com/po-ui/po-angular/compare/v17.15.0...v17.15.1) (2024-06-17)

Compatibilidade com @totvs/thf-components@17.15.1

## [17.15.0](https://github.com/po-ui/po-angular/compare/v17.14.0...v17.15.0) (2024-06-17)


### Features

* **disclaimer:** adiciona propriedade para validar exibição do tooltip ([52bec69](https://github.com/po-ui/po-angular/commit/52bec69d04e335ad6db98a601ec48ee8365de1d1))
* **tabs:** adiciona reordenação visual das abas ([9244235](https://github.com/po-ui/po-angular/commit/9244235d945f04f3e4bcf71890e9ebde154c1393))

### [17.14.0](https://github.com/po-ui/po-angular/compare/v17.13.1...v17.14.0) (2024-06-10)

Compatibilidade com @totvs/thf-components@17.14.0

### [17.13.1](https://github.com/po-ui/po-angular/compare/v17.13.0...v17.13.1) (2024-06-04)

Compatibilidade com @totvs/thf-components@17.13.1

## [17.13.0](https://github.com/po-ui/po-angular/compare/v17.12.0...v17.13.0) (2024-06-03)


### Features

* **clean:** atualiza icone definido pelo animalia ([b44a721](https://github.com/po-ui/po-angular/commit/b44a7218a2823e095d94826b51e1b6395be4840a))
* **search:** inclusão da propriedade filterSelect ([4057910](https://github.com/po-ui/po-angular/commit/4057910ddaa56a3698aea686739173a6943f1ef6))


### Bug Fixes

* **tema:** correção do icone no po-select ([f0e28cc](https://github.com/po-ui/po-angular/commit/f0e28cc283581183b7f7d0dc6b47bf515d81514a))

## [17.12.0](https://github.com/po-ui/po-angular/compare/v17.11.0...v17.12.0) (2024-05-27)


### Features

* **disclaimer:** adiciona propriedades internas ([2cd834b](https://github.com/po-ui/po-angular/commit/2cd834b47e3258e56f8c8c8009cefd4645ba2cd4))


### Bug Fixes

* **combo:** corrige a rotina de focus do componente na inicialização ([576631d](https://github.com/po-ui/po-angular/commit/576631d88bfa43ede9bd67dbf772c822d67e9c34))
* **listbox:** corrige emissão de eventos no `po-combo` e `po-multiselect` ([a9801ec](https://github.com/po-ui/po-angular/commit/a9801eca3370a0e5cb2ecd7d75860b243c0eff01))
* **menu:** corrige sobreposicao da `po-tooltip` ([4384d3d](https://github.com/po-ui/po-angular/commit/4384d3d53617a2ac297fe56c58d8dd61d7cd2619))
* **page-dynamic:** corrige container sem titulo quando o valor é `null` e utiliza serviço ([9f072b5](https://github.com/po-ui/po-angular/commit/9f072b5a9b350d91191807db63fd4dcff9cb2fb2))
* **page:** corrige a propriedade "type" das actions que determina o tipo do botão entre `danger` e `default` ([be33782](https://github.com/po-ui/po-angular/commit/be337826105dd8d6012b302db60f9c144d3630f5))

## [17.11.0](https://github.com/po-ui/po-angular/compare/v17.10.0...v17.11.0) (2024-05-20)


### Features

* **dynamic-table:** repassa propriedade p-spacing e p-text-wrap ([a01890d](https://github.com/po-ui/po-angular/commit/a01890d641859b29ad03d37759c4cd7e08714cee))
* **icon:** inclui dicionário de tokens ([e0527ea](https://github.com/po-ui/po-angular/commit/e0527ea952333227b190a5a220a8e75761adb855))
* **lookup:** inclui p-spacing e p-text-wrap ([d1ab4cc](https://github.com/po-ui/po-angular/commit/d1ab4cc0d6661f11ef8577a1c34bb7c5e6d2ea84))
* **menu:** adiciona tooltip para exibição do shortLabel ([de9c951](https://github.com/po-ui/po-angular/commit/de9c951f6f1b1c84c8d8d9e9473d0d278f1f53cd))
* **table:** permite mais visão de itens e colunas ([18684a7](https://github.com/po-ui/po-angular/commit/18684a7a094bf878e20e97dfa82c34d345084f2b))

### [17.10.0](https://github.com/po-ui/po-angular/compare/v17.9.0...v17.10.0) (2024-05-14)

Compatibilidade com @totvs/thf-components@17.10.0

## [17.9.0](https://github.com/po-ui/po-angular/compare/v17.8.0...v17.9.0) (2024-05-13)


### Features

* **job-scheduler:** adiciona possibilidade de inclusao de varias etapas ([8d91210](https://github.com/po-ui/po-angular/commit/8d91210479053d3a10c2a0df15a50b1fcb35d516))
* **temas:** implementa melhorias no serviço de troca de temas ([d7345ba](https://github.com/po-ui/po-angular/commit/d7345ba7dcd93897b284c554624666be6a130eaf))
* **theme:** adiciona serviço para a troca de tema ([2e125b0](https://github.com/po-ui/po-angular/commit/2e125b0edb5435262225367d34e7ff00f7e9290e)), closes [#1964](https://github.com/po-ui/po-angular/issues/1964)


### Bug Fixes

* **table:** corrige coluna do tipo label ([785cb64](https://github.com/po-ui/po-angular/commit/785cb64d1c55c49cefcd4c1bf769e9095c923dfd))

## [17.8.0](https://github.com/po-ui/po-angular/compare/v17.7.0...v17.8.0) (2024-05-06)


### Features

* **table:**  adiciona propriedade `p-text-wrap` para permitir quebra de linha no conteúdo da tabela ([867d40c](https://github.com/po-ui/po-angular/commit/867d40c31d5d1c885cd7f069546a460087482833))

### [17.7.0](https://github.com/po-ui/po-angular/compare/v17.6.0...v17.7.0) (2024-04-26)

Compatibilidade com @totvs/thf-components@17.7.0

## [17.6.0](https://github.com/po-ui/po-angular/compare/v17.5.0...v17.6.0) (2024-04-22)

### Features

Compatibilidade com @totvs/thf-components@17.6.0

* **dynamic:** inclusão da propriedade container ([5302244](https://github.com/po-ui/po-angular/commit/530224431d96afe89f45c11fcb5300e42c4c70b1))
* **search:** inclusão do listbox ao fazer o search ([6c8f299](https://github.com/po-ui/po-angular/commit/6c8f2993af5cf74c9b1ca9b01cefa26ae384da5b))

### [17.5.0](https://github.com/po-ui/po-angular/compare/v17.4.0...v17.5.0) (2024-04-15)


### Bug Fixes

* **combo:** Ao enviar o setInputValue como null, deve-se mudar o 'selectedValue' e 'selectedOption' para valor nulo ([70c5ac0](https://github.com/po-ui/po-angular/commit/70c5ac089d9073d6db80e99d00add3d6cdb86d8e))

### Features

Compatibilidade com @totvs/thf-components@17.5.0

## [17.4.0](https://github.com/po-ui/po-angular/compare/v17.3.0...v17.4.0) (2024-04-08)


### Features

* **dynamic-edit:** inclui p-notification-type ([1d6a166](https://github.com/po-ui/po-angular/commit/1d6a166c2b7fb0c6b9fc0cec616c85f2f2335ebc))


### [17.3.0](https://github.com/po-ui/po-angular/compare/v17.2.0...v17.3.0) (2024-04-01)

### Bug Fixes

* **schematics:** corrige comando generate em projetos standalone ([ca27f05](https://github.com/po-ui/po-angular/commit/ca27f05489b3a273686a59b1b79a03eb22201524))

### Features

Compatibilidade com @totvs/thf-components@17.3.0


### [17.2.0](https://github.com/po-ui/po-angular/compare/v17.1.1...v17.2.0) (2024-03-25)

### Bug Fixes

* **dynamic-view:** correção campos duplicados ([b4ee54a](https://github.com/po-ui/po-angular/commit/b4ee54ae0c7529a1918d5ad5b50e86021c7f2a0c))

### Features

Compatibilidade com @totvs/thf-components@17.2.0


## [17.1.1](https://github.com/po-ui/po-angular/compare/v17.1.0...v17.1.1) (2024-03-18)

### Bug Fixes

* **page-slide:** ajusta regra do foco no elemento ([6dd317c](https://github.com/po-ui/po-angular/commit/6dd317c49e1d92115905f2fe9561cac825ed9c6d))
* **po-page-dynamic-table:**  aplica ordem correta a colunas ([bc9cdcb](https://github.com/po-ui/po-angular/commit/bc9cdcbd2ca2fef06f9fc653d9ecc400a39fdd23))

## [17.1.0](https://github.com/po-ui/po-angular/compare/v17.0.0...v17.1.0) (2024-03-11)

**build:** atualiza para o Angular 17@latest

# [17.0.0](https://github.com/po-ui/po-angular/compare/v16.16.0...v17.0.0) (2024-03-04)

### BREAKING CHANGES

* **angular:** deve ser utilizado o Angular v17

Atualize seu projeto para utilizar a versão 17 do Angular, acesse a documentação [Guia de Atualização do Angular](https://update.angular.io/) para fazer a migração completa.

* **utils:** removido método `browserLanguage` do utils.
Utilize o método `getShortBrowserLanguage`.

* **table:** removida propriedade `p-hide-text-overflow`
Por regras de acessibilidade a célula da tabela apresentará reticências automáticamente quando não houver espaço para o seu contéudo e por isso a propriedade será depreciada.

* **container:** removida propriedade `p-no-shadow`
Desabilita o sombreamento em torno do po-container. Não é mais possível definir shadow para o po-container por questões de acessibilidade e usabilidade, por isso não indicamos mais o uso desta propriedade.

* **button-group:** removida propriedade `p-small`
Por regras de acessibilidade o botão não terá mais um tamanho menor do que 44px e por isso a propriedade será depreciada.

* **button:** removida propriedade `p-small`
Por regras de acessibilidade o botão não terá mais um tamanho menor do que 44px e por isso a propriedade será depreciada.

### Code Refactoring

* **button-group:** remove a propriedade `p-small` ([3fce646](https://github.com/po-ui/po-angular/commit/3fce646fdfe0b51456af662bac70955d57ac5fb2))
* **button:** remove a propriedade `p-small` ([aa9b8bd](https://github.com/po-ui/po-angular/commit/aa9b8bd78716a6fee2efca541343e21547b0f9bd))
* **container:** remove a propriedade `p-no-shadow` ([3339164](https://github.com/po-ui/po-angular/commit/333916429fbf7a5df6f26f914f5e4c61583a4db5))
* **table:** remove a propriedade `p-hide-text-overflow` ([4d03932](https://github.com/po-ui/po-angular/commit/4d03932392206ee93822ce0b038acbaf963d2fc7))
* **utils:** remove o método `browserLanguage` ([0b21c2e](https://github.com/po-ui/po-angular/commit/0b21c2e335ab7d60fa48b43cc16977d52a5b5f1c))

### Bug Fixes

* **listbox:** corrige `listbox` para permitir o uso de `TemplateRef` sem quebrar a aplicação ([618d096](https://github.com/po-ui/po-angular/commit/618d0962e40e9fe55c044d5742e2dde1cd4f4dc1))

### Features

* **input:** inclui variável de controle para o `p-change-model` ([4f19adc](https://github.com/po-ui/po-angular/commit/4f19adc4e7b9d7c4d7c1dd5a8ef3b6eebaad35eb))
* **schematics:** inclui tratamento em projetos do tipo standalone ([bda3da6](https://github.com/po-ui/po-angular/commit/bda3da6621ae5b3e94a7f2ab6c9538c18d21463d))
* **schematics:** migração para v.17 ([cb8e0d5](https://github.com/po-ui/po-angular/commit/cb8e0d580ad04d117c7bf2fd8001537cf29c5833))

## [16.16.0](https://github.com/po-ui/po-angular/compare/v16.15.0...v16.16.0) (2024-02-26)


### Bug Fixes

* **dynamic-view:** corrigido problema de ordenação dos campos ([2cc877e](https://github.com/po-ui/po-angular/commit/2cc877e886e3dd36b5884b91d76a4a6a4085eda7))

# [16.15.0](https://github.com/po-ui/po-angular/compare/v16.14.0...v16.15.0) (2024-02-15)


### Bug Fixes

* **popup:** ajusta lista ao acionar `scroll` ([7fe167f](https://github.com/po-ui/po-angular/commit/7fe167fcd6eec82b119548cdfe766c499c64028f))


### Features

* **page-header:** inclusão do subtitle ([20c2e1a](https://github.com/po-ui/po-angular/commit/20c2e1a2f889fa485c8ff7e6244ae16338ed9e65))
* **tabs:** implementa definiçoes do animaliaDS ([1c6a6b3](https://github.com/po-ui/po-angular/commit/1c6a6b39bfee6c704e2aab0da0703ddbfefd84ff))



# [16.14.0](https://github.com/po-ui/po-angular/compare/v16.13.0...v16.14.0) (2024-02-05)


### Bug Fixes

* **page-slide:** ajusta largura do `po-page-slide` ([4e4a458](https://github.com/po-ui/po-angular/commit/4e4a4582b3a18f11e0597576d87265ba6bfe4bc7))


### Features

* **dynamic-view:** adicionado optionsService e optionsMulti ([05475a5](https://github.com/po-ui/po-angular/commit/05475a59e90fcbed75f7895125672622f42b47aa))
* **dynamic-edit:** otimiza validacao ([de84187](https://github.com/po-ui/po-angular/commit/de8418748ed83c3db554b29d544c8f1c3403a83a))



# [16.13.0](https://github.com/po-ui/po-angular/compare/v16.12.0...v16.13.0) (2024-01-29)


### Bug Fixes

* **table:** ajusta propriedade width das colunas ([c46d0b0](https://github.com/po-ui/po-angular/commit/c46d0b05a46898abbb15576482c76db19af6300b))


### Features

* **po-dynamic-view:** adicionado a propriedade params ([f737eef](https://github.com/po-ui/po-angular/commit/f737eefb2829eb71dff6a217b480aa52e1159458))



# [16.12.0](https://github.com/po-ui/po-angular/compare/v16.11.0...v16.12.0) (2024-01-22)


### Bug Fixes

* **multiselect:** corrige comportamento ao utilizar a tecla Tab ([36cf24c](https://github.com/po-ui/po-angular/commit/36cf24c58bcba3e4e3b762253b19b9568fb24e65))


### Features

* **disclaimer-group:** reutiliza `po-tag` no componente ([e8ab1a7](https://github.com/po-ui/po-angular/commit/e8ab1a7d5c7fa475f1f3c19182d17dacd3747b6e))
* **po-dynamic-view:** adiciona `format` aos valores ([c4ac760](https://github.com/po-ui/po-angular/commit/c4ac760552a17d12b1a63304e6035cbaee69fe95))
* **tag:** ajusta área de click mínima ([5e47c82](https://github.com/po-ui/po-angular/commit/5e47c82731d48b0880c99adfd9a73401a9fc0a9a))



# [16.11.0](https://github.com/po-ui/po-angular/compare/v16.10.0...v16.11.0) (2024-01-12)


### Bug Fixes

* **dynamic-search:** limpa campo de busca rápida ([6ca2dbd](https://github.com/po-ui/po-angular/commit/6ca2dbd6c21ca1d335584e77f974a5aade4fc6c8))


### Features

* **badge:** novo componente ([43f3186](https://github.com/po-ui/po-angular/commit/43f318639d0069e56841d5a1cc8e4e3e149b0dde))
* **menu:** permite habilitar o automatic toggle ([610f087](https://github.com/po-ui/po-angular/commit/610f087f19c88cf8bf5205e28e33379b0c3bc18e))
* **po-dynamic-view:** aprimora exibição de booleans ([9ff2721](https://github.com/po-ui/po-angular/commit/9ff27212a0733c8bf7bdf2fdb3420bfccbaafc31))



# [16.10.0](https://github.com/po-ui/po-angular/compare/v16.9.0...v16.10.0) (2023-12-21)


### Bug Fixes

* **select:** trata o placeholder do componente no browser Safari ([7fe25b5](https://github.com/po-ui/po-angular/commit/7fe25b590e538bdd8732cf2cc7030fec21b334ca))


### Features

* **job-scheduler:** cria evento de output de erro e sucesso ([809cee2](https://github.com/po-ui/po-angular/commit/809cee2c2f5e1c4df693a12b003407e696cccb34))
* **search:** implementa modo trigger no componente ([196ba3e](https://github.com/po-ui/po-angular/commit/196ba3ef6d47d72715b796d9dc3012afeb96dae7))



# [16.9.0](https://github.com/po-ui/po-angular/compare/v16.8.0...v16.9.0) (2023-12-11)


### Bug Fixes

* **listbox:** ajusta redimensionamento do loading ([9d78856](https://github.com/po-ui/po-angular/commit/9d7885677c2ef5a4b612808b73f5bd8b9ed7953a))
* **table:** ajusta redimensionamento do loading ([482cc97](https://github.com/po-ui/po-angular/commit/482cc97cee44ed33adb25dcda2bd184283c1ec6f))


### Features

* **loading-overlay:** inclui controle de tamanho ([0f72ba9](https://github.com/po-ui/po-angular/commit/0f72ba9b7612cc39aff1a99278f30468303d0071))
* **loading:** torna o p-size dinâmico ([8365698](https://github.com/po-ui/po-angular/commit/8365698f21ec553046dda6af815acb5941eaa97e))



# [16.8.0](https://github.com/po-ui/po-angular/compare/v16.7.0...v16.8.0) (2023-12-05)


### Features

* **progress:** implementa definições do AnimaliaDS ([ad59a5e](https://github.com/po-ui/po-angular/commit/ad59a5ee0f92e7fe14ef9cf83101188622017564))
* **search:** implementa animaliaDS e externaliza para uso no portal ([0bdc067](https://github.com/po-ui/po-angular/commit/0bdc067478afdc80c6c018fc2ad00d5145b2b395))



# [16.7.0](https://github.com/po-ui/po-angular/compare/v16.6.1...v16.7.0) (2023-11-17)


### Features

* **accordion:** ajusta navegação do elemento através de viewChild ([cbb93e8](https://github.com/po-ui/po-angular/commit/cbb93e8091fb92a76527d02f7a08e296d3b832dc))
* **dynamic-form:** adiciona escolha entre `po-switch` ou `po-checkbox` ([1b91e50](https://github.com/po-ui/po-angular/commit/1b91e50a90647aa7e8406ae906cf1a3f7a48158f)), closes [#1420](https://github.com/po-ui/po-angular/issues/1420)
* **loading-icon:** implementa definições do AnimaliaDS ([d126499](https://github.com/po-ui/po-angular/commit/d12649995734f35b78c81efb84ebc359d213e907))
* **loading-overlay:** implementações AnimaliaDS ([dee3db4](https://github.com/po-ui/po-angular/commit/dee3db49141d0b1adc9907d5ef191213686c0651))
* **overlay:** novo componente de uso interno ([5698533](https://github.com/po-ui/po-angular/commit/5698533dfbfa547b49ce12bf7e99210ece7f2b03))
* **theme-builder:** implementa novos componentes animalizados ([2f6b1a6](https://github.com/po-ui/po-angular/commit/2f6b1a6f130aab6e636ef6b821ec458b140cf1b3))



## [16.6.1](https://github.com/po-ui/po-angular/compare/v16.6.0...v16.6.1) (2023-11-13)


### Bug Fixes

* **combo:** corrige fechamento do listbox após perda de foco ([a6cfa1a](https://github.com/po-ui/po-angular/commit/a6cfa1abaefb589453441742ca3e5ba78892ef8c))
* **listbox:** corrige clique no checkbox ([d303af0](https://github.com/po-ui/po-angular/commit/d303af0aba21e956be81636ffc8a24d36ad1683f))
* **multiselect:** corrige fechamento do listbox após perda de foco ([f4d9437](https://github.com/po-ui/po-angular/commit/f4d9437ed753aa2c4e0b5fe5c3b1200f3a868971))



# [16.6.0](https://github.com/po-ui/po-angular/compare/v16.5.0...v16.6.0) (2023-11-03)


### Bug Fixes

* **combo:** corrige chamada repetida no componente ([f78548e](https://github.com/po-ui/po-angular/commit/f78548eb9f77197a2536ce7c262df059e31a765a))


### Features

* **combo:** implementa definições do AnimaliaDS ([c710527](https://github.com/po-ui/po-angular/commit/c71052743a315e72a50331ab01402ee1aef8e3cd))



# [16.5.0](https://github.com/po-ui/po-angular/compare/v16.4.1...v16.5.0) (2023-10-31)


### Bug Fixes

* **table:** corrige valores padrão de propriedades ([f92633d](https://github.com/po-ui/po-angular/commit/f92633d9ddd3aaa9b7695495efd3d19179c56fa1))
* **rich-text:** impede envio de dados ao escolher cor ([d7a7f24](https://github.com/po-ui/po-angular/commit/d7a7f24b10d1f691f56b244afcabe871e7138c35))


### Features

* **multiselect:** implementa as definições do AnimaliaDS ([f31c075](https://github.com/po-ui/po-angular/commit/f31c0750d6ba4eeb9f6726f274f863fb071ac4ac))



## [16.4.1](https://github.com/po-ui/po-angular/compare/v16.4.0...v16.4.1) (2023-10-23)

Compatibilidade com po-theme-totvs


# [16.4.0](https://github.com/po-ui/po-angular/compare/v16.3.0...v16.4.0) (2023-10-20)


### Bug Fixes

* **menu:** ajusta a aparência do componente nos navegadores Safari e Firefox. ([3e60513](https://github.com/po-ui/po-angular/commit/3e605139b015ccc3ba99f3581780d0878e08f256))
* **table:** corrige ordenação dos itens após uma pesquisa ([21e8adc](https://github.com/po-ui/po-angular/commit/21e8adcb6e7608f56dade25c3f9cbc9d789d38ad))


### Features

* **combo:** cria propriedade `p-append-in-body` para renderizar a listagem do componente fora do conteúdo principal ([d64b4a6](https://github.com/po-ui/po-angular/commit/d64b4a618e8b5c37923d5bc7211b8aaa9b7c3a1a))
* **dynamic-form:** adiciona a propriedade `formField` para o  `upload` ([db37399](https://github.com/po-ui/po-angular/commit/db37399b76b1127be1741e996387015af9d97326)), closes [#1847](https://github.com/po-ui/po-angular/issues/1847)
* **dynamic-view:** Inclui propriedade  `searchService`, `fieldLabel`, `fieldValue` e `concatLabelValue` ([6eb01fa](https://github.com/po-ui/po-angular/commit/6eb01fac6f1770c9d33822c0589c8713737edd2f))
* **multiselect:** cria propriedade `p-append-in-body` para renderizar a listagem do componente fora do conteúdo principal ([5809027](https://github.com/po-ui/po-angular/commit/5809027979eebe6a1ebd4e935dbd8115e46dacd4))
* **tag:** implementa variação de status neutral ([1c7fb8a](https://github.com/po-ui/po-angular/commit/1c7fb8a371f718bff94aa16a5fa4157cab25c93a))



# [16.3.0](https://github.com/po-ui/po-angular/compare/v16.2.1...v16.3.0) (2023-10-09)


### Bug Fixes

* **input:** adiciona indicação visual de campo inválido ([90e9362](https://github.com/po-ui/po-angular/commit/90e93629e5c6adfa014a6f6865f0c92e44581f5d))


### Features

* **accordion:** implementa definições do AnimaliaDS ([79d15f2](https://github.com/po-ui/po-angular/commit/79d15f291fb6952f7c27250da83edfebd619028a))
* **breadcrumb:** implementa definições do AnimaliaDS ([c2772ce](https://github.com/po-ui/po-angular/commit/c2772ce3442eedcdd8c41d9c9ecc3f8491c185e7))
* **dynamic-table:** implementa opção de esconder gerenciador de colunas ([1cd1ba9](https://github.com/po-ui/po-angular/commit/1cd1ba91d439d010686899b31f523f51aa4ccb20))
* **lookup:** implementa opção de esconder gerenciador de colunas ([2bc70bd](https://github.com/po-ui/po-angular/commit/2bc70bd7ca978bffaabe83172dcb53f65dfbc9ea))
* **tree-view:** seleção única e customizada ([7e9c9da](https://github.com/po-ui/po-angular/commit/7e9c9da049f1d575cb68aeeaffb1933f2700309e))
* **upload:** inclui a propriedade `url` no evento `upload` ([6c8a9af](https://github.com/po-ui/po-angular/commit/6c8a9afe48043256391880e832050403cb76925e)), closes [#1825](https://github.com/po-ui/po-angular/issues/1825)



## [16.2.1](https://github.com/po-ui/po-angular/compare/v16.2.0...v16.2.1) (2023-10-02)


### Bug Fixes

* **listview:** adiciona propriedade p-danger no botão de ação ([67cdedd](https://github.com/po-ui/po-angular/commit/67cdedd5a82fd39e756e0c9141ab8fc8791b0c3c))



## [16.2.0](https://github.com/po-ui/po-angular/compare/v16.1.0...v16.2.0) (2023-09-25)


### Bug Fixes

* **checkbox:** corrige foco no checkbox ([5feecee](https://github.com/po-ui/po-angular/commit/5feeceef28945335c3901725614d8b866d822bf0))
* **lookup:** traducoes russo ([297f546](https://github.com/po-ui/po-angular/commit/297f546bc7e3d21ba78e39c04519f03cd25461e5))
* **page-edit:** valida campos obrigatórios ([32ee81a](https://github.com/po-ui/po-angular/commit/32ee81a72c25647894579ae1ce09cf026d94c38d))
* **table:** corrige ordenação após filtragem de itens ([2e3a5e1](https://github.com/po-ui/po-angular/commit/2e3a5e130f95b386ab57359142e0bdffe425f691))



# [16.1.0](https://github.com/po-ui/po-angular/compare/v16.0.0...v16.1.0) (2023-09-18)


### Bug Fixes

* **combo:** corrige posicionamento ([73efeaa](https://github.com/po-ui/po-angular/commit/73efeaa279b12dfc8ba0cd68d64ad5d49374445a))
* **table:** corrige ordenação ([d61b7f1](https://github.com/po-ui/po-angular/commit/d61b7f1a9bc06cd2e86644166fc47028cb803f74)), closes [#1793](https://github.com/po-ui/po-angular/issues/1793)


### Features

* **tree-view:** adiciona propriedade p-max-level ([323dff2](https://github.com/po-ui/po-angular/commit/323dff244727fd35fa840f6b8d228915fc6b6534))



# [16.0.0](https://github.com/po-ui/po-angular/compare/v15.15.0...v16.0.0) (2023-09-05)

### BREAKING CHANGES

**angular:** deve ser utilizado o Angular v16

Atualize seu projeto para utilizar a versão 16 do Angular, acesse a documentação [Guia de Atualização do Angular](https://update.angular.io/) para fazer a migração completa.

Veja nossa [**documentação para fazer a migração**](https://po-ui.io/guides/migration-poui) para a versão 16

### Bug Fixes

* **lookup:** resolve disclaimer do lookup para o filtro booleano ([17e83c3](https://github.com/po-ui/po-angular/commit/17e83c3262dda0e08eb1f4b36963598fab4056f4))
* **theme-builder:** ajusta estilização para o angular 16 ([c155b0d](https://github.com/po-ui/po-angular/commit/c155b0d3f8d95842d78db4cbb3f40e7d2ffbb177)), closes [#DTHFUI-7601](https://github.com/po-ui/po-angular/issues/DTHFUI-7601)

### Build System

* atualização para o angular 16 ([2ec81b1](https://github.com/po-ui/po-angular/pull/1802/commits/2ec81b145c113a6d9bc25312ca389b615c337a9c))

### Features

* **combo:** implementa uso do listbox ([07dafe9](https://github.com/po-ui/po-angular/commit/07dafe9ae1e726191ab0716368bce6655e5af7f1))
* **dynamicform:** adiciona tipo `decimal` ([8df2611](https://github.com/po-ui/po-angular/commit/8df2611dd18bcb258857c39a7c589cb95400220b))


# [15.15.0](https://github.com/po-ui/po-angular/compare/v15.14.0...v15.15.0) (2023-08-22)


### Features

* **search:** implementa busca na tabela ([060d9fb](https://github.com/po-ui/po-angular/commit/060d9fb59ddea9445af206ecf029199fcd3cd8f5))



# [15.14.0](https://github.com/po-ui/po-angular/compare/v15.13.1...v15.14.0) (2023-08-08)


### Features

* **select:** possibilita o uso de sub itens ([e4afe06](https://github.com/po-ui/po-angular/commit/e4afe066701f2333cf248f571c13298a9ebc9eee))
* **table:** cria propriedade p-spacing para a tabela ([b76b32c](https://github.com/po-ui/po-angular/commit/b76b32c3753b8464dca77923169e69a9642edae5))
* **table:** implementa fixador de colunas ([7c49350](https://github.com/po-ui/po-angular/commit/7c49350e0a5fd082a6a81fddb19a96b3493af8b2))



## [15.13.1](https://github.com/po-ui/po-angular/compare/v15.13.0...v15.13.1) (2023-07-31)

**build:** atualiza a versão do pacote de estilos `po-theme-totvs`.

# [15.13.0](https://github.com/po-ui/po-angular/compare/v15.12.1...v15.13.0) (2023-07-21)


### Features

* **datepicker:** implementa timezone na data extendida ([c8659d3](https://github.com/po-ui/po-angular/commit/c8659d3397a69045f1254e95e50aed8dec30a220))
* **menu:** implementa definições do AnimaliaDS ([431efdc](https://github.com/po-ui/po-angular/commit/431efdcea18dcdced6a58a51d2f89e5cb9731655))
* **multiselect:** implementa definições do AnimaliaDS ([b9f1c7c](https://github.com/po-ui/po-angular/commit/b9f1c7c9dac829d115081ea8988f809cb4ed1361))
* **table:** implementa funcionalidade de ações em lote ([383e37b](https://github.com/po-ui/po-angular/commit/383e37bb916f650de2313f17f1d8ae3762d37fb9))
* **table:** implementa recurso `drag and drop` nas colunas da tabela ([c4e4602](https://github.com/po-ui/po-angular/commit/c4e46024bf82aaeb8e3836ab0ac33532e922ec6b))



## [15.12.1](https://github.com/po-ui/po-angular/compare/v15.12.0...v15.12.1) (2023-07-17)


### Bug Fixes

* **page-slide:** cria evento p-close ([fadca67](https://github.com/po-ui/po-angular/commit/fadca6768b12297f5fc45595269533e4440659b4))
* **table:** ajusta funcionamento da propriedade p-change-visible-columns ([21f3e30](https://github.com/po-ui/po-angular/commit/21f3e30067266b7657ebc295f03b1ab103ecc57e))



# [15.12.0](https://github.com/po-ui/po-angular/compare/v15.11.0...v15.12.0) (2023-07-07)


### Features

* **menu:** adiciona propriedade `action` a interface `PoMenuItemFiltered` ([b5d09fd](https://github.com/po-ui/po-angular/commit/b5d09fd8609300816cd8fcf4e35320e8353d74a3))



# [15.11.0](https://github.com/po-ui/po-angular/compare/v15.10.0...v15.11.0) (2023-07-03)


### Bug Fixes

* **page-login:** centraliza propriedades p-environment e p-product-name ([93f9f6d](https://github.com/po-ui/po-angular/commit/93f9f6d978f9f2cd5901acf432c07c94f52dfdad)), closes [#1743](https://github.com/po-ui/po-angular/issues/1743)


### Features

* **number:** adiciona evento para tecla enter ([a91bd3f](https://github.com/po-ui/po-angular/commit/a91bd3f727a0fbacfaffcad6f5919ff66efc4c58))
* **theme-builder:** implementa criação do novo construtor de temas ([a4b051c](https://github.com/po-ui/po-angular/commit/a4b051c34d24b1a0de90fe4b5b1a9fd02ed12670))



# [15.10.0](https://github.com/po-ui/po-angular/compare/v15.9.2...v15.10.0) (2023-06-27)


### Features

* **table:** implementa definições do AnimaliaDS ([328aaa0](https://github.com/po-ui/po-angular/commit/328aaa099e7d7fb84f77c2b03ad3563154da7cdd))



# [15.9.2](https://github.com/po-ui/po-angular/compare/v15.9.1...v15.9.2) (2023-06-19)


### Bug Fixes

* **datepicker:** corrige exibição de horário em formatação extendida ([7dc3e46](https://github.com/po-ui/po-angular/commit/7dc3e46e8a74c1c28f498cfe26a3b8cf24dac679)), closes [#1725](https://github.com/po-ui/po-angular/issues/1725)
* **dynamic-search:** corrige formatação de valores do filtro avançado ([4a6e2dc](https://github.com/po-ui/po-angular/commit/4a6e2dc8565c7dfa0b8273dda23eb55de1642ee0)), closes [#890](https://github.com/po-ui/po-angular/issues/890)
* **lookup:** corrige formatação e exibição de valores do filtro avançado ([8e9aa43](https://github.com/po-ui/po-angular/commit/8e9aa43d5350ada1afdcc5b1f4fbd43d01f9872e)), closes [#890](https://github.com/po-ui/po-angular/issues/890)
* **multiselect:** corrige retorno de opções sem label e value definidos ([a305a6f](https://github.com/po-ui/po-angular/commit/a305a6f2cd32df0d06e334aec44d274e785456cf)), closes [#890](https://github.com/po-ui/po-angular/issues/890)
* **radio-group:** corrige método focus ([39e7ae4](https://github.com/po-ui/po-angular/commit/39e7ae4c7a8fe42612c49f95ef83f0c012ac47d2)), closes [#1717](https://github.com/po-ui/po-angular/issues/1717)


### Features

* **combo:** cria nova propriedade `p-remove-initial-filter` ([b2d8ea1](https://github.com/po-ui/po-angular/commit/b2d8ea1955b2270512855ce5af911a90dc164896))



## [15.9.1](https://github.com/po-ui/po-angular/compare/v15.9.0...v15.9.1) (2023-06-05)


### Bug Fixes

* **decimal:** corrige o uso de hífens, pontos e espaços ([e203ca4](https://github.com/po-ui/po-angular/commit/e203ca4fd0389567b6a8076d6d855b9612907e18))



# [15.9.0](https://github.com/po-ui/po-angular/compare/v15.8.2...v15.9.0) (2023-05-26)


### Features

* **tag:** implementa novas propriedades ([9b6db42](https://github.com/po-ui/po-angular/commit/9b6db42a59262a28d8542ddec8900fd3b6291a3b))



## [15.8.2](https://github.com/po-ui/po-angular/compare/v15.8.1...v15.8.2) (2023-05-24)


### Bug Fixes

* **table:** alinha colunas do tipo number e currency à direita ([d4bc670](https://github.com/po-ui/po-angular/commit/d4bc6706608813205abd562ab885af701fb3bef7)), closes [#1352](https://github.com/po-ui/po-angular/issues/1352)
* **table:** corrige exibição de colunas do tipo label ([e66f74a](https://github.com/po-ui/po-angular/commit/e66f74ac6298c6015bb49bdfe8f0b452017ce430))



## [15.8.1](https://github.com/po-ui/po-angular/compare/v15.8.0...v15.8.1) (2023-05-22)


### Bug Fixes

* **i18n:** corrige importação de dependência no módulo do componente ([82707e1](https://github.com/po-ui/po-angular/commit/82707e108c4846823866651728e99d762a2bd4bc))
* **lookup:** corrige efeito de loading no po-lookup-modal ([23e6d02](https://github.com/po-ui/po-angular/commit/23e6d023d1480e3c943650c0cbba0f80bc314fef)), closes [#1679](https://github.com/po-ui/po-angular/issues/1679)


# [15.8.0](https://github.com/po-ui/po-angular/compare/v15.7.1...v15.8.0) (2023-05-12)


### Features

* **list-view:** utiliza o `po-button` para exibir os detalhes da lista([625f35a](https://github.com/po-ui/po-angular/commit/625f35a58594a83929b5424eab1e10422f4e4595))
* **lookup:** exposição de propriedade interna de Subscription do lookup([5ef4c5c](https://github.com/po-ui/po-angular/commit/5ef4c5cb702a97ebc7292631cc2916b91f04826a))
* **upload:** exporta PoUploadFile e UploadStatusEnum ([a9c0637](https://github.com/po-ui/po-angular/commit/a9c0637f9bdbb4fd701b032d87490ef0f2076964))



## [15.7.1](https://github.com/po-ui/po-angular/compare/v15.7.0...v15.7.1) (2023-05-08)


### Bug Fixes

* **toaster:** ajusta empilhamento das notificações ([4a5ae72](https://github.com/po-ui/po-angular/commit/4a5ae72b6b873bd746313c6b0bb1d7ad2e6d1c2c))



# [15.7.0](https://github.com/po-ui/po-angular/compare/v15.6.1...v15.7.0) (2023-04-20)


### Features

* **multiselect:** permite utilizar template customizado([3ba4a7a](https://github.com/po-ui/po-angular/commit/3ba4a7ab2b49859f35d50ffa1c78743302086662))
* **table:** reutiliza componente `link`([2f7a0c5](https://github.com/po-ui/po-angular/commit/2f7a0c5d31f6916c33888d225cfdbda9e72eddbd))
* **upload:** adiciona propriedade `p-required-url` para habilitar o componente sem passar `p-url`([ba30e19](https://github.com/po-ui/po-angular/commit/ba30e190974f314db7cec552c6e85546dd9b4336))



## [15.6.1](https://github.com/po-ui/po-angular/compare/v15.6.0...v15.6.1) (2023-04-17)


### Bug Fixes

* **number:** desativa ação de incremento e decremento ([4366581](https://github.com/po-ui/po-angular/commit/4366581de3fb1465f235db5f8c9dd37fb47fbe6f)), closes [#1650](https://github.com/po-ui/po-angular/issues/1650)



# [15.6.0](https://github.com/po-ui/po-angular/compare/v15.5.1...v15.6.0) (2023-04-06)


### Bug Fixes

* **popup:** corrige emissão de evento quando os valores não são definidos ([2236e26](https://github.com/po-ui/po-angular/commit/2236e267098feb4b931893b09b81b3f11257f03f)), closes [#1677](https://github.com/po-ui/po-angular/issues/1677)


### Features

* **checkbox:** implementa definições do AnimaliaDS ([9e944db](https://github.com/po-ui/po-angular/commit/9e944dbba5d05bb0b51d3876c86f5ed24765afe5))
* **combo:** adiciona opção que desativa o armazenamento do último valor ([c065bff](https://github.com/po-ui/po-angular/commit/c065bff70d5e76a7c35878f40e077ddb22d549a2)), closes [#1656](https://github.com/po-ui/po-angular/issues/1656)
* **list-view:** melhora contraste do componente ([abd74e4](https://github.com/po-ui/po-angular/commit/abd74e44c8ebece01606304c04330aac36109ef6)), closes [#1594](https://github.com/po-ui/po-angular/issues/1594)
* **page-dynamic-edit:** adiciona p-load-data ([3557103](https://github.com/po-ui/po-angular/commit/3557103c34718e02efd0337f1ae839fff9b84d64)), closes [#1633](https://github.com/po-ui/po-angular/issues/1633)



## [15.5.1](https://github.com/po-ui/po-angular/compare/v15.5.0...v15.5.1) (2023-04-03)


### Bug Fixes

* **popup:** corrige emissão de evento ([2b758d0](https://github.com/po-ui/po-angular/commit/2b758d0b44084f0d134110291dccc023fce5fdd8))



# [15.5.0](https://github.com/po-ui/po-angular/compare/v15.4.0...v15.5.0) (2023-03-27)


### Bug Fixes

* **table:** mantém ordenação em tabela sem altura ([a2ac572](https://github.com/po-ui/po-angular/commit/a2ac57230fe8b1298c07ffaf96be7b432e45f77d))


### Features

* **dropdown:** implementa definições do AnimaliaDS ([dafe217](https://github.com/po-ui/po-angular/commit/dafe217f882a0f281757fedeb2dfdde290f6df82))
* **list-view:** adiciona evento no botão de mostrar detalhes ([30df1ea](https://github.com/po-ui/po-angular/commit/30df1ea78bc4f7d665f2926985428e007132bc1c))
* **table:** reutiliza o componente `po-radio` ([81eef51](https://github.com/po-ui/po-angular/commit/81eef511b325235e9308f68e6aa2b127244d3bb6))
* **theme-builder:** inclui componentes ([bd76205](https://github.com/po-ui/po-angular/commit/bd7620511abf375b6fdd06b468ca08d87620dea9))



# [15.4.0](https://github.com/po-ui/po-angular/compare/v15.3.0...v15.4.0) (2023-03-20)


### Bug Fixes

* **dynamic-table:** arruma acúmulo de registro ([8b680ca](https://github.com/po-ui/po-angular/commit/8b680ca0386dd53b74e38a2682f7fe826e39c8fe))
* **lookup:** arruma acúmulo de registro ([31eed3c](https://github.com/po-ui/po-angular/commit/31eed3c279c1969ce3d743dbca233617ade2e183))
* **table:** arruma acúmulo de registro ([9cefeb1](https://github.com/po-ui/po-angular/commit/9cefeb1d2f68f05ff8863bd02e23f02e7be3a249))


### Features

* **table:** repassa propriedades do `po-tag` ([9efbbd1](https://github.com/po-ui/po-angular/commit/9efbbd197e186c02b663aaeaf041b1b22e216d28))



# [15.3.0](https://github.com/po-ui/po-angular/compare/v15.2.0...v15.3.0) (2023-03-13)


### Bug Fixes

* **calendar:** corrige seleção de data e sequência de meses ([41e6ab3](https://github.com/po-ui/po-angular/commit/41e6ab35ab9ae51af31162e667b57f2f4607685e))
* **dynamic-table:** corrige paginação dos itens ([5f723f1](https://github.com/po-ui/po-angular/commit/5f723f16aa8fdc417516b4265495e7e86c0b4746))
* **number:** ajusta o comportamento das teclas `Home` e `End` ([3c87484](https://github.com/po-ui/po-angular/commit/3c87484011c3a7f4206de0e5c4c8dfe7a5d31887)), closes [#1233](https://github.com/po-ui/po-angular/issues/1233)


### Features

* **dynamic-view:** permitir passar `options` e atribuir `label` ([ddba431](https://github.com/po-ui/po-angular/commit/ddba4314a25ead7640ac83de284835a959fa90d7))
* **modal:** implementa definições do AnimaliaDS ([465df73](https://github.com/po-ui/po-angular/commit/465df734c0bf0843726e497045d6c7db2039a7f1))



# [15.2.0](https://github.com/po-ui/po-angular/compare/v15.1.1...v15.2.0) (2023-02-27)


### Bug Fixes

* **tabs:** adiciona tradução para a palavra "Mais" ([270b8a7](https://github.com/po-ui/po-angular/commit/270b8a7d201c453ee6feb18cf29040a22e4d8918)), closes [#1577](https://github.com/po-ui/po-angular/issues/1577)


### Features

* **input:** adiciona a propriedade `p-upper-case` ([8e5f683](https://github.com/po-ui/po-angular/commit/8e5f6834884d7370e962267c417761f078bf4300)), closes [#1520](https://github.com/po-ui/po-angular/issues/1520)
* **popup:** implementa novo componente interno `po-listbox` ([0cd58b8](https://github.com/po-ui/po-angular/commit/0cd58b884f1240430183728dad16a75a4bfd733b))
* **schematics:** implementa ng update do po-sync ([d59ab50](https://github.com/po-ui/po-angular/commit/d59ab50f033a74671075cbad0c788893bcc91044))
* **sync:** altera dependência do cordova para o capacitor ([fdd5a2c](https://github.com/po-ui/po-angular/commit/fdd5a2c7c4811f4cee90de5d9bb036e90f3d60c2))
* **logo:** novo componente interno `po-logo`, implementado nos seguintes componentes:  ([3e0ccd6](https://github.com/po-ui/po-angular/commit/3e0ccd631b7fd7bf68531d9f07fb990778e10a52))

- po-menu 
- po-menu-panel
- po-navbar
- po-page-background



## [15.1.1](https://github.com/po-ui/po-angular/compare/v15.1.0...v15.1.1) (2023-02-13)


### Bug Fixes

* **page-dynamic-table:** corrige ordenação após paginação ([39d3fd3](https://github.com/po-ui/po-angular/commit/39d3fd3975556a7c200d243723ca021e973b67a1))
* **select:** ajusta a exibição da opção quando o `value` igual a zero ([a86c685](https://github.com/po-ui/po-angular/commit/a86c68598e429601a65ad3f61c9c11d1cb34af6d)), closes [#1473](https://github.com/po-ui/po-angular/issues/1473)
* **combo:** corrige texto sobrepondo o `clean` ([f2ff575](https://github.com/po-ui/po-style/commit/f2ff575748dce30a50fafba2c7656bf88582dc1e))



# [15.1.0](https://github.com/po-ui/po-angular/compare/v15.0.1...v15.1.0) (2023-02-06)


### Bug Fixes

* **tooltip:** corrige remoção de tooltip em coluna do tipo link ([e350185](https://github.com/po-ui/po-angular/commit/e3501856338023679ef19fe3e8559a9870c037a9))


### Features

* **datepicker-range:** suporte locale russo ([c2cd165](https://github.com/po-ui/po-angular/commit/c2cd1656415f94a857498c07c093fba43b14a77f))
* **image:** implementa diretiva NgOptimizedImage ([b5a94a6](https://github.com/po-ui/po-angular/commit/b5a94a6594021f0dc095f3323611fde92b8b18f5))
* **table:** utiliza po-tag para exibir o label ([63771fc](https://github.com/po-ui/po-angular/commit/63771fcdd3c6b196ba452d642eda8b6a5f2f414d)), closes [#1421](https://github.com/po-ui/po-angular/issues/1421)
* **theme-builder:** cria pagina de theme builder ([cab054b](https://github.com/po-ui/po-angular/commit/cab054bbb098060f8d68470dd8cd3cd9d3d00167))



## [15.0.1](https://github.com/po-ui/po-angular/compare/v15.0.0...v15.0.1) (2023-01-30)


### Bug Fixes

* **combo:** corrige carregamento da lista após limpar campo ([829c488](https://github.com/po-ui/po-angular/commit/829c488486739c979b1a0b93236bc58790aafd04))
* **widget:** corrige borda sendo apagada com `p-no-shadow` ([7ab3e6d](https://github.com/po-ui/po-angular/commit/7ab3e6d66b8506293160f06ec0b77d710fc10e09))



# [15.0.0](https://github.com/po-ui/po-angular/compare/v14.12.2...v15.0.0) (2023-01-20)


### BREAKING CHANGES

* **angular:** deve ser utilizado o Angular v15

Atualize seu projeto para utilizar a versão 15 do Angular, acesse a documentação [Guia de Atualização do Angular](https://update.angular.io/) para fazer a migração completa.

Veja nossa [**documentação para fazer a migração**](https://po-ui.io/guides/migration-poui) para a versão 15

* Remove `HttpClientModule`.

Remove as importações do `HttpClientModule` do projeto.

Necessário agora, importar o `HttpClientModule` no módulo raíz
da aplicação para o correto funcionamento da biblioteca.

* **button:** removida propriedade p-type

Foi removida a propriedade p-type do po-button pois a mesma foi depreciada na versão 15.x.x. Utilizar p-kind no lugar.


### Bug Fixes

* **fields:** adiciona configuração no field module ([9a48e5c](https://github.com/po-ui/po-angular/commit/9a48e5c8e952519e10ce1c557eee49802854f4d5))
* **i18n:** corrige erro no console ([7cb685f](https://github.com/po-ui/po-angular/commit/7cb685fe3f11bb1610c5ed1bf58b94d403bf0af2))
* **modal:** corrige string em russo [#1568](https://github.com/po-ui/po-angular/issues/1568) ([2efc30f](https://github.com/po-ui/po-angular/commit/2efc30f3a1803e0bd8a9bf214442513ea38a2aa3))
* **tag:** altera cor do texto ([3754acd](https://github.com/po-ui/po-angular/commit/3754acdec9f080e035178a1452ab6691599d805c))

### Build System

* atualização para o angular 15 ([6339a2b](https://github.com/po-ui/po-angular/commit/6339a2be6de33d6a3367562d663f893d59efa683))
* remove HttpClientModule ([e76556c](https://github.com/po-ui/po-angular/commit/e76556cbbe28d8c84a4c35eed91db63d21077892))

### Code Refactoring

* **button:** remove a propriedade p-type ([a227cb6](https://github.com/po-ui/po-angular/commit/a227cb6150f6a3bb9259a076cd3370ebc3ca9edc))


### Features

* **modal:** adiciona evento `p-close` ([04784de](https://github.com/po-ui/po-angular/commit/04784dee10bef56635d2beee5c26564a9175c135)), closes [#1217](https://github.com/po-ui/po-angular/issues/1217)

* **schematics:** implementa ng update ([c4eb46b](https://github.com/po-ui/po-angular/commit/c4eb46b82eb2f08f42aff40b6b732437954353c3))

* **schematics:** adiciona módulo HttpClientModule ([e61551d](https://github.com/po-ui/po-angular/commit/e61551dc1c8aaa52825443650bf1ad73e5c3f81f))

* **disclaimer:** adiciona `literals` para o botão de remover ([523a110](https://github.com/po-ui/po-angular/commit/523a110fcdcfc47e87d0b38cda69514efc309c81))


## [14.12.2](https://github.com/po-ui/po-angular/compare/v14.12.1...v14.12.2) (2022-12-12)


### Bug Fixes

* **tooltip:** corrige remoção da tooltip ([b2b2cc2](https://github.com/po-ui/po-angular/commit/b2b2cc2396f1e6e03dcbabc9ed76c5870247549d))



## [14.12.1](https://github.com/po-ui/po-angular/compare/v14.12.0...v14.12.1) (2022-12-05)

### Bug Fixes

* **fields:** ajusta posicionamento do rich-text ([5127fcd](https://github.com/po-ui/po-style/commit/5127fcd8286930e03d3e1d19109a5d759794aab1))


# [14.12.0](https://github.com/po-ui/po-angular/compare/v14.11.0...v14.12.0) (2022-12-05)


### Bug Fixes

* **dynamic-table:** corrige a paginação do componente com chave composta ([79df19c](https://github.com/po-ui/po-angular/commit/79df19cdc7db5f3939d461fd4260dbdd673f0573))


### Features

* **checkbox:** reutiliza componente `po-label` ([57d1cd0](https://github.com/po-ui/po-angular/commit/57d1cd0efbd499a955f0c37169e0a76cf2863c8c))
* **disclaimer:** implementa definições do AnimaliaDS ([0804593](https://github.com/po-ui/po-angular/commit/08045932c81eefb325de287f951a96dc5f084b57))
* **dynamic-form:** estende propriedade `p-format-model` do `po-switch` ([45b1316](https://github.com/po-ui/po-angular/commit/45b13168c97bf0c4702e7450956ef3fa8db47257)), closes [#1423](https://github.com/po-ui/po-angular/issues/1423)
* **dynamic-form:** permite a utilização da propriedade `showRequired` ([08f0bf5](https://github.com/po-ui/po-angular/commit/08f0bf51e49696509b958e2adbb37ee1c6b187b5))
* **fields:** implementa definições do AnimaliaDS ([64e3090](https://github.com/po-ui/po-angular/commit/64e30900c6221b95270c4e7649e7557c24629b79))
* **page-job-scheduler:** adiciona a propriedade `p-before-send` ([90813c8](https://github.com/po-ui/po-angular/commit/90813c8b79c4c71e7a15654db0cdd0baa9262df7)), closes [#1468](https://github.com/po-ui/po-angular/issues/1468)
* **radio:** reutiliza componente `po-label` ([f6f4f1d](https://github.com/po-ui/po-angular/commit/f6f4f1d9a29f6ac63f135a7134997852393bf846))
* **switch:** adiciona propriedade `p-format-model` ([906ccff](https://github.com/po-ui/po-angular/commit/906ccff6e0ffd1c17806b797ae5153cc19751040)), closes [#1423](https://github.com/po-ui/po-angular/issues/1423)
* **switch:** reutiliza componente `po-label` ([a2644d4](https://github.com/po-ui/po-angular/commit/a2644d4293ddb0502b2b28bb93110f0f33877c55))
* **tooltip:** implementa definições do AnimaliaDS ([882024f](https://github.com/po-ui/po-angular/commit/882024f05ee368f5334ecc5fc796d0c61fd23618))



# [14.11.0](https://github.com/po-ui/po-angular/compare/v14.10.0...v14.11.0) (2022-11-28)


### Bug Fixes

* **datepicker:** ajuste estrutural ([9cb0555](https://github.com/po-ui/po-angular/commit/9cb0555e1604141058be2cdb81ab3e50fa97d600)), closes [#1551](https://github.com/po-ui/po-angular/issues/1551)
* **http-request:** remove headers customizados ([dd620d7](https://github.com/po-ui/po-angular/commit/dd620d794c71ee78e2d7b8a895f81738714dd025))
* **language:** ajusta configuração de linguagem ([70b63c0](https://github.com/po-ui/po-angular/commit/70b63c04437a365a7c97a76331798dd3ded0e73a))
* **widget:** corrige comportamento indevido no componente ([d6db6e5](https://github.com/po-ui/po-angular/commit/d6db6e5b725f7227993246c587f15b33c318eb48))


### Features

* **datepicker:** suporte locale russo ([79b1a8b](https://github.com/po-ui/po-angular/commit/79b1a8b3fc547ab0462e83ecb4a428a5f0f2170b))



# [14.10.0](https://github.com/po-ui/po-angular/compare/v14.9.1...v14.10.0) (2022-11-21)


### Bug Fixes

* **list-view:** ajusta atributo `visible` da propriedade `p-actions` ([8df5e10](https://github.com/po-ui/po-angular/commit/8df5e103c0ecf46b252dd7f91efa0d10db3c13bd)), closes [#1265](https://github.com/po-ui/po-angular/issues/1265)
* **po-loading:** added translations ([8b93c79](https://github.com/po-ui/po-angular/commit/8b93c794a6f28fb98afcf64c780985a595caaa4f))


### Features

* **datepicker:** implementa definições AnimaliaDS ([f492f42](https://github.com/po-ui/po-angular/commit/f492f4202900e0abdf95d8f80e0bfa4f0cffb1b7))
* **dynamic-table:** inclui nova propriedade `p-quick-search-value` para atribuir valor inicial ao busca rápida ([c25f4a9](https://github.com/po-ui/po-angular/commit/c25f4a909ede65f201db458126ab76fbb9d7a241))
* **dynamic-search:** inclui nova propriedade `p-quick-search-value` para atribuir valor inicial ao busca rápida ([c25f4a9](https://github.com/po-ui/po-angular/commit/c25f4a909ede65f201db458126ab76fbb9d7a241))
* **page-list:** inclui nova propriedade `p-quick-search-value` para atribuir valor inicial ao busca rápida ([c25f4a9](https://github.com/po-ui/po-angular/commit/c25f4a909ede65f201db458126ab76fbb9d7a241))
* **dynamic-view:** adiciona componente po-image ([7718b70](https://github.com/po-ui/po-angular/commit/7718b7054cacec4a091a059dd3399b79e4114b9d))
* **link:** adiciona action no componente ([70e4727](https://github.com/po-ui/po-angular/commit/70e4727766a705871cd2fc64679ecb23075ae7dc))
* **page-job-scheduler:** Permite definir um componente para ser renderizado na etapa de parametrização através de template. ([082ce35](https://github.com/po-ui/po-angular/commit/082ce352c98de5169bf8b662b04d659ec2708358)), closes [#1491](https://github.com/po-ui/po-angular/issues/1491)



## [14.9.1](https://github.com/po-ui/po-angular/compare/v14.9.0...v14.9.1) (2022-11-14)


### Bug Fixes

* **dynamic-form:** corrige erro no console ao utilizar lookup ([fdf0f8f](https://github.com/po-ui/po-angular/commit/fdf0f8f101e7362fa705b9b3b2ed226e98dfed35))
* **dynamic-table:** corrige valor `undefined` na requisição ([cb86b99](https://github.com/po-ui/po-angular/commit/cb86b99fe262031b23e4956978b5c8346b497f1d))
* **table:** ajusta exibição de itens sem refresh ([afb9b5c](https://github.com/po-ui/po-angular/commit/afb9b5c32e0b42400a79c1877de24984dd693f53))



# [14.9.0](https://github.com/po-ui/po-angular/compare/v14.8.1...v14.9.0) (2022-11-07)


### Features

* **container:** implementa definições do AnimaliaDS ([2eebfae](https://github.com/po-ui/po-angular/commit/2eebfae3f12192674f11763b108fd844d2277f78))
* **divider:** aplica estilo definido pelo DS ([aa4fdf6](https://github.com/po-ui/po-angular/commit/aa4fdf6e1c37533a7d7c9aa913b79793e290d532))
* **dynamic-form:** adiciona `po-upload` ([295695c](https://github.com/po-ui/po-angular/commit/295695c47b6d08e4efebbf158498dfa89973a26e))
* **image:** novo componente po-image ([02d92de](https://github.com/po-ui/po-angular/commit/02d92defe7774159cfb0c92c2dd9fbb9eca7738a))
* **tag:** aplica estilo definido pelo DS ([f18e71e](https://github.com/po-ui/po-angular/commit/f18e71e3467f531e94944915be41a9492ace2018))
* **tag:** deprecia a propriedade p-inverse e p-click ([ba1c71f](https://github.com/po-ui/po-angular/commit/ba1c71fdb3f30612459f0360c762164b97cd49df))

## [14.8.1](https://github.com/po-ui/po-angular/compare/v14.8.0...v14.8.1) (2022-10-31)


### Bug Fixes

* **select:** corrige renderização de conteúdo ([ee920b8](https://github.com/po-ui/po-angular/commit/ee920b8e326ed93c03844899e81104fee1d7ab0d))
* **upload:** ajusta funcionamento do método clear ([560e94c](https://github.com/po-ui/po-angular/commit/560e94ceccedbebbf69772ac23301e158ae2e7d8))



# [14.8.0](https://github.com/po-ui/po-angular/compare/v14.7.1...v14.8.0) (2022-10-24)


### Bug Fixes

* **lookup:** corrige gerenciador de colunas lookup ([c65b2fe](https://github.com/po-ui/po-angular/commit/c65b2feb66e1b51692c6f8cd578427972081b948))


### Features

* **label:** novo componente po-label ([28a2452](https://github.com/po-ui/po-angular/commit/28a2452308431f92e63d9c47bb1b042536a3f424))
* **page-dynamic-edit:** adiciona parâmetro `p-literals` ([43665ec](https://github.com/po-ui/po-angular/commit/43665ec26bf6e848b87c3fca9cd95af359aeca6d)), closes [#1321](https://github.com/po-ui/po-angular/issues/1321)
* **radio-group:** remove propriedade outline ([ea68d53](https://github.com/po-ui/po-angular/commit/ea68d538d1c4c54dfafb5daaa53ba0ed07fe0152))
* **widget:** implementa definições do AnimaliaDS ([6c4ac96](https://github.com/po-ui/po-angular/commit/6c4ac9646470f4d20ac09113823d7b16813ed48f))



## [14.7.1](https://github.com/po-ui/po-angular/compare/v14.7.0...v14.7.1) (2022-10-17)


### Bug Fixes

* **table:** corrige posicionamento da tooltip ([77988c9](https://github.com/po-ui/po-angular/commit/77988c98614164316eaebb850ba39ddbd9cac15d))



# [14.7.0](https://github.com/po-ui/po-angular/compare/v14.6.0...v14.7.0) (2022-10-10)


### Bug Fixes

* **language:** adiciona limpeza das variáveis do `localStorage` ([96c2a9a](https://github.com/po-ui/po-angular/commit/96c2a9a1d50886c39feeb56866ed2208a4e9177d)), closes [#1331](https://github.com/po-ui/po-angular/issues/1331)
* **rich-text:** ajustes na toolbar ([a7897f6](https://github.com/po-ui/po-angular/commit/a7897f6301cacc933da6e94e0dcd9643c297d32f))
* **select:** ajusta o `OnTouched` do campo ([d1cbe50](https://github.com/po-ui/po-angular/commit/d1cbe50f291fae6a8449eb73468e5c2ad70e1eb2)), closes [#1378](https://github.com/po-ui/po-angular/issues/1378)


### Features

* **checkbox:** adiciona propriedade `p-size` ([827620d](https://github.com/po-ui/po-angular/commit/827620debbf59dea7df643d462e8d0da7c6fac33))
* **dynamic-form:** repassa propriedades e uso de Array<any> no options ([67c38c0](https://github.com/po-ui/po-angular/commit/67c38c0a1ec7e91cdffbe7bfc0a7140635f066ef))
* **dynamic-table:** altera filtro de pesquisa ([2e6ab2d](https://github.com/po-ui/po-angular/commit/2e6ab2dbdd8fa2bff70f1209d8e030c36720b5cc)), closes [#1105](https://github.com/po-ui/po-angular/issues/1105)
* **link:** cria novo componente po-link ([0c43b1c](https://github.com/po-ui/po-angular/commit/0c43b1ce07d81fe3929cbcdf099e920f67d5611b))
* **page-job-scheduler:** adiciona a propriedade p-orientation ([58488cd](https://github.com/po-ui/po-angular/commit/58488cd8ded17e36f2a3a76b64e9f1c93b84c55f)), closes [#1418](https://github.com/po-ui/po-angular/issues/1418)



## [14.6.0](https://github.com/po-ui/po-angular/compare/v14.5.0...v14.6.0) (2022-10-03)


### Bug Fixes

* **table:** ajusta eventos sendo executados simultaneamente ([5b1f6f4](https://github.com/po-ui/po-angular/commit/5b1f6f44ee5f8bb37d83a334e3ff7cb249e5a531))


### Features

* **button-group:** aplica estilo definido pelo AnimaliaDS ([a6706a0](https://github.com/po-ui/po-style/commit/a6706a03b5af4d390bb87d628b36a48041a1d31d))


# [14.5.0](https://github.com/po-ui/po-angular/compare/v14.4.0...v14.5.0) (2022-09-26)


### Bug Fixes

* **multiselect:** corrige emissão de evento pela listagem ([f7e1a8c](https://github.com/po-ui/po-angular/commit/f7e1a8cb424935ea4e778fc0d0b4b7ebb8619e8e))
* **table:** corrige posicionamento do gerenciador ([29ec035](https://github.com/po-ui/po-angular/commit/29ec0350860462e2ba8ddb4df6ef28dc080d9f25))
* **tree-view:** corrige funcionamento inadequado ([deeda5a](https://github.com/po-ui/po-angular/commit/deeda5aaa3b80d958101f1bdda43359974e460ed))


### Features

* **fields:** inclui definições do AnimaliaDS ([b7d5afd](https://github.com/po-ui/po-angular/commit/b7d5afd5f23ffb126d9eabed52a6ef75f9f18fe7))
* **multiselect:** permite usar o `p-options` com `any` ([90b7f74](https://github.com/po-ui/po-angular/commit/90b7f74da5a0a670ecd86414d5412eedd0a324f1))
* **radiogroup:** aplica estilo e acessibilidade definidos pelo DS ([97af9fc](https://github.com/po-ui/po-angular/commit/97af9fc7a227c42cf9f7ea244fc298a724dc5ca0))
* **select:** aplica estilo e acessibilidade definidos pelo DS ([3261e00](https://github.com/po-ui/po-angular/commit/3261e007ec997bbeac67b37f36ce34606c55c96c))
* **table:** exibe coluna tipo `array` em linha tipo `detail` ([92aeb06](https://github.com/po-ui/po-angular/commit/92aeb065e9b4ebe885c0a4e2afda47eba05d31a6)), closes [#1328](https://github.com/po-ui/po-angular/issues/1328)
* **tag:** possibilita customização de cores ([018ba14](https://github.com/po-ui/po-angular/commit/018ba1429ea6e4efa27ba3039a035525c227e39f))
* **textarea:** aplica estilo e acessibilidade definidos pelo DS ([baf5a7a](https://github.com/po-ui/po-angular/commit/baf5a7a9f1a88787a2f10c2f0950960e24cb547a))



# [14.4.0](https://github.com/po-ui/po-angular/compare/v14.3.1...v14.4.0) (2022-09-05)


### Bug Fixes

* **button-group:** ajusta `selected` para ocorrer antes de `action` ([22f6cf7](https://github.com/po-ui/po-angular/commit/22f6cf730d3af2184b41f21c411ccef0ca82912d)), closes [#1234](https://github.com/po-ui/po-angular/issues/1234)
* **translation:** corrected translation russian ([9c5cee9](https://github.com/po-ui/po-angular/commit/9c5cee96e12fb8dc5e5f603cebd2c3274b443d26))


### Features

* **accordion-item:** adiciona outputs ao expandir ou colapsar ([9c2bcc2](https://github.com/po-ui/po-angular/commit/9c2bcc27d46574e5f4d7652c702c0263e19123fe)), closes [#DTHFUI-6432](https://github.com/po-ui/po-angular/issues/DTHFUI-6432)
* **switch:** aplica estilo definido pelo DS ([652fb96](https://github.com/po-ui/po-angular/commit/652fb969ffe36fffde97dd7bf0d604d6f3b7e902))



## [14.3.1](https://github.com/po-ui/po-angular/compare/v14.3.0...v14.3.1) (2022-08-29)


### Bug Fixes

* **table:** corrige ícone de ordenação ([d3f938c](https://github.com/po-ui/po-angular/commit/d3f938c87bf9900729302e96d7fabb8f7407de12))



# [14.3.0](https://github.com/po-ui/po-angular/compare/v14.2.1...v14.3.0) (2022-08-22)


### Bug Fixes

* **breadcrumb:** ajusta execução de action ([0f71423](https://github.com/po-ui/po-angular/commit/0f714235e30a906aaf13c734d5d835d4a26ab413)), closes [#1325](https://github.com/po-ui/po-angular/issues/1325)


### Features

* **button:** adiciona a propriedade `p-size` ([d7633df](https://github.com/po-ui/po-angular/commit/d7633df2bca36b2cbc691aa1a79f4a65a9fab82a))
* **button:** deprecia a propriedade `p-small` ([e79b7e1](https://github.com/po-ui/po-angular/commit/e79b7e1acfb1c3eaaab7f264a23696eb0946a67c))
* **checkbox-group:** reutiliza `po-checkbox` interno ([c6da1b8](https://github.com/po-ui/po-angular/commit/c6da1b87c3b537f268ac43af7e7f7f251ceb27fc))
* **combo:** permite usar o `p-options` com `any` ([4055562](https://github.com/po-ui/po-angular/commit/40555623c38e3a21f97bbd3ed709c58137de4af8))
* **datepicker-range:** adiciona a propriedade `locale` ([e2acc38](https://github.com/po-ui/po-angular/commit/e2acc38cc6c8a55e945849c72da083b21d21cd0e)), closes [#1041](https://github.com/po-ui/po-angular/issues/1041)
* **datepicker:** emite `onTouchedModel` quando data é selecionada ([97f1bf3](https://github.com/po-ui/po-angular/commit/97f1bf32ee725f939cfd3d03547c614a90434b7a)), closes [#1207](https://github.com/po-ui/po-angular/issues/1207)
* **lookup:** repassa eventos do po-table ([851a033](https://github.com/po-ui/po-angular/commit/851a033652cf3afc9af47609c04f25ba4bc1cf63))
* **select:** adiciona ` p-field-value` e `p-field-label` ([2b3bd2e](https://github.com/po-ui/po-angular/commit/2b3bd2e5ed6f68c2aebe619e67ab818e462b34e8))
* **table:** adiciona ` p-selectable-entire-line` ([00e5983](https://github.com/po-ui/po-angular/commit/00e59833cf0b3fddc43da43d8b91d1a0cc49c89d))
* **table:** altera posicionamento do checkbox-group ([4b22d24](https://github.com/po-ui/po-angular/commit/4b22d24d0c396788d21602874c856dea1970373a))
* **widget:** adiciona UUID ([95f314b](https://github.com/po-ui/po-angular/commit/95f314b41d78eea152b01c4af4c9f6013a2a9f6c))



## [14.2.1](https://github.com/po-ui/po-angular/compare/v14.2.0...v14.2.1) (2022-08-15)


### Bug Fixes

* **combo:** ajusta erros intermitentes no PoCombo ([b51c0f5](https://github.com/po-ui/po-angular/commit/b51c0f55fd408c08af7fe6e07cde81886bd1df1e))
* **multiselect:** corrige requisição no componente ([169ae05](https://github.com/po-ui/po-angular/commit/169ae0547570eaeb8184b8fbf3404289af4a3435))
* **table:** corrige o gerenciador de colunas ([15e137f](https://github.com/po-ui/po-angular/commit/15e137f89f0d099dd4380baf3666f3ccd7fc90f7))



# [14.2.0](https://github.com/po-ui/po-angular/compare/v14.1.0...v14.2.0) (2022-08-01)


### Bug Fixes

* **datepicker:** corrige funcionamento com fuso ([b49fcb0](https://github.com/po-ui/po-angular/commit/b49fcb0f4e936425beb210e20101778f29b38138))


### Features

* **page-dynamic-table:** adiciona propriedade para fixar filtros ([de99100](https://github.com/po-ui/po-angular/commit/de991007cf0a4f39c6e524540bf8b11abf7ffe7e)), closes [#1287](https://github.com/po-ui/po-angular/issues/1287)

* **page-login:** adiciona loading automático com p-authentication-url ([2f3b3dc](https://github.com/po-ui/po-angular/commit/2f3b3dcea9838c8e7076a483f2bb2f97fdf43aea)), closes [#1350](https://github.com/po-ui/po-angular/issues/1350)



# [14.1.0](https://github.com/po-ui/po-angular/compare/v14.0.0...v14.1.0) (2022-07-25)


### Bug Fixes

* **dynamic-form:** exporta ForceOptionComponentEnum ([b1ac8fd](https://github.com/po-ui/po-angular/commit/b1ac8fd1c950476bd25b11efdfebdd82b2a952d5))
* **rich-text:** corrige o alinhamento dos botões ([ffda8d4](https://github.com/po-ui/po-style/commit/ffda8d452f58291caee2e9aab174f5d436489334))


### Features

* **rich-text:** adiciona `p-disabled-text-align` ([a8a91e8](https://github.com/po-ui/po-angular/commit/a8a91e8cbafcb96f5bb7bdfc198e6f9e314eb56a))



# [14.0.0](https://github.com/po-ui/po-angular/compare/v6.14.0...v14.0.0) (2022-07-18)


### BREAKING CHANGES

* **angular:** deve ser utilizado o Angular v14

Atualize seu projeto para utilizar a versão 14 do Angular, acesse a documentação [Guia de Atualização do Angular](https://update.angular.io/) para fazer a migração completa.

Veja nossa [**documentação para fazer a migração**](https://po-ui.io/guides/migration-poui) para a versão 14.

* **components:** removida a função @media screen nos componentes:
* Button
* Combo
* Checkbox-group
* DatePicker-range
* RadioGroup
* TextArea
* Info
* Decimal
* DropDown
* Email
* Input
* Login
* Lookup
* MultiSelect
* Number
* PassWord
* Select
* Switch
* Upload
* URL

Foi removida a função @media screen por questões de acessibilidade. ([Ver mais](https://animaliads.notion.site/Bot-o-fb3a921e8ba54bd38b39758c24613368))

* **selectoptiontemplate:** removido o componente `PoSelectOptionTemplateDirective`

Foi removido o componente devido o mesmo ser descontinuado, indicamos o uso do `PoCombo` em conjunto com o `PoComboOptionTemplate`.

* **field:** removida propriedade `p-auto-focus`

Foi removida a propriedade `p-auto-focus` do `po-field` por questões de acessibilidade.

* **button:** removida propriedade `p-auto-focus`

Foi removida a propriedade `p-auto-focus` do `po-button` por questões de acessibilidade.


### Bug Fixes

* **table:** corrige quebra de colunas ([9f146e0](https://github.com/po-ui/po-angular/commit/9f146e094529512413535c5ecb7eb2f4162d3daf))

* **modal:** corrige o uso do `PoButton` ([a4582c3](https://github.com/po-ui/po-angular/commit/a4582c3ca23be4b6bd49b3a6007a4ad578ee3731))


### Build System

* atualização para o angular 14 ([1c148c3](https://github.com/po-ui/po-angular/commit/1c148c32902a45b094ddc0dabba6bdcf1686cd25))


### Code Refactoring


* **button:** remove a propriedade `p-auto-focus` ([7f3ce94](https://github.com/po-ui/po-angular/commit/7f3ce94fb58fc9ecde62150007585c13bfae4fc9))
* **components:** remove redimensionamentos ([Ver mais](https://animaliads.notion.site/Bot-o-fb3a921e8ba54bd38b39758c24613368)) ([0ef347c](https://github.com/po-ui/po-angular/commit/0ef347cb5e6c71587cf642930914fbcc81cdd4a4))
* **field:** remove a propriedade `p-auto-focus` ([f2f298a](https://github.com/po-ui/po-angular/commit/f2f298aaad36fa6daffdbb226c0e3a1b28c2455f))
* **selectoptiontemplate:** remove o componente `PoSelectOptionTemplate` ([c0a2852](https://github.com/po-ui/po-angular/commit/c0a2852fb1cf6d1a597fc4cd2eeab87f16437efc))


### Features

* **button:** inclui global e brand tokens ([e83ce44](https://github.com/po-ui/po-angular/commit/e83ce444c230315a0e3706edc848da0b0c3dcff1))
* **dynamic-form:** cria a propriedade `p-validate-on-input` ([6fad1a1](https://github.com/po-ui/po-angular/commit/6fad1a1f8c09e13e04a6053d2439db59c3726c4a))
* **dynamic-form:** permite escolher componente a ser renderizado ([d7f5293](https://github.com/po-ui/po-angular/commit/d7f529394e6c3227f09c7cefab2d0cbdc580ead3))
* **page-dynamic-table:** permite definir a não remoção dos disclaimers ([cd019ef](https://github.com/po-ui/po-angular/commit/cd019ef614056e578700ab92344778bbec0d5304)), closes [#1306](https://github.com/po-ui/po-angular/issues/1306)
* **page-dynamic-search:** permite definir a não remoção dos disclaimers ([cd019ef](https://github.com/po-ui/po-angular/commit/cd019ef614056e578700ab92344778bbec0d5304)), closes [#1306](https://github.com/po-ui/po-angular/issues/1306)
* **dynamic-form:** repassa propriedades para componentes ([3cdfad3](https://github.com/po-ui/po-angular/commit/3cdfad3bf433a17865a82abdd69675099e090a4a))
 - columns, compatível com PoCheckBoxGroup e com PoRadioGroup
 - icon, permite utilizar outras bibliotecas de ícones
 - minLenght e maxLenght, compatível com PoDecimal
 - minValue e maxValue, compatível com PoDecimal e PoDatePickerRange
 - errorMessage, compatível com PoDecimal
 - readOnly, compatível com PoDatePicker, PoDatePickerRange, PoInput, PoNumber, PoDecimal, PoSelect, PoTextArea e PoPassword
  - multiple, compatível com PoLookup
  - clean, compatível com PoDatePicker, PoDatePickerRange, PoInput, PoNumber, PoDecimal, PoCombo, PoLookup e PoPassword
  - noAutoComplete, compatível com PoInput, PoNumber, PoDecimal, PoLookup e PoPassword
  - labelPosition, compatível com PoSwitch
  - hidePasswordPeek, compatível com PoPassword
  - isoFormat, compatível com PoDatePicker
  - literals, compatível com PoLookup, PoMultiselect, PoCombo, PoDatePickerRange
  - infiniteScroll, compatível com PoCombo e PoLookup
  - infiniteScrollDistance, compatível com PoCombo
  - autoHeight, compatível com PoMultiselect e PoLookup
  - step, compatível com PoNumber
  - filterMode, compatível com PoMultiselect
  - filterMinlenght, compatível com PoCombo
  - disabledInitFilter, compatível com PoCombo
  - disabledTabFilter, compatível com PoCombo
  - debounceTime, compatível com PoCombo e PoMultiselect
  - chageOnEnter, compatível com PoCombo
  - sort, compatível com PoCombo e PoMultiselect
  - placeholderSearch, compatível com PoMultiselect
  - hideSearch, compatível com PoMultiselect
  - hideSelectAll, compatível com PoMultiselect
  - advancedFilters, compatível com PoLookup
* **dynamic-table:** repassa métodos para utilizar na table ([ce769bc](https://github.com/po-ui/po-angular/commit/ce769bc41f6190cefb0cb1ecd580078ebf01d131))
* **schematics:** migração para v.14 ([2ac5e1f](https://github.com/po-ui/po-angular/commit/2ac5e1fc19273aa450a424517b3c2bd869be3dd3))
* **toaster:** implementa para pequenas resoluções ([d6e0571](https://github.com/po-ui/po-angular/commit/d6e05717d496c91270e086163b07952ce68c5aa7))


# [6.14.0](https://github.com/po-ui/po-angular/compare/v6.13.1...v6.14.0) (2022-06-27)


### Bug Fixes

* **table:** ajusta o calculo de altura da tabela ([40bc351](https://github.com/po-ui/po-angular/commit/40bc35127ab961896bc9e0117b91fc25647ce701))


### Features

* **combo:** adiciona output para o input search do combo ([6c1a191](https://github.com/po-ui/po-angular/commit/6c1a191ed67f0158105902702d392d09be783db6))



## [6.13.1](https://github.com/po-ui/po-angular/compare/v6.13.0...v6.13.1) (2022-06-14)


### Bug Fixes

* **radio:** corrige tipos de dados no componente interno `po-radio` ([800060d](https://github.com/po-ui/po-angular/commit/800060d5200cb65c17a9fb70672851e2abb80f03))


# [6.13.0](https://github.com/po-ui/po-angular/compare/v6.12.1...v6.13.0) (2022-06-13)


### Bug Fixes

* **datepicker:** corrige data independente do fuso com `PoDatepickerIsoFormat.Basic` ([9688e3d](https://github.com/po-ui/po-angular/commit/9688e3d0d24ec09c85ca4652ca5638f57e55ae17))
* **table:** alinha colunas do header com altura e somente uma ação definida ([2b4ef13](https://github.com/po-ui/po-angular/commit/2b4ef13afa1108da7660eb7a12d2c17e2db007c0))


### Features

* **button:** permite `kind primary` com `p-danger` habilitado ([9f1845b](https://github.com/po-ui/po-angular/commit/9f1845b75fb4bb08293bc7fef5e4234ddab2cb5e))
* **list-view:** adiciona `po-checkbox` no `po-list-view` ([9aab165](https://github.com/po-ui/po-angular/commit/9aab1650d47b681c0f1a96f018626efbc505f394))
* **radio:** cria novo componente interno `po-radio` ([c4ecdb5](https://github.com/po-ui/po-angular/commit/c4ecdb5c8dc5bba92f86a6ea03c5507861212e86))
* **table:** inclui acessibilidade no gerenciador de colunas ([5c9037b](https://github.com/po-ui/po-angular/commit/5c9037b8aa817446cb9dfff6c5ec0eb1f04fbf01))
* **table:** permite ordernar colunas ([b2604b9](https://github.com/po-ui/po-angular/commit/b2604b989b7a0b248438d33aff5619d57469c201))



## [6.12.1](https://github.com/po-ui/po-angular/compare/v6.12.0...v6.12.1) (2022-06-06)


### Bug Fixes

* **build:** corrige erro da dependência do CDK ([22bd51a](https://github.com/po-ui/po-angular/commit/22bd51adb908691cd7bc4ce116c8c0ffccefb835))
* **button-group:** corrige quebra de linha ([9c2d683](https://github.com/po-ui/po-style/commit/9c2d6839b446f56ed70a63d643c32aa76f4f2c3c))


# [6.12.0](https://github.com/po-ui/po-angular/compare/v6.11.0...v6.12.0) (2022-05-30)


### Bug Fixes

* **build:** corrige erro do npm v7+ ([5dc9bdd](https://github.com/po-ui/po-angular/commit/5dc9bdd3d8a3f75e00888b0c6f7dcefd98326b9c))


### Features

* **button:** adiciona propriedade `p-danger` ([b3e65aa](https://github.com/po-ui/po-angular/commit/b3e65aaaf5f8308c0c3c8290cd28fc4d0b902572))

* **button:** deprecia type `danger` ([54724bf](https://github.com/po-ui/po-angular/commit/54724bff1cf8256c3219fa35ece3802361dcb352))

* **button:** remove classe `po-text-ellipsis` ([4071e3e](https://github.com/po-ui/po-angular/commit/4071e3e585fbe32bcc38fdc9a8f252d4b5d124fb))

* **menu:** inclui propriedade `p-logo-alt` ([bf11729](https://github.com/po-ui/po-angular/commit/bf11729bd35936cb8209934c26657146e029612a))

* **table:** adiciona `po-checkbox` no componente `po-table` ([9d7bc94](https://github.com/po-ui/po-angular/commit/9d7bc947c4685c1d6993314c52a8c9abcb3cb46d))

* **table:** implementa virtual scroll ([842ae5c](https://github.com/po-ui/po-angular/commit/842ae5cec8585c5a152d5495985790f442fc69d5))

* **toaster:** aplica estilo e acesssibilidade definidos pelo AnimaliaDS ([a736712](https://github.com/po-ui/po-angular/commit/a73671223ee50152b26c2da5bd20cceecc10c152))



# [6.11.0](https://github.com/po-ui/po-angular/compare/v6.10.1...v6.11.0) (2022-05-16)


### Features

* **button:** adiciona type `secondary` e `tertiary` ([38f2d55](https://github.com/po-ui/po-angular/commit/38f2d55de6917a2b398fd4a69dfca9255ad39692))
* **button:** cria propriedade `p-kind` ([fa66726](https://github.com/po-ui/po-angular/commit/fa6672616435844f37a670547cc923f8fe328e04))
* **button:** deprecia button `default` e `link` ([521999b](https://github.com/po-ui/po-angular/commit/521999b066090a75b912125f1a5c7f2ef2b34363))
* **button:** deprecia propriedade `p-type` ([fe4814f](https://github.com/po-ui/po-angular/commit/fe4814f840e7c031fda58cdee8f42c55357a5155))
* **page-dynamic-edit:** adiciona atributo offset ([97c0d20](https://github.com/po-ui/po-angular/commit/97c0d20f97dd023102c4cdafa64e29bdf77806a6)), closes [#1141](https://github.com/po-ui/po-angular/issues/1141)



## [6.10.1](https://github.com/po-ui/po-angular/compare/v6.10.0...v6.10.1) (2022-05-09)


### Bug Fixes

* **combo:** ajusta limpeza de campo com p-clean ([0a9fa31](https://github.com/po-ui/po-angular/commit/0a9fa310b93c6d8f7084d7f2871d26bdede8f39b))



# [6.10.0](https://github.com/po-ui/po-angular/compare/v6.9.0...v6.10.0) (2022-05-02)


### Bug Fixes

* **combo:** permite labels com o mesmo valor ([d736ea0](https://github.com/po-ui/po-angular/commit/d736ea08d3db1ff26fbe4242b26bd1b97f8ce317))
* **decimal:** atualiza as validações do campo ([e8b9c5b](https://github.com/po-ui/po-angular/commit/e8b9c5be61265277023438baf0edd1bcbeea846c))


### Features

* **button:** aplica nova definição de estilo ([1ee4769](https://github.com/po-ui/po-angular/commit/1ee4769dedea74795864031e6ee47470e5311643))
* **page-dynamic-table:** adiciona p-infinite-scroll e p-height ([2373683](https://github.com/po-ui/po-angular/commit/2373683a3dbd5dea17463515e3779be75f0b9321)), closes [#1092](https://github.com/po-ui/po-angular/issues/1092)
* **rich-text:** aplica nova definição de estilo ([3ef530d](https://github.com/po-ui/po-angular/commit/3ef530dc3d4713b8d1d6e32435815a291ccc03b3))



# [6.9.0](https://github.com/po-ui/po-angular/compare/v6.8.0...v6.9.0) (2022-04-18)


### Features

* **combo:** adiciona paginação com `infinity-scroll` ([27ccb1e](https://github.com/po-ui/po-angular/commit/27ccb1ef8d419d159b0c5d04f119e5e305a40470))
* **table:** cria evento para restaurar padrão ([5964ba5](https://github.com/po-ui/po-angular/commit/5964ba5841b44f55c1c0919d69fd0183073a47bd))
* **table:** fixa scroll vertical ([ba79ab7](https://github.com/po-ui/po-angular/commit/ba79ab7fcfa996eacba29f9cc79ced4de3c8d209))
* **tooltip:** abre o tooltip no foco do componente ([2aea800](https://github.com/po-ui/po-angular/commit/2aea800ea97332155eda8e9aa6b420a1610045d5))


# [6.8.0](https://github.com/po-ui/po-angular/compare/v6.7.0...v6.8.0) (2022-04-04)


### Features

* **checkbox:** melhora acessibilidade e contraste do componente ([ae9b308](https://github.com/po-ui/po-angular/commit/ae9b3086164dc15bd85242df9035c753534b723b))



# [6.7.0](https://github.com/po-ui/po-angular/compare/v6.6.0...v6.7.0) (2022-03-28)


### Bug Fixes

* **chart:** exibe gráfico após adicionada 12ª série ([6b81497](https://github.com/po-ui/po-angular/commit/6b81497b85fc3fb588dd2a22659dddfe232cd7be))
* **combo:** possibilita a seleção do item pela palavra filtrada ([50aae42](https://github.com/po-ui/po-angular/commit/50aae429c37de4668ed4c13572f830154059dc59))


### Features

* **rich-text:** adiciona atributo aria-label ([c0aa187](https://github.com/po-ui/po-angular/commit/c0aa187820058fbd4a139cc34c77be66e0bbdd6a))



# [6.6.0](https://github.com/po-ui/po-angular/compare/v6.5.1...v6.6.0) (2022-03-21)


### Bug Fixes

* **combo:** corrige retorno `undefined` do `p-filter-service` ([cb11001](https://github.com/po-ui/po-angular/commit/cb110017de209001c871522afd9c73afc01acba3)), closes [#1183](https://github.com/po-ui/po-angular/issues/1183)


### Features

* **page-dynamic-table:** cria função para atualizar a tabela ([abc422c](https://github.com/po-ui/po-angular/commit/abc422c4d7d96fc50eb6c2f089a67837de445873))
* **radio-group:** ativa o estado `onTouched` no componente ([4a31f92](https://github.com/po-ui/po-angular/commit/4a31f920a6579fa714ef8cf5d70e0935df4545c6)), closes [#1202](https://github.com/po-ui/po-angular/issues/1202)



## [6.5.1](https://github.com/po-ui/po-angular/compare/v6.5.0...v6.5.1) (2022-03-14)


### Bug Fixes

* **calendar:** corrige focus quando pressionada a tecla `ENTER` ([fb5095c](https://github.com/po-ui/po-angular/commit/fb5095c31564a2a7f418e77e30ac89857c6bed68))
* **lookup:** ajusta pesquisa de filtro avançado ([e58693f](https://github.com/po-ui/po-angular/commit/e58693fbdb9409896fa7f1a14565b6ddf72a22df))



# [6.5.0](https://github.com/po-ui/po-angular/compare/v6.4.0...v6.5.0) (2022-03-07)


### Bug Fixes

* **lookup:** corrige retorno do evento p-selected ([84256df](https://github.com/po-ui/po-angular/commit/84256df39fc60c6efdddc201796677b6f6bf9367))


### Features

* **field:** deprecia propriedade `autofocus` no po-switch e po-select ([dcdf1ff](https://github.com/po-ui/po-angular/commit/dcdf1ff7627f7d61d2276172516672f4b3a45c6d))
* **menu:** melhora acessibilidade no menu ([0686352](https://github.com/po-ui/po-angular/commit/0686352585317e0313728b6f2a921d558760f72a))
* **select:** deprecia o PoSelectOptionTemplate ([fb23f7e](https://github.com/po-ui/po-angular/commit/fb23f7e041152a003b83062f19e9c625fa911ec3))
* **tooltip:** remove restrição de caracteres ([d4a54c4](https://github.com/po-ui/po-angular/commit/d4a54c4151980d43371803cef6968b52e4f23cde))


### Performance Improvements

* **lookup-modal:** implementa ChangeDetectionStrategy.OnPush ([0cbbb75](https://github.com/po-ui/po-angular/commit/0cbbb75e3163ddf652729d349bf41a73a3e369a5))



# [6.4.0](https://github.com/po-ui/po-angular/compare/v6.3.0...v6.4.0) (2022-02-14)


### Bug Fixes

* **schematics:** corrige erro no `ng add @po-ui/ng-components` ([4884cdc](https://github.com/po-ui/po-angular/commit/4884cdc50b8e09c8223d13b908e79d4d7164a451)), closes [#1159](https://github.com/po-ui/po-angular/issues/1159)


### Features

* **button:** deprecia propriedade `p-autofocus` ([f888c84](https://github.com/po-ui/po-angular/commit/f888c8427e8fe34896490378990d996608e5450b))
* **page-dynamic-table:** adiciona visible na `p-page-custom-actions` ([f4ab803](https://github.com/po-ui/po-angular/commit/f4ab803d9fa1fd4086ce1bfb7fc8f9d86153b7e6)), closes [#1158](https://github.com/po-ui/po-angular/issues/1158)
* **page-dynamic-table:** adiciona visible na `p-table-custom-actions` ([a315986](https://github.com/po-ui/po-angular/commit/a3159865356659b0368b859c1bea9e7fc5d13f23)), closes [#1156](https://github.com/po-ui/po-angular/issues/1156)
* **popup:** permite informar uma função para controle de visibilidade ([a315986](https://github.com/po-ui/po-angular/commit/a3159865356659b0368b859c1bea9e7fc5d13f23)), closes [#1156](https://github.com/po-ui/po-angular/issues/1156)


# [6.3.0](https://github.com/po-ui/po-angular/compare/v6.2.0...v6.3.0) (2022-02-07)


### Features

* **page-dynamic-table:** cria propriedade `concatKey` ([df12f5e](https://github.com/po-ui/po-angular/commit/df12f5ec647f765ab81a772a0d6215fa8ba5999b))
* **page-dynamic-table:** permite url externa e implementa `concatKey` ([2759cfe](https://github.com/po-ui/po-angular/commit/2759cfe09f297413fbd92661f95f1b2b44401334))



# [6.2.0](https://github.com/po-ui/po-angular/compare/v6.1.0...v6.2.0) (2022-01-31)


### Bug Fixes

* **menu:** ajusta sinalização de item ativo ([336036a](https://github.com/po-ui/po-angular/commit/336036a560d1fc4b6f2b72484389b27e70cb853c))

### Features

* **page-dynamic-table:** adiciona a propriedade p-actions-right ([178799f](https://github.com/po-ui/po-angular/commit/178799f131ceb5e0626dd573d580153fc250305c))


### Performance Improvements

* **combo:** implementa ChangeDetectionStrategy.OnPush ([bb5ce63](https://github.com/po-ui/po-angular/commit/bb5ce632f50123bdffac31ccad54ed92fc3f95a7))

* **multiselect:** implementa ChangeDetectionStrategy.OnPush ([35a4a63](https://github.com/po-ui/po-angular/commit/35a4a639fc9ef277ee2fb2454bd48561d2ebb5da))



# [6.1.0](https://github.com/po-ui/po-angular/compare/v6.0.0...v6.1.0) (2022-01-17)


### Bug Fixes

* **dynamic-search:** corrige erro no gerenciador de colunas ([403be1a](https://github.com/po-ui/po-angular/commit/403be1a1b48862f11a5abe58c8d4588736b9b665))
* **lookup:** corrige model apagado ao selecionar a mesma opção ([8c38c29](https://github.com/po-ui/po-angular/commit/8c38c29a690168e38435d03101e93e9e35d4871d))
* **table:** corrige erro no gerenciador de colunas ([494033d](https://github.com/po-ui/po-angular/commit/494033db234deb5fa55315632f20ab56c1791df0))


### Features

* **page-dynamic-table:** adiciona propriedade `sortable` na interface `PoPageDynamicTableField` ([93e2f32](https://github.com/po-ui/po-angular/commit/93e2f3254c5c27e62114a122d6770a378bb7d32e))


### Performance Improvements

* **lookup:** implementa ChangeDetectionStrategy.OnPush ([7810d4d](https://github.com/po-ui/po-angular/commit/7810d4d94bd80410dcf255fdb253281a1ef90f9e))
* **radio-group:** implementa ChangeDetectionStrategy.OnPush ([34fa74c](https://github.com/po-ui/po-angular/commit/34fa74c2b3647de56859c6d4da136109ab661ccf))
* **rich-text:** implementa ChangeDetectionStrategy.OnPush ([73a1740](https://github.com/po-ui/po-angular/commit/73a17407838c94964540127f6d53747045fbd3e0))
* **upload:** implementa ChangeDetectionStrategy.OnPush ([e663dfc](https://github.com/po-ui/po-angular/commit/e663dfcfe6847d78bae49f5a23ab0c14bb0d8dde))



# [6.0.0](https://github.com/po-ui/po-angular/compare/v5.22.1...v6.0.0) (2021-12-13)

### BREAKING CHANGES

* **angular:** deve ser utilizado o Angular v13

Atualize seu projeto para utilizar a versão 13 do Angular, acesse a documentação [Guia de Atualização do Angular](https://update.angular.io/) para fazer a migração completa.

Veja nossa [**documentação para fazer a migração**](https://po-ui.io/guides/migration-poui) para a versão 6.

* **chart:** removida propriedade `p-value`, `p-category` e a interface `PoChartGaugeSerie`

Antes:
```
<po-chart p-series="PoChartGaugeSerie" ></po-chart>
```

Depois:
```
<po-gauge></po-gauge>
```

Antes:
```
<po-chart p-value="number" p-category="category"></po-chart>
```

Depois:
```
<po-chart p-data="number | Array<Number" p-label="label"></po-chart>
```

* **navbar:** removida propriedade p-menu

Foi removida a propriedade `p-menu` do po-navbar que se torna
desnecessário, pois o NavBar recupera o menu corrente da aplicação, para popular
os itens do Navbar no Menu quando estiver responsivo.

Antes:
```
<po-navbar p-menu="PoMenuComponent" ...></po-navbar>
```

Depois:
```
<po-navbar ...></po-navbar>
```

### Code Refactoring

* **chart:** remove a propriedade `p-value`, `p-category` e interface `PoChartGaugeSerie` ([94a1d95](https://github.com/po-ui/po-angular/commit/94a1d9564e29c38a56bb0d066f5ffc993d6ae8ac))
* **navbar:** remove a propriedade `p-menu` ([28fa3b7](https://github.com/po-ui/po-angular/commit/28fa3b78338c0c99459456796559a644d17a6ee0))


### Features

* **angular:** atualiza para o angular v13 ([f5e81f2](https://github.com/po-ui/po-angular/commit/f5e81f2db27be09a25f625328686ff9bb7ac0fef))
* **migration:** adiciona schematics de ng update e atualiza documentação de migração para v6 ([24f0b6c](https://github.com/po-ui/po-angular/commit/24f0b6c243dfc9c1cc0104ae299a98143696c49c))
* **table:** move coluna de ações para esquerda e incluí propriedade `p-actions-right` ([75d77a4](https://github.com/po-ui/po-angular/commit/75d77a4cc38e98b3a3440256c32a4ffd196068d8))
* **table:** permite utilizar objetos aninhados ([679caa4](https://github.com/po-ui/po-angular/commit/679caa45425a7c2429ba847b388bf1967b9e25ac))


### Docs

**select** ajusta documentação para utilização do `ngModelChange` em novas aplicações a partir da versão 12.2.0 do Angular ([a237859](https://github.com/po-ui/po-angular/commit/a2378598886468025eb50914ff9edd90fc5d3be8))

**upload** ajusta documentação para utilização do `ngModelChange` em novas aplicações a partir da versão 12.2.0 do Angular ([b40bff7](https://github.com/po-ui/po-angular/commit/b40bff7c58570c1ac476aeae0bbe5901fcad9e0c))

**checkbox-group** ajusta documentação para utilização do `ngModelChange` em novas aplicações a partir da versão 12.2.0 do Angular ([6322adb](https://github.com/po-ui/po-angular/commit/6322adb5687cf5746df25ddc072f416c0aa7a47b))

**combo** ajusta documentação para utilização do `ngModelChange` em novas aplicações a partir da versão 12.2.0 do Angular ([17a873a](https://github.com/po-ui/po-angular/commit/17a873a952421765f5a900daba837eaa37ac1c2f))


## [5.22.1](https://github.com/po-ui/po-angular/compare/v5.22.0...v5.22.1) (2021-11-29)


### Bug Fixes

* **multiselect:** componente não dispara evento de change ([cddb993](https://github.com/po-ui/po-angular/commit/cddb993ae663fdf6a01cf24b18041ecad3904d13))



# [5.22.0](https://github.com/po-ui/po-angular/compare/v5.21.0...v5.22.0) (2021-11-22)


### Features

* **dynamic-form:** permite multiselect com serviço ([d49ac5e](https://github.com/po-ui/po-angular/commit/d49ac5ea0e555cab959b64b3fb99c989997f12b4))
* **page-job-scheduler:** permite configuração da frequência ([de052f7](https://github.com/po-ui/po-angular/commit/de052f74fb6007c516fcbbf9e38d44b0e11897ed))


### Performance Improvements

* **datepicker-range:** implementa ChangeDetectionStrategy OnPush ([157a2a4](https://github.com/po-ui/po-angular/commit/157a2a43c5edc2a2adbb591211509056b21d003e))
* **datepicker:** implementa ChangeDetectionStrategy OnPush ([b0a342c](https://github.com/po-ui/po-angular/commit/b0a342c391cfacc4bdc75dfaf6d64d575b1c6771))



# [5.21.0](https://github.com/po-ui/po-angular/compare/v5.20.0...v5.21.0) (2021-11-16)


### Bug Fixes

* **lookup:** campo não atualiza ao alterar o model ([b93de32](https://github.com/po-ui/po-angular/commit/b93de32f3e718f98131b641ef826530373633f8b))


### Features

* **page-job-scheduler:** adiciona propriedade `p-parameters` ([f9bfb85](https://github.com/po-ui/po-angular/commit/f9bfb856c77ec6de699fcf3534b2d67af21bfed7))



# [5.20.0](https://github.com/po-ui/po-angular/compare/v5.19.0...v5.20.0) (2021-11-05)


### Features

* **modal-footer:** cria componente `modal-footer` ([c9d3831](https://github.com/po-ui/po-angular/commit/c9d383100b93f4a6f8f17f9ef20154b2e2924dd5))



# [5.19.0](https://github.com/po-ui/po-angular/compare/v5.18.0...v5.19.0) (2021-11-01)


### Features

* **calendar:** adiciona botão `hoje` ([5915cd4](https://github.com/po-ui/po-angular/commit/5915cd49f522e498c996321231f364baf78a65f8))


### Performance Improvements

* **decimal:** implementa ChangeDetectionStrategy.OnPush ([4093926](https://github.com/po-ui/po-angular/commit/4093926df60b640429dba9d406b2d839917958fd))
* **number:** implementa ChangeDetectionStrategy.OnPush ([1e06cee](https://github.com/po-ui/po-angular/commit/1e06ceedff2616c3b6dac4bd844bd0a4febbd73e))
* **textarea:** implementa ChangeDetectionStrategy.OnPush ([ea2f979](https://github.com/po-ui/po-angular/commit/ea2f979e55b3cbef367ac672aae50e78e9256252))



# [5.18.0](https://github.com/po-ui/po-angular/compare/v5.17.0...v5.18.0) (2021-10-25)


### Features

* **lookup:** implementa múltipla seleção através da propriedade `p-multiple` ([51aee93](https://github.com/po-ui/po-angular/commit/51aee93a1226e0130ba3a9ec5f10460eddffd89d))
* **stepper:** possibilita ativar o step desejado através do método `active` ([5320748](https://github.com/po-ui/po-angular/commit/53207489864fbef7b7db2db900be5c2023f8c9a3))



# [5.17.0](https://github.com/po-ui/po-angular/compare/v5.16.0...v5.17.0) (2021-10-18)

### Bug Fixes

* **datepicker-range:** corrige calendário ao abrir nas extremidades ([9cd28ed](https://github.com/po-ui/po-style/commit/9cd28ede67b3e63881816bae6f74767ba2df9f37))

### Features

* **avatar:** adiciona a propriedade `p-loading` ([ec6ba93](https://github.com/po-ui/po-angular/commit/ec6ba93ed1ca7f934d5de714899c272a82ca45e3)), closes [#1058](https://github.com/po-ui/po-angular/issues/1058)
* **datepicker-range:** inclui as propriedades `min-date` e `max-date` ([62cbc7e](https://github.com/po-ui/po-angular/commit/62cbc7e262ebfe44bb5c0782936a8cf5fc4f3bb0))


### Performance Improvements

* **fields:** implementa ChangeDetectionStrategy.OnPush nos componentes Email, Password, Url e Login([907a584](https://github.com/po-ui/po-angular/commit/907a584b85ff4240e8006f5d821f00f13948b4e3))

# [5.16.0](https://github.com/po-ui/po-angular/compare/v5.15.0...v5.16.0) (2021-10-11)


### Bug Fixes

* **datepicker-range:** corrige para permitir apenas datas válidas ([4aa3b91](https://github.com/po-ui/po-angular/commit/4aa3b91bceed749d6f2debf2047dc95b8a456b02))


### Features

* **lookup:** adiciona a propriedade `p-clean` ([be4dcad](https://github.com/po-ui/po-angular/commit/be4dcad915b33db7d810ba60ab0f72ae8bb6f347)), closes [#775](https://github.com/po-ui/po-angular/issues/775)
* **page-dynamic-table:** adiciona propriedade labels na interface `PoPageDynamicTableFilters` ([afa73ed](https://github.com/po-ui/po-angular/commit/afa73edf876d571d05ebd1de0b5349941dc70965)), closes [#1038](https://github.com/po-ui/po-angular/issues/1038)
* **page:** melhorias de espaçamentos no cabeçalho ([ad14513](https://github.com/po-ui/po-angular/commit/ad14513a50b170335c1acb87d6e7cbebdd61b34e))
* **stepper:** implementa nova identificação visual dos passos ([6a7c82c](https://github.com/po-ui/po-angular/commit/6a7c82cbc38dfde6d8cd2ab6fa793247d8b6ad5c))



# [5.15.0](https://github.com/po-ui/po-angular/compare/v5.14.0...v5.15.0) (2021-10-04)


### Bug Fixes

* **datepicker:** corrige atualização do model após limpeza do campo ([0c72f08](https://github.com/po-ui/po-angular/commit/0c72f08d1b4eb9af9d900768603c04d216cfa38a))


### Features

* **dynamic-form:** add range to interface dynamic form ([672c058](https://github.com/po-ui/po-angular/commit/672c0582d7c0de2baac06252d4e87bcca1d421a5))



# [5.14.0](https://github.com/po-ui/po-angular/compare/v5.13.1...v5.14.0) (2021-09-27)


### Features

* **multiselect:** adiciona campo para selecionar todos os itens ([d732cf0](https://github.com/po-ui/po-angular/commit/d732cf0ccb6922705a179a5cf4e36cc8198cda07))
* **page-dynamic-table:** add disabled to interface custom table action ([2468bdb](https://github.com/po-ui/po-angular/commit/2468bdb27242c1f4e329dcfd642e429f74514c7c))
* **page-dynamic-table:** add icon to interface custom table action ([182ac8f](https://github.com/po-ui/po-angular/commit/182ac8fa0af24a6465957b7b2941b14c596d7b94))


### Performance Improvements

* **input:** implementa `ChangeDetectionStrategy OnPush` ([9ac7322](https://github.com/po-ui/po-angular/commit/9ac7322a5b33a6c8054bab09649bb194cd8077dc))



# [5.13.1](https://github.com/po-ui/po-angular/compare/v5.13.0...v5.13.1) (2021-09-20)


### Bug Fixes

* **datepicker-range:** corrige calendario ao selecionar 01/mm/yyyy ([132b9ec](https://github.com/po-ui/po-angular/commit/132b9ec5396b52a887d212617156e3b12378b06c))

* **dynamic-form:** corrige evento `validate` ao clicar no campo booleano ([4dd7f3e](https://github.com/po-ui/po-angular/commit/4dd7f3e193f8ef9c204036bf66252d6d530efa9b))


# [5.13.0](https://github.com/po-ui/po-angular/compare/v5.12.0...v5.13.0) (2021-09-13)


### Features

* **interceptor:** adiciona a propriedade `detailTitle` para permitir definir o titulo da mensagem retornada ([8cf3895](https://github.com/po-ui/po-angular/commit/8cf38952910c8a0f10cead909bfa227b3dc1abba))
* **interceptor:** exibe a mensagem principal na modal caso houver apenas uma mensagem de retorno ([0e1d9a1](https://github.com/po-ui/po-angular/commit/0e1d9a1014a5644af252fb78c00d488f193228ab))
* **multiselect:** permite informar url na propriedade `p-filter-service` ([b776de5](https://github.com/po-ui/po-angular/commit/b776de5af5a95d37b9604ac622a337606d2e115e))
* **po-page-dynamic-table:** adiciona icon a interface `PoPageDynamicTableCustomAction` ([cad36e0](https://github.com/po-ui/po-angular/commit/cad36e0a28973e29a3b53b5f98f7f245b2ed9c31)), closes [#987](https://github.com/po-ui/po-angular/issues/987)
* **table:** adicionada propriedade `PoTableColumn.sortable` ([ed65201](https://github.com/po-ui/po-angular/commit/ed65201a4c154d6fd5d7b8d6c5177c64cd1153ed)), closes [#960](https://github.com/po-ui/po-angular/issues/960)



# [5.12.0](https://github.com/po-ui/po-angular/compare/v5.11.0...v5.12.0) (2021-09-06)


### Bug Fixes

* **interceptor:** corrige interceptor quando a requisição é cancelada ([cb4dfd4](https://github.com/po-ui/po-angular/commit/cb4dfd4a95799fdfd5f3a5edb3fbb4255db1d093))


### Features

* **page-login:** esconde os ícones das dicas quando não contém as respectivas literais ([bcb4a72](https://github.com/po-ui/po-angular/commit/bcb4a72ac9010d0bd1af97fbd3df50fe5f886fbc))



# [5.11.0](https://github.com/po-ui/po-angular/compare/v5.10.0...v5.11.0) (2021-08-30)


### Features

* **calendar:** aplica estilo quando o mouse estiver sobre as datas ([6c8cbe6](https://github.com/po-ui/po-angular/commit/6c8cbe6f21cbdead2a9609f277e20fa49d06af28))
* **calendar:** exibe a primeira data disponivel ([45b6c48](https://github.com/po-ui/po-angular/commit/45b6c48eabe44aeb0a43da09fa809a36b1b10cb2))



# [5.10.0](https://github.com/po-ui/po-angular/compare/v5.9.0...v5.10.0) (2021-08-23)


### Bug Fixes

* **chart:** corrige ordenação indevida das categorias no gráfico de barras ([152f02a](https://github.com/po-ui/po-angular/commit/152f02a99d611350599356d0931301a68ab0cddc))
* **page-dynamic-table:** corrige atualização da propriedade `quickSearchWidth` via serviceLoadApi ([1468421](https://github.com/po-ui/po-angular/commit/14684214eff989a4a0185a91c973e0756dc3484e))


### Features

* **combo:** adiciona propriedade `p-disabled-tab-filter` para desabilitar busca por tab ([6bf691b](https://github.com/po-ui/po-angular/commit/6bf691b44a0d6330eb1fcba93f21644f7870618a))
* **dynamic-form:** adiciona a propriedade `PoDynamicFormField.locale` ([75933fc](https://github.com/po-ui/po-angular/commit/75933fcd31f5c510ed6ca66c77b7fc92f165bf6f))



# [5.9.0](https://github.com/po-ui/po-angular/compare/v5.8.0...v5.9.0) (2021-08-16)


### Features

* **multiselect:** permite utilizar serviço para realizar filtro ([e126183](https://github.com/po-ui/po-angular/commit/e1261839c97daee834a48016087a939c650bacfb))
* **notification:** limita em até 5 notificações na tela ([8cb665d](https://github.com/po-ui/po-angular/commit/8cb665d7710c04c2433867e0371164783d72b6a0))
* **table:** adiciona compatibilidade com outras fontes de ícones ([95f1cba](https://github.com/po-ui/po-angular/commit/95f1cbade90fa6215d95809c7a0bf5e4e8a3d620))



## [5.8.0](https://github.com/po-ui/po-angular/compare/v5.7.0...v5.8.0) (2021-08-09)


### Bug Fixes

* **email:** corrige o limite de caracteres ([b32dfee](https://github.com/po-ui/po-angular/commit/b32dfee62ce0eb463ff0adb21c59b59c50f1f841))


### Features

* **table:** aumenta o tamanho do ícone de ações ([42b6b7a](https://github.com/po-ui/po-style/commit/42b6b7a51e984a7e06713b960a8a21bbf6bfb57f))


# [5.7.0](https://github.com/po-ui/po-angular/compare/v5.6.0...v5.7.0) (2021-08-02)


### Features

* **navbar:** adiciona compatibilidade com outras fontes de ícones ([7a152bf](https://github.com/po-ui/po-angular/commit/7a152bf705e84f427e3e2518b8e6d3861c5508c3))



# [5.6.0](https://github.com/po-ui/po-angular/compare/v5.5.0...v5.6.0) (2021-07-26)


### Bug Fixes

* **datepicker:** corrige posição do calendário quando aberto nas extremidades ([8221040](https://github.com/po-ui/po-angular/commit/82210407c1ab894b134dd1d35b604117e6f722b5))


### Features

* **combo:** mantém lista de opções mesmo com item selecionado ([461a14e](https://github.com/po-ui/po-angular/commit/461a14e68646d35d3ff2c76a99a381e54954769e))
* **notification:** adiciona botão de fechar por padrão ([ac6b6c3](https://github.com/po-ui/po-angular/commit/ac6b6c31a625441ac0596bd1660010d5712c7773))



# [5.5.0](https://github.com/po-ui/po-angular/compare/v5.4.0...v5.5.0) (2021-07-19)


### Features

* **menu:** adiciona compatibilidade com outras fontes de ícones ([a9efa03](https://github.com/po-ui/po-angular/commit/a9efa03281ab343e8cdf584be6bfa3b610444c71))
* **multiselect:** adiciona propriedade `p-auto-height` ([c007bfc](https://github.com/po-ui/po-angular/commit/c007bfce0cf5e0f4f560185134a44016bbbd0928))
* **table:** adiciona métodos `removeItem` e `updateItem` ([b0196cc](https://github.com/po-ui/po-angular/commit/b0196cc16f361fe61f91b641ad7ef127fac918b8))



# [5.4.0](https://github.com/po-ui/po-angular/compare/v5.3.0...v5.4.0) (2021-07-12)


### Bug Fixes

* **page-login:** corrige atualização das linguagens dinamicamente ([c74eac4](https://github.com/po-ui/po-angular/commit/c74eac465167b08e9321fcdabd9ab5b898425fa6))


### Features

* **lookup:** adiciona a propriedade `p-infinite-scroll` ([6eb0c37](https://github.com/po-ui/po-angular/commit/6eb0c37fb9b24da14a1d22a41f69a789bf7e8529)), closes [#653](https://github.com/po-ui/po-angular/issues/653)



# [5.3.0](https://github.com/po-ui/po-angular/compare/v5.2.1...v5.3.0) (2021-07-05)


### Features

* **list-view:** adiciona compatibilidade com outras fontes de ícones ([e1833d1](https://github.com/po-ui/po-angular/commit/e1833d10fb901cd07c0d310da0da3c726f1eb2b3))
* **table:** adiciona as propriedades `p-infinite-scroll` e `p-infinite-scroll-distance` ([ba6ee60](https://github.com/po-ui/po-angular/commit/ba6ee60e3bec8281170dcd89a63eb5c16da65cf7)), closes [#903](https://github.com/po-ui/po-angular/issues/903)
* **toolbar:** permite uso outras fontes de icones na propriedade  `p-actions-icon` ([ced8be1](https://github.com/po-ui/po-angular/commit/ced8be1a833812605d3caca827e1af8bb0e70590))



## [5.2.1](https://github.com/po-ui/po-angular/compare/v5.2.0...v5.2.1) (2021-06-28)


### Bug Fixes

* **menu:** corrige item de menu que não estava ativando ([fde6651](https://github.com/po-ui/po-angular/commit/fde665140a4908fa60a63caeefc66e73dbfde861)), closes [#852](https://github.com/po-ui/po-angular/issues/852)



# [5.2.0](https://github.com/po-ui/po-angular/compare/v5.1.0...v5.2.0) (2021-06-21)


### Bug Fixes

* **combo:** realiza tratamento no `placeholder` caso informar `undefined` ([d92aeec](https://github.com/po-ui/po-angular/commit/d92aeece0bc97321bb5ffb33fbe62d5a11227dcb))
* **lookup:** realiza tratamento no `placeholder` caso informar `undefined` ([bd0fdd0](https://github.com/po-ui/po-angular/commit/bd0fdd0192dcf189dee28e976d3d6c30bca60f0f))


### Features

* **datepicker-range:** adiciona calendário para selecionar a data ([d4e68f4](https://github.com/po-ui/po-angular/commit/d4e68f479d30488ae25191e12f8498d9f07157f9))
* **table:** cria método `applyFilters` ([8b6ab0d](https://github.com/po-ui/po-angular/commit/8b6ab0d5b6889f67ebce2b8204669feaaff4f511))



# [5.1.0](https://github.com/po-ui/po-angular/compare/v5.0.0...v5.1.0) (2021-06-14)


### Bug Fixes

* **sync:** corrige envio do body vazio a partir da v4.2.0 ([f382e73](https://github.com/po-ui/po-angular/commit/f382e73df43e52e91b5d563708a7f31ef5b339fd))
* **textarea:** realiza tratamento no `placeholder` caso informar `undefined` ([08c5cb1](https://github.com/po-ui/po-angular/commit/08c5cb1d344eb82915a254b7cb8e399f26cbdf16))


### Features

* **popup:** adiciona compatibilidade com outras fontes de ícones na propriedade `p-actions` ([6ca6e89](https://github.com/po-ui/po-angular/commit/6ca6e89091c5f72b132a6ae2f5c245b7f7911f25))
* **dropdown:** adiciona compatibilidade com outras fontes de ícones na propriedade `p-actions` ([6ca6e89](https://github.com/po-ui/po-angular/commit/6ca6e89091c5f72b132a6ae2f5c245b7f7911f25))
* **page-list:** adiciona compatibilidade com outras fontes de ícones na propriedade `p-actions` ([6ca6e89](https://github.com/po-ui/po-angular/commit/6ca6e89091c5f72b132a6ae2f5c245b7f7911f25))
* **page-default:** adiciona compatibilidade com outras fontes de ícones na propriedade `p-actions` ([6ca6e89](https://github.com/po-ui/po-angular/commit/6ca6e89091c5f72b132a6ae2f5c245b7f7911f25))
* **toolbar:** adiciona possibilidade de informar outras fontes de ícones nas seguintes propriedades: ([6ca6e89](https://github.com/po-ui/po-angular/commit/6ca6e89091c5f72b132a6ae2f5c245b7f7911f25))
  - p-actions
  - p-notification-actions
  - p-profile-actions


# [5.0.0](https://github.com/po-ui/po-angular/compare/v4.17.0...v5.0.0) (2021-06-07)


### BREAKING CHANGES

* **angular:** deve ser utilizado o Angular v12

Atualize seu projeto para utilizar a versão 12 do Angular, acesse a documentação [Guia de Atualização do Angular](https://update.angular.io/) para fazer a migração completa.

Veja nossa [**documentação para fazer a migração**](https://po-ui.io/guides/migration-poui) para a versão 5.

* **chart:** remove a interface `PoPieChartSeries`

Remove a interface interface `PoPieChartSeries` em
seu lugar deve ser utilizado a interface `PoChartSerie`.

Antes:
```
// html
<po-chart [p-series]="series" ...></po-chart>

//ts
import { PoPieChartSeries } from '@po-ui/ng-components';
...
series: Array<PoPieChartSeries> = [...];
```

Depois:
```
// html
<po-chart [p-series]="series" ...></po-chart>

//ts
import { PoChartSerie } from '@po-ui/ng-components';
...
series: Array<PoChartSerie> = [...];
```
* **chart:** remove a interface `PoDonutChartSeries`

Remove a interface interface `PoDonutChartSeries` em
seu lugar deve ser utilizado a interface `PoChartSerie`.

Antes:
```
// html
<po-chart [p-series]="series" ...></po-chart>

//ts
import { PoDonutChartSeries } from '@po-ui/ng-components';
...
series: Array<PoDonutChartSeries> = [...];
```

Depois:
```
// html
<po-chart [p-series]="series" ...></po-chart>

//ts
import { PoChartSerie } from '@po-ui/ng-components';
...
series: Array<PoChartSerie> = [...];
```
* **chart:** remove a interface `PoBarChartSeries`

Remove a interface interface `PoBarChartSeries` em
seu lugar deve ser utilizado a interface `PoChartSerie`.

Antes:
```
// html
<po-chart [p-series]="series" ...></po-chart>

//ts
import { PoBarChartSeries } from '@po-ui/ng-components';
...
series: Array<PoBarChartSeries> = [...];
```

Depois:
```
// html
<po-chart [p-series]="series" ...></po-chart>

//ts
import { PoChartSerie } from '@po-ui/ng-components';
...
series: Array<PoChartSerie> = [...];
```
* **chart:** remove a interface `PoColumnChartSeries`

Remove a interface interface `PoColumnChartSeries`, em
seu lugar deve ser utilizado a interface `PoChartSerie`.

Antes:
```
// html
<po-chart [p-series]="series" ...></po-chart>

//ts
import { PoColumnChartSeries } from '@po-ui/ng-components';
...
series: Array<PoColumnChartSeries> = [...];
```

Depois:
```
// html
<po-chart [p-series]="series" ...></po-chart>

//ts
import { PoChartSerie } from '@po-ui/ng-components';
...
series: Array<PoChartSerie> = [...];
```
* **chart:** remove a interface `PoLineChartSeries`

Remove a interface `PoLineChartSeries`,
em seu lugar deve ser utilizado a interface `PoChartSerie`.

Antes:
```
// html
<po-chart [p-series]="series" ...></po-chart>

//ts
import { PoLineChartSeries } from '@po-ui/ng-components';
...
series: Array<PoLineChartSeries> = [...];
```

Depois:
```
// html
<po-chart [p-series]="series" ...></po-chart>

//ts
import { PoChartSerie } from '@po-ui/ng-components';
...
series: Array<PoChartSerie> = [...];
```
* **table:** altera comportamento da propriedade `p-single-select`

Foi alterado comportamento da propriedade `p-single-select`
quando usada de forma isolada no Template.
Ao utiliza-la de forma isolada anteriormente o seu
valor era definido como `false`, agora passará a ser `true`.

Antes:
```
<po-table p-single-select>
</po-table>
```
Depois:
```
<po-table>
</po-table>
```
* **table:** altera comportamento da propriedade `p-hide-select-all`

Foi alterado comportamento da propriedade `p-hide-select-all`
quando usada de forma isolada no Template.
Ao utiliza-la de forma isolada anteriormente o
seu valor era definido como `false`, agora passará a ser `true`.

Antes:
```
<po-table p-hide-select-all>
</po-table>
```
Depois:
```
<po-table>
</po-table>
```
* **table:** altera comportamento da
propriedade `p-striped`

Foi alterado comportamento da propriedade `p-striped`
quando usada de forma isolada no Template.
Ao utiliza-la de forma isolada anteriormente o seu valor
era definido como `false`, agora passará a ser `true`.

Antes:
```
<po-table p-striped>
</po-table>
```
Depois:
```
<po-table>
</po-table>
```
* **table:** altera comportamento da
propriedade `p-show-more-disabled`

Foi alterado comportamento da propriedade `p-show-more-disabled`
quando usada de forma isolada no Template.
Ao utiliza-la de forma isolada anteriormente o
seu valor era definido como `false`, agora passará a ser `true`.

Antes:
```
<po-table p-show-more-disabled>
</po-table>
```
Depois:
```
<po-table>
</po-table>
```
* **table:** altera comportamento da propriedade `p-sort`

Foi alterado comportamento da propriedade `p-sort`
quando usada de forma isolada no Template. Ao utiliza-la de forma isolada anteriormente o seu valor
era definido como `false`, agora passará a ser `true`.

Antes:
```
<po-table p-sort>
</po-table>
```
Depois:
```
<po-table>
</po-table>
```


### Bug Fixes

* **chart:** corrige erro no firefox ao incia-lo escondido ([b79fa40](https://github.com/po-ui/po-angular/commit/b79fa40763fc90f4d82d5de0d5a1d26abb7b0738)), closes [#874](https://github.com/po-ui/po-angular/issues/874)
* **fields:** corrige erro inesperado ao sair do campo sem model ([3af2426](https://github.com/po-ui/po-angular/commit/3af24268236d834405eb0c5c01ddab6491e61bfe)), closes [#872](https://github.com/po-ui/po-angular/issues/872)


### Code Refactoring

* **chart:** remove a interface `PoBarChartSeries` ([b914e5a](https://github.com/po-ui/po-angular/commit/b914e5a0fd79595c5d9d2631bbb8a1dea806c685))
* **chart:** remove a interface `PoColumnChartSeries` ([f012324](https://github.com/po-ui/po-angular/commit/f012324fa557d0b9747a99f7e4a2c02039f5852b))
* **chart:** remove a interface `PoDonutChartSeries` ([70f1a7b](https://github.com/po-ui/po-angular/commit/70f1a7b01f484ddc3fcf3498bd03c8b191406c26))
* **chart:** remove a interface `PoLineChartSeries` ([1b3c8ed](https://github.com/po-ui/po-angular/commit/1b3c8ed15809bcba60e0f025b06eef7c4ffad453))
* **chart:** remove a interface `PoPieChartSeries` ([0e92746](https://github.com/po-ui/po-angular/commit/0e9274671aac0fdfcd8c2cf1b2dc9c0eee8045d8))
* **table:** altera comportamento da propriedade `p-show-more-disabled` ([1df9a26](https://github.com/po-ui/po-angular/commit/1df9a260353a2ef49398e6c34fa820206d903d3b))
* **table:** altera comportamento da propriedade `p-single-select` ([de3d18c](https://github.com/po-ui/po-angular/commit/de3d18c968fa406f82d9d5c6941766f82000931d))
* **table:** altera comportamento da propriedade `p-hide-select-all` ([607bcb6](https://github.com/po-ui/po-angular/commit/607bcb6f21e8a833a8be63af250f061453c072d5))
* **table:** altera comportamento da propriedade `p-sort` ([557c42f](https://github.com/po-ui/po-angular/commit/557c42f9a7757edb0682ab37d6c52b44d67ae660))
* **table:** altera comportamento da propriedade `p-striped` ([963b2ad](https://github.com/po-ui/po-angular/commit/963b2add495140bde75133e920c8e9be5ba778ab))


### Features

* **angular:** atualiza para o angular v12 ([a5b0d70](https://github.com/po-ui/po-angular/commit/a5b0d707f40794ec896c53a81a6c297a4b02c55f))
* **dynamic-form:** adiciona a propriedade `placeholder` no `PoDynamicFormField` ([14b4097](https://github.com/po-ui/po-angular/commit/14b40971e27d8eaba9a1c961d5760f4cfd194e2f))
* **migration:** adiciona ng update e documentação de migração para v5 ([f091784](https://github.com/po-ui/po-angular/commit/f09178445cc2a690001294d9a028afc74deb56ce))



# [4.17.0](https://github.com/po-ui/po-angular/compare/v4.16.1...v4.17.0) (2021-05-24)


### Features

* **button-group:** adiciona compatibilidade com outras fontes de ícones ([f6b5eb5](https://github.com/po-ui/po-angular/commit/f6b5eb5aaaa2e216e742c66b92de1eada62e25b3))
* **calendar:** adiciona a propriedade `p-mode` que permite utiliza-lo em modo `Range` ([3af3804](https://github.com/po-ui/po-angular/commit/3af380463e6f1169c70094352ad5e65bab94877b))
* **combo:** adiciona compatibilidade com outras fontes de ícones ([1c84fca](https://github.com/po-ui/po-angular/commit/1c84fca4ba765030834e61a99ae7d480c3faa3ff))
* **decimal:** adiciona compatibilidade com outras fontes de ícones ([d9546e1](https://github.com/po-ui/po-angular/commit/d9546e173fbafbd38f07f42c0418bfa8cd7ddeb5))
* **input:** adiciona compatibilidade com outras fontes de ícones ([f404254](https://github.com/po-ui/po-angular/commit/f4042548b379e9fbfdc5d46820b992fc7be9e215))
* **number:** adiciona compatibilidade com outras fontes de ícones ([dfc6140](https://github.com/po-ui/po-angular/commit/dfc614045b33333e9aea8f4b470df22907b534db))
* **icons:** adiciona novos icones a biblioteca ([669b014](https://github.com/po-ui/po-style/commit/669b01457696d67cce62e1a4e705099eade2eecc))
  - doc-xls
  - screen-full
  - screen-minimize



## [4.16.1](https://github.com/po-ui/po-angular/compare/v4.16.0...v4.16.1) (2021-05-17)


### Bug Fixes

* **page-dynamic-table:** corrige key no final da url no beforeRemove ([3d546b2](https://github.com/po-ui/po-angular/commit/3d546b20566171e2c1b84098e1968741f4af2b6f))



# [4.16.0](https://github.com/po-ui/po-angular/compare/v4.15.0...v4.16.0) (2021-05-10)


### Bug Fixes

* **navbar:** itens não estavam sendo incluidos no menu ([d6c9b3b](https://github.com/po-ui/po-angular/commit/d6c9b3bb60c3885ab717ba7c1a214572e38f47ed))
* **table:** corrige colunas do gerenciador não condizentes com a tabela ([337ee97](https://github.com/po-ui/po-angular/commit/337ee9735fa1c60df2cb09aa70d9e8121a10031f))


### Features

* **navbar:** deprecia a propriedade `p-menu` ([dff94ed](https://github.com/po-ui/po-angular/commit/dff94ed2559cb14bde6156a8349cd84c89f2caba))
* **page-list:** adiciona o método `clearInputSearch` ([e07691f](https://github.com/po-ui/po-angular/commit/e07691f6bdf1657e6c63562e0db56e7b06a2bfda))
* **tag:** adiciona possibilidade de informar outras fontes de ícones ([eb567ae](https://github.com/po-ui/po-angular/commit/eb567aebcc10c4a365eccfbc3a4794db19c3b5b5))



# [4.15.0](https://github.com/po-ui/po-angular/compare/v4.14.0...v4.15.0) (2021-04-26)


### Bug Fixes

* **dynamic-form:** corrige disparo do validate ao carregar a tela ([56e097b](https://github.com/po-ui/po-angular/commit/56e097ba119917ece28e450a8ebf5f352315a401))


### Features

* **table:** adiciona o método unselectRows ([4b1fb34](https://github.com/po-ui/po-angular/commit/4b1fb347a9e577101d2baf25eed5af7b7f32c15d))



# [4.14.0](https://github.com/po-ui/po-angular/compare/v4.13.0...v4.14.0) (2021-04-19)


### Bug Fixes

* **ui:** correções para permitir usar com strictTemplates habilitado ([19bec17](https://github.com/po-ui/po-angular/commit/19bec17dbc7e89b45b4bcb56049801023708b70f)), closes [#810](https://github.com/po-ui/po-angular/issues/810)


### Features

* **button:** adiciona compatibilidade com outras fontes de ícones ([dac8c25](https://github.com/po-ui/po-angular/commit/dac8c257882313a9e398e33a34faa0986b26ec51))
* **icon:** inclui novo componente interno ([ce2d16c](https://github.com/po-ui/po-angular/commit/ce2d16c3b17a5eae83055985e62fcd89d4d4ac99))



# [4.13.0](https://github.com/po-ui/po-angular/compare/v4.12.0...v4.13.0) (2021-04-12)


### Bug Fixes

* **slide:** corrige redimensionamento das imagens no resize ([e9d157b](https://github.com/po-ui/po-angular/commit/e9d157bd088d970af695669d68900d333a2421c9)), closes [#795](https://github.com/po-ui/po-angular/issues/795)


### Features

* **table:** adiciona possibilidade de uso de serviço de dados ([4d7b2d5](https://github.com/po-ui/po-angular/commit/4d7b2d5bd2c11cf8ba01402c69afc46ee68d5f9b))



# [4.12.0](https://github.com/po-ui/po-angular/compare/v4.11.0...v4.12.0) (2021-04-05)


### Bug Fixes

* **upload:** corrige validação para arquivos especificos ([d7431f1](https://github.com/po-ui/po-angular/commit/d7431f1d79394b4ec7fd47e355d998fd68ecd846))


### Features

* **chart:** adiciona gráfico do tipo `area` ([0ffb8d9](https://github.com/po-ui/po-angular/commit/0ffb8d90f65341d101691282d8205da4f519c556))



# [4.11.0](https://github.com/po-ui/po-angular/compare/v4.10.1...v4.11.0) (2021-03-29)


### Features

* **dynamic-form:** adiciona possibilidade de usar instancia de serviço ([4f1f138](https://github.com/po-ui/po-angular/commit/4f1f138188729816263bda779e3dc0de8dbf5abf))
* **fields:** implementa a atualização do `ng-touched` no blur do campo ([f7d6a00](https://github.com/po-ui/po-angular/commit/f7d6a00c0c6124e6dc11613f9e15baafa00909f5))


## [4.10.1](https://github.com/po-ui/po-angular/compare/v4.10.0...v4.10.1) (2021-03-22)


### Bug Fixes

* **datepicker:** corrige disparo indevido da atualização do model ([2316775](https://github.com/po-ui/po-angular/commit/2316775b8f0cf927dd243d4dd5da33b6a24f7e16))
* **datepicker-range:** corrige posicionamento ao digitar o valor ([f6ff8c8](https://github.com/po-ui/po-angular/commit/f6ff8c8aa600ef3ef8928b3c3ea28fbc264f4129))



# [4.10.0](https://github.com/po-ui/po-angular/compare/v4.9.0...v4.10.0) (2021-03-15)


### Bug Fixes

* **chart:** corrige erro quando passado [null] para `serie.data` ([46cc332](https://github.com/po-ui/po-angular/commit/46cc332e66acefc83ae452105169ecc3c48cabac))
* **datepicker-range:** ajusta validação dos campos ([2a0fccf](https://github.com/po-ui/po-angular/commit/2a0fccfc9ef89549fe6c324d2b36795dfca12e92))
* **dynamic-form:** corrige valor do model quando informar tipo `time` ([a67a804](https://github.com/po-ui/po-angular/commit/a67a804dfc2fc8c842749d877aa5c0da30d6dc3e)), closes [#766](https://github.com/po-ui/po-angular/issues/766)
* **email:** corrige expressão regular para permitir letras maiúsculas ([0da450d](https://github.com/po-ui/po-angular/commit/0da450daf1ea6785e1d0e0eadc9b53ae1867d5d7)), closes [#782](https://github.com/po-ui/po-angular/issues/782)


### Features

* **chart:** nova propriedade `PoChartOptions.innerRadius` ([455e481](https://github.com/po-ui/po-angular/commit/455e481a88e52d5876ad1b106d0fc201d7b18910))
* **chart:** permite valores negativos em tipo `bar` ([de33653](https://github.com/po-ui/po-angular/commit/de33653234b786a9cb89434f356a8a79d15560b7))
* **dynamic-form:** adiciona a propriedade `PoDynamicFormField.maskFormatModel` ([cc66f4c](https://github.com/po-ui/po-angular/commit/cc66f4c3653c1144f07ed898c62265daca71b7c5))
* **slide:** nova propriedade `hide-arrows` ([4bfbf09](https://github.com/po-ui/po-angular/commit/4bfbf09e02820d92a017148330e5fcac6c570b7e))
* **slide:** publica os métodos `next`, `previous` e `getCurrentSlideIndex` ([6b403e7](https://github.com/po-ui/po-angular/commit/6b403e73f16cf74639c7e0780d9b21e1b3311fa2))



# [4.9.0](https://github.com/po-ui/po-angular/compare/v4.8.0...v4.9.0) (2021-03-08)


### Bug Fixes

* **menu:** corrige "rota" ativa não destacada quando o componente era carregado dinamicamente ([7a4cd41](https://github.com/po-ui/po-angular/commit/7a4cd41b56c2ef72d64c99897c68299676b98548))


### Features

* **chart:** permite valores negativos em tipo `column` ([b514246](https://github.com/po-ui/po-angular/commit/b514246bb433ededfa288a39d018c4a0bee4f54f))
* **dynamic-form:** adiciona propriedade `PoDynamicFormField.gridXXPull` ([b8c6c7a](https://github.com/po-ui/po-angular/commit/b8c6c7add21def8e4d9abe0157973fb5f508e223)), closes [#585](https://github.com/po-ui/po-angular/issues/585)
* **dynamic-view:** adiciona propriedade `PoDynamicViewField.gridXXPull` ([b8c6c7a](https://github.com/po-ui/po-angular/commit/b8c6c7add21def8e4d9abe0157973fb5f508e223)), closes [#585](https://github.com/po-ui/po-angular/issues/585)
* **multiselect:** adiciona estilo ao posicionar mouse sobre o campo ([b1c932b](https://github.com/po-ui/po-angular/commit/b1c932bd6ec355d3be92398353dbf8bc94c8e85a)), closes [#399](https://github.com/po-ui/po-angular/issues/399)



# [4.8.0](https://github.com/po-ui/po-angular/compare/v4.7.0...v4.8.0) (2021-02-26)


### Bug Fixes

* **input:** corrige validação do model quando p-mask é dinâmico ([c1f197f](https://github.com/po-ui/po-angular/commit/c1f197f608bb4ddc3b745c6d5fc7d8da0555554a))
* **modal:** corrige controle de focus em modais ([fa4033d](https://github.com/po-ui/po-angular/commit/fa4033dc07de6aad54faee59b18cc7268f758500))
* **page-slide:** corrige controle de focus em modais ([1c024d2](https://github.com/po-ui/po-angular/commit/1c024d2a02ba7a6748b010a0c74aa8a7e2b8dce2))


### Features

* **build:** atualização do projeto para a Angular 11.2 ([98c00b4](https://github.com/po-ui/po-angular/commit/98c00b4b31e959d6ef7cda888a3511b78de5a203))
* **chart:** nova propriedade `PoChartOptions.legend` ([49b797d](https://github.com/po-ui/po-angular/commit/49b797da7964e25680661d4fcebc18e576db85aa))
* **interceptor:** permite informar type no retorno do erro ([e388894](https://github.com/po-ui/po-angular/commit/e3888946252883cf7d8ee26a996bcb29919a130c))
* **icons:** adiciona novos icones a biblioteca ([3966b45](https://github.com/po-ui/po-style/commit/3966b4560218c59b956faebf367d24ab591495f1))
ícones adicionados:
  - pallet-full
  - pallet-partial



# [4.7.0](https://github.com/po-ui/po-angular/compare/v4.6.0...v4.7.0) (2021-02-22)


### Bug Fixes

* **page-slide:** corrige focus ao usar modal dentro do page-slide ([9d17730](https://github.com/po-ui/po-angular/commit/9d177303106a8b1c760a0fbb9b7667dbc682b35b))


### Features

* **chart:** calcula a área de texto no grid ([6b18a83](https://github.com/po-ui/po-angular/commit/6b18a8315145d6851f61a961fb08f83e1875ea8b))
* **chart:** permite customizar cores ([cb1637e](https://github.com/po-ui/po-angular/commit/cb1637ea88d1c9ccc9523536a2ec2e263f3e519a))



# [4.6.0](https://github.com/po-ui/po-angular/compare/v4.5.0...v4.6.0) (2021-02-15)


### Bug Fixes

* **chart:** corrige resize em gráficos do tipo circular ([200cc59](https://github.com/po-ui/po-angular/commit/200cc599f0e8ea2e5a5872292d5276a233aae862))
* **chart:** corrige resize do gráfico com elementos externos ([fef0562](https://github.com/po-ui/po-angular/commit/fef05621793309d5d88dff49533f4d83bce4afb5))

### Features
* **chart:** permite combinar gráficos dos tipos `line` e `column` ([0aa20a1](https://github.com/po-ui/po-angular/commit/0aa20a1090d940edac10650df70bef0e68b321b8))
* **chart:** adiciona nova interface `PoChartSerie` ([0aa20a1](https://github.com/po-ui/po-angular/commit/0aa20a1090d940edac10650df70bef0e68b321b8))


# [4.5.0](https://github.com/po-ui/po-angular/compare/v4.4.0...v4.5.0) (2021-02-08)


### Bug Fixes

* **table:** corrige tradução pelo google translate ([9163019](https://github.com/po-ui/po-angular/commit/9163019a294b48c7a900a1b872274c0b0c0525ff))

* **select:** padroniza a altura do campo ([8cfe799](https://github.com/po-ui/po-style/commit/8cfe799f005d66205cef31dd010ca06427bc70fa))


### Features

* **code-editor:** adiciona o atributo ignoreCase à interface options ([b4c576d](https://github.com/po-ui/po-angular/commit/b4c576d1a055857d8de55dfd1cb009c2a0592466)), closes [#778](https://github.com/po-ui/po-angular/issues/778)

* **icons:** adiciona novos ícones a biblioteca ([a6b6c66](https://github.com/po-ui/po-style/commit/a6b6c661d8ba68beeae78f857dd7cf5f5f348ab1))


# [4.4.0](https://github.com/po-ui/po-angular/compare/v4.3.0...v4.4.0) (2021-02-01)


### Bug Fixes

* **lookup:** configuração do status como pending no processamento ([ab82c2c](https://github.com/po-ui/po-angular/commit/ab82c2caccdc0e1ebebc9bd7034b90f7020f4352))

### Features

* **build:** atualização do projeto para a 11.1 ([b756410](https://github.com/po-ui/po-angular/commit/b756410e9fa478a3d78241e195f5a87d6f2d3065))


# [4.3.0](https://github.com/po-ui/po-angular/compare/v4.2.0...v4.3.0) (2020-12-30)


### Bug Fixes

* **chart:** corrige posição do tooltip ([bb04378](https://github.com/po-ui/po-angular/commit/bb04378aff2cfb9248691cd509a8fb836e955267))
* **dynamic-table:** corrige utilização do tableCustomActions sem Actions ([d29101a](https://github.com/po-ui/po-angular/commit/d29101af1ff00c541a147f72102cb58f42c8012d)), closes [#732](https://github.com/po-ui/po-angular/issues/732)
* **lookup:** não remove espaços quando realizada busca pelo código ([3bf48e8](https://github.com/po-ui/po-angular/commit/3bf48e8657cf9f2ab1091fce0f94cc47f66be7cc))
* **table:** realiza tratamento das ações invalidas ([84b557d](https://github.com/po-ui/po-angular/commit/84b557d4b8a03ad8f0327a8bfd1727e786c3a5a8)), closes [#732](https://github.com/po-ui/po-angular/issues/732)


### Features

* **calendar:** adiciona suporte ao idioma russo ([96bc2a7](https://github.com/po-ui/po-angular/commit/96bc2a77bdfb5f8df46723aa69aaa16a77a17d47))
* **calendar:** utiliza i18n para recuperar o locale padrão ([414a0d3](https://github.com/po-ui/po-angular/commit/414a0d374391a17f6dd2b69663d1d972c7062c25))
* **datepicker:** adiciona suporte ao idioma russo ([b2c38a6](https://github.com/po-ui/po-angular/commit/b2c38a62a89022fba043a1a082084950fa79797a))
* **datepicker:** utiliza i18n para recuperar o locale padrão ([375d720](https://github.com/po-ui/po-angular/commit/375d72084eb1501acb13e580024e51b1c7d931e7))
* **decimal:** utiliza keyboard decimal ao usar no mobile ([a6ff215](https://github.com/po-ui/po-angular/commit/a6ff215bada4d99039753be046f5883dceb1188a)), closes [#751](https://github.com/po-ui/po-angular/issues/751)
* **dynamic-form:** permite formatar descrição do campo no lookup através do `PoDynamicFormField.Format` ([11bee6f](https://github.com/po-ui/po-angular/commit/11bee6ff81bab5ca010791cb721d6a3799c25e0d))
* **upload:** adiciona a propriedade `p-headers` ([9e2ce11](https://github.com/po-ui/po-angular/commit/9e2ce113c75d3e3d702cf377e16d18649cce3671)), closes [#593](https://github.com/po-ui/po-angular/issues/593)



<a name="4.2.0"></a>
# [4.2.0](https://github.com/po-ui/po-angular/compare/v4.1.0...v4.2.0) (2020-12-21)


### Bug Fixes

* **combo:** efetua disparo do getObjectByValue caso alterar valor ([f20490e](https://github.com/po-ui/po-angular/commit/f20490e))
* **page-dynamic-table::**  corrige disparo duplicado dos recursos ([5d7a85b](https://github.com/po-ui/po-angular/commit/5d7a85b))


### Features

* **gauge:** novo componente ([3822d48](https://github.com/po-ui/po-angular/commit/3822d48))
* **page-default|list:** permite utilizar a propriedade visible ([2f768e3](https://github.com/po-ui/po-angular/commit/2f768e3)), closes [#117](https://github.com/po-ui/po-angular/issues/117)
* **sync:** permite envio de arquivo offline via insertHttpCommand ([bcdd296](https://github.com/po-ui/po-angular/commit/bcdd296))
* **chart:** deprecia `PoChartType.Gauge` ([3937b9d](https://github.com/po-ui/po-angular/commit/3937b9d))



# [4.1.0](https://github.com/po-ui/po-angular/compare/v4.0.0...v4.1.0) (2020-12-14)


### Bug Fixes

* **grid:** atualiza o valor corretamente ao pressionar ENTER ([050a52a](https://github.com/po-ui/po-angular/commit/050a52a3ce9414202cbadb0abe72f0e969969d41))
* **grid:** corrige erro disparado ao editar uma célula ([162ff00](https://github.com/po-ui/po-angular/commit/162ff00dc279631a572140454244d581443b3184)), closes [#159](https://github.com/po-ui/po-angular/issues/159)


### Features

* **dialog:** permite informar conteúdo HTML na mensagem ([8ea85b8](https://github.com/po-ui/po-angular/commit/8ea85b8a8ead7cfa38f5a452355ef1e6ecb5b37d)), closes [#656](https://github.com/po-ui/po-angular/issues/656)
* **fields:** permite desabilitar os campos via formGroup / formControl ([6d02f1d](https://github.com/po-ui/po-angular/commit/6d02f1dfb23c6e9409f14d61f34650efafd3d4c1)), closes [#238](https://github.com/po-ui/po-angular/issues/238)
* **lookup:** permite informar lista de propriedades para exibir campo formatado ([b2cc0fe](https://github.com/po-ui/po-angular/commit/b2cc0fe968fd1cad43f3bf0521641bd87e85259a))



# [4.0.0](https://github.com/po-ui/po-angular/compare/v3.14.0...v4.0.0) (2020-12-07)

### ⚠ BREAKING CHANGES

* **angular:** atualiza para a versão 11

Atualize seu projeto para utilizar a versão 11 do Angular, acesse a documentação [**Guia de Atualização do Angular**](https://update.angular.io/) para fazer a migração completa.

Veja nossa [**documentação para fazer a migração**](https://github.com/po-ui/po-angular/blob/master/docs/guides/migration-poui-v4.md) para a versão 4.

* **page-list:** remove a propriedade `PoPageFilter.ngModel`

Foi removida a propriedade `PoPageFilter.ngModel` e as propriedades `action` e
`advancedAction` foram alteradas e passam a aceitar somente o tipo Function deixando de aceitar o tipo string.

Antes:
```
readonly filterSettings: PoPageFilter = {
  action: 'filterAction',
  advancedAction: 'advancedFilterActionModal',
  ngModel: 'labelFilter',
  placeholder: 'Search'
};
```

Depois:
```
readonly filterSettings: PoPageFilter = {
  action: this.filterAction.bind(this),
  advancedAction: this.advancedFilterActionModal.bind(this),
  placeholder: 'Search'
};
```
* **page-login:** remove a propriedade `PoPageLoginLiterals.title`

Foi removida a propriedade `PoPageLoginLiterals.title` do `po-page-login` pois o
mesmo deve ser definido através do uso da propriedade `p-product-name`.

Antes:
```
<po-page-login [p-literals]='{"title": "Nome do meu produto"}'></po-page-login>
```

Depois:
```
<po-page-login p-product-name="Nome do meu produto"></po-page-login>
```

* **chart:** altera `axisXGridLines` para `gridLines`

Antes:
```
<po-chart [p-options]="{ axis: { axisXGridLines: 8 } }"></po-chart>
```

Depois:
```
<po-chart [p-options]="{ axis: { gridLines: 8 } }"></po-chart>
```


### Bug Fixes

* **dynamic-form:** corrige disparo do evento `p-validate` quando utilizado `po-lookup` ([67202de](https://github.com/po-ui/po-angular/commit/67202de257d88dac6925f3533630107c68d5f716))
* **menu:** corrige exibição do rodapé caso collasped for verdadeiro ([6bcf967](https://github.com/po-ui/po-angular/commit/6bcf967aefc8872e48f6b1f42fedd4f51627047c))


### Code Refactoring

* **page-list:** remove a propriedade `PoPageFilter.ngModel` ([6ff7def](https://github.com/po-ui/po-angular/commit/6ff7def6eef565b7b10dc3a271ae93203086845b))
* **page-login:** remove a propriedade `PoPageLoginLiterals.title` ([b1b5a42](https://github.com/po-ui/po-angular/commit/b1b5a42f109d271a9b0a3ba44e70acd542d70771))
* **chart:** altera `axisXGridLines` para `gridLines` ([91d3943](https://github.com/po-ui/po-angular/commit/91d394310dc0abe600872f71b98f94d8b8254fd1))


### Features

* **angular:** atualiza para a versão 11 ([95041a7](https://github.com/po-ui/po-angular/commit/95041a78d79e308a5328417a75b8db3248cb8628))
* **chart:** adiciona `label` e `data` e deprecia `value` e `category` ([e739e2d](https://github.com/po-ui/po-angular/commit/e739e2d49278a8b20d9d8bcfbf9276d331127c4e))
* **components|sync:** implementa ng update para v4 ([5024522](https://github.com/po-ui/po-angular/commit/502452241c2b27898331889417bf2646da9c8115))
* **datepicker-range:** traduz as literais para os idiomas suportados ([c62c071](https://github.com/po-ui/po-angular/commit/c62c0717b4df2d733fa89c81ed16b1b309e8e517))
* **field-container:** traduz literal para os idiomas suportados ([284f7c4](https://github.com/po-ui/po-angular/commit/284f7c46515d1644a621480cf24b394079ac2b22))
* **modal:** traduzir literais para os idiomas suportados ([a2bcc9c](https://github.com/po-ui/po-angular/commit/a2bcc9c44be22e8f2471192135699e260a74ad71))
* **number:** permite usar números decimais nas propriedades `p-min` e `p-max` ([300cae0](https://github.com/po-ui/po-angular/commit/300cae098115df9b2c0d6a796b54400b98ec44d7))
* **table:** adiciona propriedade `p-auto-collapse` ([b6df125](https://github.com/po-ui/po-angular/commit/b6df12502480529c4237bd20a0ce14d615fbdd77)), closes [#167](https://github.com/po-ui/po-angular/issues/167)
* **field-container:** exporta o módulo PoFieldContainerModule ([2dcb5a5](https://github.com/po-ui/po-angular/commit/2dcb5a56d48166065f5a8b75907d76a504164296)), closes [#148](https://github.com/po-ui/po-angular/issues/148)
* **menu-panel:** inclui propriedade `p-logo` ([e7a89e8](https://github.com/po-ui/po-angular/commit/e7a89e86ac13f4f17d5a60c38791b436d0362c18))
* **migration:** modifica `axisXGridLines` no `ng-update` ([d669954](https://github.com/po-ui/po-angular/commit/d669954ed490f42927f61d35e36fddc4820d654c))
* **page-dynamic-table:** ordena a ação de excluir por ultimo na tabela ([8ebec97](https://github.com/po-ui/po-angular/commit/8ebec97df96f3621d8c7fc1e379eb1d8d6550b1d))
* **chart:** adiciona gráfico do tipo `bar` ([285a41e](https://github.com/po-ui/po-angular/commit/285a41e68ad19a21744da31732c67119331430d7))


# [3.14.0](https://github.com/po-ui/po-angular/compare/v3.13.0...v3.14.0) (2020-11-23)


### Bug Fixes

* **http-interceptor:** corrected close button translation in russian ([3a6f26a](https://github.com/po-ui/po-angular/commit/3a6f26a6be6ce96eb9936b0bea654a3ef67a5c7d))


### Features

* **chart:** adiciona gráfico do tipo `column` ([5f366e3](https://github.com/po-ui/po-angular/commit/5f366e33c2905c24930488bef38ddcfb86d37017))
* **chart:** define animação para gráfico de linha ([6a5fced](https://github.com/po-ui/po-angular/commit/6a5fced45ce87d1a3879e1685f925e4de929e572))
* **dynamic-form:** adiciona decimalsLength, thousandMaxlength e icon ([25862bb](https://github.com/po-ui/po-angular/commit/25862bb912d49cd470a9f0db5738f629f6edfe93))
* **po-decimal:** inclui a propriedade `p-error-pattern` ([436145a](https://github.com/po-ui/po-angular/commit/436145a116a38dd63c1a6b54661819a608a69a16)), closes [#325](https://github.com/po-ui/po-angular/issues/325)
* **po-decimal:** inclui as propriedades `p-min` e `p-max` ([fd912f1](https://github.com/po-ui/po-angular/commit/fd912f1646c03434b886dfc1e45928027601bb79)), closes [#325](https://github.com/po-ui/po-angular/issues/325)
* **popover:** permite HTMLElement como target ([febdc1f](https://github.com/po-ui/po-angular/commit/febdc1f9ee4920b03ba89e8c7887b7a995ceaea3))



# [3.13.0](https://github.com/po-ui/po-angular/compare/v3.12.0...v3.13.0) (2020-11-16)


### Features

* **breadcrumb:** define literais para idiomas suportados ([85580df](https://github.com/po-ui/po-angular/commit/85580df0b79d95091499cb088f381f078fda6f9a))
* **http-interceptor:** traduz as literais para os idiomas suportados ([025dc36](https://github.com/po-ui/po-angular/commit/025dc36cfb7c81f913c91d1a588404f0ba87f4ad))
* **lookup:** adiciona evento `p-change` ([b256893](https://github.com/po-ui/po-angular/commit/b2568935739dea3de63b06943bb8a27fb131b187))
* **notification:** atualiza espaçamentos para notificações ([8577d0e](https://github.com/po-ui/po-angular/commit/8577d0eaec14c214e47fa6e4f3038c24640e2433))



<a name="3.12.0"></a>
# [3.12.0](https://github.com/po-ui/po-angular/compare/v3.11.0...v3.12.0) (2020-11-09)


### Bug Fixes

* **password:** sobrescreve a propriedade autocomplete ([edd2dde](https://github.com/po-ui/po-angular/commit/edd2dde)), closes [#633](https://github.com/po-ui/po-angular/issues/633)


### Features

* **chart:** inclui gráfico do tipo linha ([1a9aef5](https://github.com/po-ui/po-angular/commit/1a9aef5))



# [3.11.0](https://github.com/po-ui/po-angular/compare/v3.10.0...v3.11.0) (2020-11-03)


### Bug Fixes

* **page-dynamic-search:** corrige filtro para tipo combo ([ca6bbe0](https://github.com/po-ui/po-angular/commit/ca6bbe0182fda2dea028e2ba92e173bd8622390e))


### Features

* **combo:** nova propriedade `p-emit-object-value` ([47659d1](https://github.com/po-ui/po-angular/commit/47659d12860bbec2f832b905e3c8a3dd2c6dcb0f))
* **dialog:** adiciona o evento `close` ([c55b602](https://github.com/po-ui/po-angular/commit/c55b6027fd295e4d5ad31f22fbd09239091c5261)), closes [#651](https://github.com/po-ui/po-angular/issues/651)
* **number:** adiciona a propriedade `p-icon` ([00ccb1f](https://github.com/po-ui/po-angular/commit/00ccb1f29db878fafe9688984560dd7ac751f6b4)), closes [#437](https://github.com/po-ui/po-angular/issues/437)



<a name="3.10.0"></a>
# [3.10.0](https://github.com/po-ui/po-angular/compare/v3.9.2...v3.10.0) (2020-10-26)


### Features

* **button:** adiciona propriedade `p-auto-focus` ([710033a](https://github.com/po-ui/po-angular/commit/710033a))
* **decimal:** cria propriedade `p-locale` para definição de formatação ([03dd53d](https://github.com/po-ui/po-angular/commit/03dd53d))
* **page-default:** define literais para idiomas suportados ([1824602](https://github.com/po-ui/po-angular/commit/1824602))
* **popover:** inclui evento `p-close` ao fechar ([6134b83](https://github.com/po-ui/po-angular/commit/6134b83))
* **table:** inclui evento `p-change-visible-columns` ([2a892f4](https://github.com/po-ui/po-angular/commit/2a892f4))



## [3.9.2](https://github.com/po-ui/po-angular/compare/v3.9.1...v3.9.2) (2020-10-19)


### Bug Fixes

* **navbar:** corrige marca do item selecionado a partir da rota ([3a08cbf](https://github.com/po-ui/po-angular/commit/3a08cbfb2b2cf37455747bd816abf13ed319a3c7))
* **number:** permite apenas números no campo ([0908856](https://github.com/po-ui/po-angular/commit/090885600a77824519a04c08f06a52fed2eb89df))


<a name="3.9.1"></a>
# [3.9.1](https://github.com/po-ui/po-angular/compare/v3.9.0...v3.9.1) (2020-10-13)

### Refactor

* **rich-text:** refatora po-rich-text-modal ([b629770](https://github.com/po-ui/po-angular/commit/b6297705f1de64d3979a441226fd163f3bde1e24))


<a name="3.9.0"></a>
# [3.9.0](https://github.com/po-ui/po-angular/compare/v3.8.0...v3.9.0) (2020-10-05)


### Bug Fixes

* **rich-text:** corrige compartilhamento do ngModel ([0888438](https://github.com/po-ui/po-angular/commit/0888438))
* **ui:** ajusta declaração incorreta dos event para uso de projetos Angular com a opção strict ([957f1c5](https://github.com/po-ui/po-angular/commit/957f1c5))


### Features

* **lookup:** criada a propriedade p-advanced-filters ([0fe5116](https://github.com/po-ui/po-angular/commit/0fe5116))



<a name="3.8.0"></a>
# [3.8.0](https://github.com/po-ui/po-angular/compare/v3.7.0...v3.8.0) (2020-09-28)


### Features

* **schematics:** adiciona testes unitários para o [@po-ui](https://github.com/po-ui)/ng-sync ([66b21be](https://github.com/po-ui/po-angular/commit/66b21be))



<a name="3.7.0"></a>
# [3.7.0](https://github.com/po-ui/po-angular/compare/v3.6.0...v3.7.0) (2020-09-21)


### Bug Fixes

* **lookup:** inclui encoding de caracteres especiais no filtro rápido ([cb9bb24](https://github.com/po-ui/po-angular/commit/cb9bb24))
* **menu:** corrige pesquisa para usar itens com subItens vazio ([28f6547](https://github.com/po-ui/po-angular/commit/28f6547))
* **popup:** ativa scroll quando o elemento chegar na altura máxima ([ac5b79b](https://github.com/po-ui/po-angular/commit/ac5b79b))


### Features

* adequação do projeto para versão 10.1.0 e TypeScript 4 ([95ac544](https://github.com/po-ui/po-angular/commit/95ac544))
* **schematics:** adiciona testes unitários para o [@po-ui](https://github.com/po-ui)/ng-code-editor ([449d170](https://github.com/po-ui/po-angular/commit/449d170))



<a name="3.6.0"></a>
# [3.6.0](https://github.com/po-ui/po-angular/compare/v3.5.0...v3.6.0) (2020-09-14)


### Features

* **combo:** adiciona a propriedade p-clean ([7e3a579](https://github.com/po-ui/po-angular/commit/7e3a579)), closes [#152](https://github.com/po-ui/po-angular/issues/152)
* **page-dynamic-search:** adiciona propriedade p-quick-search-width ([584dbf0](https://github.com/po-ui/po-angular/commit/584dbf0))
* **page-dynamic-table:** adiciona propriedade p-quick-search-width ([c6909b0](https://github.com/po-ui/po-angular/commit/c6909b0))
* **page-slide:** cria o componente po-page-slide ([080e2db](https://github.com/po-ui/po-angular/commit/080e2db))
* **po-login:** criada propriedade `p-languages` e o evento `p-language-change` ([b7ac5c1](https://github.com/po-ui/po-angular/commit/b7ac5c1))
* **schematics:** adiciona testes unitários para o [@po-ui](https://github.com/po-ui)/ng-storage ([685e3c4](https://github.com/po-ui/po-angular/commit/685e3c4))
* **schematics:** adiciona testes unitários para o [@po-ui](https://github.com/po-ui)/ng-templates ([1701eea](https://github.com/po-ui/po-angular/commit/1701eea))
* **storage:** atualiza pacote do localForage ([3d00bee](https://github.com/po-ui/po-angular/commit/3d00bee))



<a name="3.5.0"></a>
# [3.5.0](https://github.com/po-ui/po-angular/compare/v3.4.0...v3.5.0) (2020-09-08)


### Bug Fixes

* **i18n:** correção para uso do componente PoI18n nos testes unitários ([7b1d7cb](https://github.com/po-ui/po-angular/commit/7b1d7cb))


### Features

* **dynamic-form:** adiciona propriedade `p-validate-fields` ([c94d2fa](https://github.com/po-ui/po-angular/commit/c94d2fa))
* **dynamic-table:** esconde o botão `new` ao não informar `actions.new` ([f69fb34](https://github.com/po-ui/po-angular/commit/f69fb34))
* **dynamic-table:** adicionada propriedade `allowColumnsManager` que permite o campo aparecer no gerenciador de coluna mesmo que o visible seja `false` ([8a96058](https://github.com/po-ui/po-angular/commit/8a96058))


### Performance Improvements

* **field-container:** implementa ChangeDetectionStrategy.OnPush ([bb6a40f](https://github.com/po-ui/po-angular/commit/bb6a40f))



<a name="3.4.0"></a>
# [3.4.0](https://github.com/po-ui/po-angular/compare/v3.3.0...v3.4.0) (2020-08-31)


### Bug Fixes

* **combo:** adiciona tratamento para retorno de erro HTTP na pesquisa ([2eb1d5c](https://github.com/po-ui/po-angular/commit/2eb1d5c))
* **navbar:** corrige scrollbar vertical desnecessário ([a9e4a0c](https://github.com/po-ui/po-angular/commit/a9e4a0c))
* **rich-text:** corrige atualização do model via código ([c3fe5f7](https://github.com/po-ui/po-angular/commit/c3fe5f7))


### Features

* **code-editor:** adiciona propriedade `p-suggestions` para incluir sugestões customizadas de código ([9eac396](https://github.com/po-ui/po-angular/commit/9eac396))


<a name="3.3.0"></a>
# [3.3.0](https://github.com/po-ui/po-angular/compare/v3.2.0...v3.3.0) (2020-08-24)


### Bug Fixes

* **combo:** corrige mudança para dirty caso alterar model via typescript ([1d143cf](https://github.com/po-ui/po-angular/commit/1d143cf))
* **number:** valida campo no evento blur ([e270b50](https://github.com/po-ui/po-angular/commit/e270b50))
* **table:** corrige ordenação das colunas dos tipos date e dateTime ([5251125](https://github.com/po-ui/po-angular/commit/5251125))
* **table:** corrige ordenação quando possui valores inválidos ([c991f7f](https://github.com/po-ui/po-angular/commit/c991f7f))


### Features

* **list-view:** permite traduzir literais usando serviço i18n ([e550a31](https://github.com/po-ui/po-angular/commit/e550a31))
* **modal-password-recovery:** faz tradução de literais com serviço i18n ([0b7e409](https://github.com/po-ui/po-angular/commit/0b7e409))
* **page-login:** use the i18n language to translate initially ([06958cb](https://github.com/po-ui/po-angular/commit/06958cb))


### Performance Improvements

* **switch:** implementa ChangeDetectionStrategy.OnPush ([b84621f](https://github.com/po-ui/po-angular/commit/b84621f))



<a name="3.2.0"></a>
# [3.2.0](https://github.com/po-ui/po-angular/compare/v3.1.0...v3.2.0) (2020-08-17)


### Bug Fixes

* **datepicker:** valida input ao sair do campo ([1bb1190](https://github.com/po-ui/po-angular/commit/1bb1190))
* **dynamic-form:** corrige chamada de evento na seleção de um campo do tipo lookup [c7a67c2](https://github.com/po-ui/po-angular/commit/c7a67c2))
* **schematics:** corrige versão do po-ui/ng-tslint no ngUpdate ([52731f1](https://github.com/po-ui/po-angular/commit/52731f1))


### Features

* **disclaimer-group:** adiciona literais em russo ([97b1bf9](https://github.com/po-ui/po-angular/commit/97b1bf9))
* **disclaimer-group:** permite traduzir literais usando serviço i18n ([9a6a311](https://github.com/po-ui/po-angular/commit/9a6a311)), closes [#567](https://github.com/po-ui/po-angular/issues/567)
* **navbar:** permite traduzir literais usando serviço i18n ([ddc1d08](https://github.com/po-ui/po-angular/commit/ddc1d08))
* **table:** permite traduzir literais usando serviço i18n ([9d88206](https://github.com/po-ui/po-angular/commit/9d88206))


## [3.1.0](https://github.com/po-ui/po-angular/compare/v3.0.0...v3.1.0) (2020-08-10)


### Features

* **dialog:** permite traduzir literais usando serviço i18n ([f09b236](https://github.com/po-ui/po-angular/commit/f09b236d52890991148b9a652c67c5c40b393e83))
* **notification:** permite traduzir literais usando serviço i18n ([6c67aa3](https://github.com/po-ui/po-angular/commit/6c67aa3012ab8df62192dfe5820a1b735f433e37))
* **page-dynamic-table:** adiciona a propriedade p-table-custom-actions ([a03d35a](https://github.com/po-ui/po-angular/commit/a03d35a1540e4dd864554cc76b9aa00a8e6bd7b7))
* **page-job-scheduler:** permite traduzir literais usando serviço i18n ([b076757](https://github.com/po-ui/po-angular/commit/b076757958c25b274f2bd9c31ab567c3ca003d96))
* **portal:** adiciona o projeto ao monorepo ([754f740](https://github.com/po-ui/po-angular/commit/754f74057594f980110a3e04cb99b11df4b968fc))
* **schematics:** adiciona schematics de templates ([81970c9](https://github.com/po-ui/po-angular/commit/81970c9adf1dc657585cecf89a5d037548801c6b))


### Bug Fixes

* **lookup:** altera p-field-label dinamicamente ([79cec4e](https://github.com/po-ui/po-angular/commit/79cec4ebbea7686afa5972ee215274b723a9ab8b))
* **rich-text:** corrige abertura de links com CMD ou Ctrl ([10b6461](https://github.com/po-ui/po-angular/commit/10b64611c0021df1be8dbdf79ce3f45af4241c91))

### Documentation

* **sync:** corrige link do repositorio de demonstração ([5d98d5b](https://github.com/po-ui/po-angular/commit/5d98d5be642bbc922be02e401bf451aae24d1357))

### Tests

* **popover:** correção para erros intermitentes ([8548962](https://github.com/po-ui/po-angular/commit/85489623aaf5c0685f6f8a0aebd9d2171ff12bd5))

## [3.0.0](https://github.com/po-ui/po-angular/compare/v2.10.0...v3.0.0) (2020-08-03)

### ⚠ BREAKING CHANGES

* **angular:** atualiza para a versão 10

Atualize seu projeto para utilizar a versão 10 do Angular, acesse a documentação [**Guia de Atualização do Angular**](https://update.angular.io/) para fazer a migração completa.

Veja nossa [**documentação para fazer a migração**](https://github.com/po-ui/po-angular/blob/master/docs/guides/migration-poui-v3.md) para a versão 3.

* **sync:** remove suporte portinari_sync_date

Antes:
```
{
  "hasNext": false,
  "items": [],
  "portinari_sync_date": "2018-10-08T13:57:55.008Z"
}
```
Depois:
```
{
  "hasNext": false,
  "items": [],
  "po_sync_date": "2018-10-08T13:57:55.008Z"
}
```
* **upload:** removidas literais cancel, deleteFile e tryAgain

Foram removidas as literais `cancel`, `deleteFile` e `tryAgain` da interface `PoUploadLiterals`.

Essa remoção foi realizada pois não havia mais a necessidade, pois o componente havia sofrido alterações
onde essas literais passaram a não ser utilizadas.

* **lookup:** removido o método getFilteredData

Foi removido o método `getFilteredData` do `PoLookupFilter`.
Agora o usuário deve optar pelo método `getFilteredItems`.

Antes:
```
getFilteredData(search, pageSize, page) {}
```

Depois:
```
getFilteredItems(params: PoLookupFilteredItemsParams) {}
```
* **table:** remove a propriedade p-checkbox

Foi removida a propriedade `p-checkbox` do componente.
Agora o usuário deve optar pela propriedade `p-selectable`.

Antes:
```
<po-table p-checkbox></po-table>
```

Depois:
```
<po-table p-selectable></po-table>
```

### Features

* **ng-tslint:** nova regra `bool-param-default` ([5f5044c](https://github.com/po-ui/po-angular/commit/5f5044ca8418be03902c6a6d57b6c34cf55f43dd))
* **page-dynamic-table:** nova propriedade `p-page-custom-actions` ([aae9e87](https://github.com/po-ui/po-angular/commit/aae9e878f3cc35b0cdf19f02a0438935c575aeb5))
* **page-login:** adiciona a propriedade `p-support` ([c7a3b22](https://github.com/po-ui/po-angular/commit/c7a3b220d110a836f31f8b3028785c83780c03b6))
* **po-menu:** implement i18n to menu and menu filter ([95bab5a](https://github.com/po-ui/po-angular/commit/95bab5a241345073e6eb526b1f2cbf9e2b07e1d3))
* **table:** adiciona propriedade `p-loading-show-more` ([09b728e](https://github.com/po-ui/po-angular/commit/09b728e4de3e87c7e6214d0e653d34efa325793d))
* **table:** altera a posição do ícone ordenação ([0ddd169](https://github.com/po-ui/po-angular/commit/0ddd169212e4a791852668abcabda79a0e6d2cc6))
* atualizacao dos parametros do sonarqube ([3179bed](https://github.com/po-ui/po-angular/commit/3179bedeae976c099b388bdcdd334aa86edfb80e))
* **components:** implementa ng update para versão 3 ([08958fd](https://github.com/po-ui/po-angular/commit/08958fd0b1ae95395a0b7264e51d0c7bf7995bb7))
* **page-blocked-user:** adiciona literais em russo ([58d47d3](https://github.com/po-ui/po-angular/commit/58d47d31b26351030cf12265b7ae08991795bd1a))
* **page-blocked-user:** permite traduzir literais usando serviço i18n ([0134d11](https://github.com/po-ui/po-angular/commit/0134d1141c3579be3d30c9ad86bb3946d8fabe22))
* **page-change-password:** permite traduzir literais usando i18n ([58dba8b](https://github.com/po-ui/po-angular/commit/58dba8b5ebb6c621a47f7bf12e37add48d8071d7))
* **page-dynamic-detail:** adiciona literais em russo ([2e199c2](https://github.com/po-ui/po-angular/commit/2e199c2a25b0f82baae5e86e0d5576fd6d968564))
* **page-dynamic-detail:** permite traduzir literais usando serviço i18n ([55562e9](https://github.com/po-ui/po-angular/commit/55562e9670748191f9c68f9a9a1173db451edbd3))
* **page-dynamic-table:** adiciona literais em russo ([9590552](https://github.com/po-ui/po-angular/commit/959055233bebd3b5f5e33bd63182984367e58ff9))
* **page-dynamic-table:** permite traduzir literais usando serviço i18n ([900fc52](https://github.com/po-ui/po-angular/commit/900fc52574315427c9f7a0e41553ee200ce418a6))
* **page-dynamic-edit:** adiciona literais em russo ([add3a3c](https://github.com/po-ui/po-angular/commit/add3a3cf3d486f08c53fde49cc35124d1c380b7d))
* **page-dynamic-edit:** permite traduzir literais usando serviço i18n ([2ce09c3](https://github.com/po-ui/po-angular/commit/2ce09c31f5b0aeef5fc3e8918d2f30deb469faa1))
* **page-job-scheduler:** adiciona literais em russo ([e18308b](https://github.com/po-ui/po-angular/commit/e18308b00d9cc7f30f913728319bf16ca43ce965))
* **page-login:** adiciona a propriedade na interface `PoPageLoginLiterals.welcome` ([d7c7791](https://github.com/po-ui/po-angular/commit/d7c779194fa6cd8154f2e3a3a5d159c59715b163))
* **sync:** implementa ng update para versão 3 ([3e2a16d](https://github.com/po-ui/po-angular/commit/3e2a16d7280b99a40e32a9f392eae4eb920a2db8))
* **table:** implementa opção para mudar a posição do ícone de detail ([f997c21](https://github.com/po-ui/po-angular/commit/f997c21c5199fbe29cc0f84d114116d2d334b8c2))

### Bug Fixes

* **list-view:** corrige alinhamento da caixa de seleção ([a92721e](https://github.com/po-ui/po-angular/commit/a92721e491fc138702be6064cb584616a2f13852))
* **multiselect:** corrige desaparecimento do campo de pesquisa ([9f9fec7](https://github.com/po-ui/po-angular/commit/9f9fec7cfbb8244564b59203b42a9eb9f9565b46))
* **page-dynamic-table:** corrige uso do `concatFilters` e `keepFilters` no retorno do metadatas ([bfbf428](https://github.com/po-ui/po-angular/commit/bfbf4286463f7df4ec94936ac9633a0eeb7dd08a))
* **schematics:** corrige erro ao executar o ng generate ([6acbc00](https://github.com/po-ui/po-angular/commit/6acbc00cdc2b15df8962bdf407ac98d9d275e432))
* **multiselect:** corrige desaparecimento do campo de pesquisa ([cdf7879](https://github.com/po-ui/po-angular/commit/cdf7879f966697dd9a480d2ebce84acc9bd92625))
* **schematics:** corrige erro ao executar o ng generate ([eae14ed](https://github.com/po-ui/po-angular/commit/eae14ed1a1e01a419f6b8d9b0677e9a4203d69dc))

### Documentation

* **select:** corrige erro no SampleCustomerRegistration ([53a888d](https://github.com/po-ui/po-angular/commit/53a888d41d80cd3eddd99050a8048911618f087d))
* **table:** corrige no sample o uso da propriedade `p-show-more-disabled` ([f54b210](https://github.com/po-ui/po-angular/commit/f54b210d70cf6965bdf83c533e1a929369456bf5))
* **contributing:** corrige descrição do commit com breaking change ([82d6a10](https://github.com/po-ui/po-angular/commit/82d6a10c528bb219a2d85c7cb9ddfe736cfd6bdc))
* **lookup** atualiza endpoint dos samples ([8f67a0](https://github.com/po-ui/po-angular/commit/8f67a0609fd250e449cf2bce78b4d1e47dd1408a))

### Code Refactoring

* **lookup:** remove a método `getFilteredData` ([32f5d82](https://github.com/po-ui/po-angular/commit/32f5d828498d226d41ee1bfe8f9325a019a3f4c7))
* **sync:** remove suporte `portinari_sync_date` ([d298119](https://github.com/po-ui/po-angular/commit/d29811916b5874f3f7cdf9c3e39313c3dd3cb311))
* **table:** remove a propriedade `p-checkbox` ([802f7bf](https://github.com/po-ui/po-angular/commit/802f7bf6a43dd2ba15f5870bb2848e88ca1a9be5))
* **upload:** remove as literais `cancel`, `deleteFile` e `tryAgain` ([6c172cb](https://github.com/po-ui/po-angular/commit/6c172cbe52834ba9e4e1e61e2e3d3774466bbe6f))
* **code-editor:** retira a dependência do pacote `uuid` ([cc6f860](https://github.com/po-ui/po-angular/commit/cc6f860c21b5998cd1de47a8962e5a6fc8518d69))


## [2.10.0](https://github.com/po-ui/po-angular/compare/v2.9.0...v2.10.0) (2020-07-13)


### Features

* **combo:** permite traduzir as literais usando o serviço do i18n ([e3dcbbe](https://github.com/po-ui/po-angular/commit/e3dcbbe3f6a75708ef90a771b8697d2a0617f8e2))
* **disclaimer-group:** cria p-remove e p-remove-all ([3814deb](https://github.com/po-ui/po-angular/commit/3814debbd836532edc68d07b0946f7e850a8babb))
* **lookup:** permite traduzir as literais usando o serviço do i18n ([a6a7539](https://github.com/po-ui/po-angular/commit/a6a7539a51a537122c4761b82cb48efd0d366166))
* **multiselect:** permite traduzir as literais usando o serviço do i18n ([399ba06](https://github.com/po-ui/po-angular/commit/399ba06cf8f430bedc1b0881f30e632e60faff89))
* **page-detail:** permite traduzir as literais usando o serviço do i18n ([24d3590](https://github.com/po-ui/po-angular/commit/24d35908aa1e42343faa01201b83113e7292ee4e))
* **page-dynamic-search:** implementa `p-concat-filters` ([1f8aab3](https://github.com/po-ui/po-angular/commit/1f8aab30100af6e30768cf5e8b66b1feeda02992))
* **page-dynamic-table:** implementa `p-concat-filters` ([3100ca3](https://github.com/po-ui/po-angular/commit/3100ca34ec1ee4bc9876ef494b6814fed24705a0))
* **page-edit:** permite traduzir as literais usando o serviço do i18n ([00764a6](https://github.com/po-ui/po-angular/commit/00764a6fab7ff76eec2371b6e61ea9ca595ae25b))
* **page-list:** cria ações remove e removeAll ([451986e](https://github.com/po-ui/po-angular/commit/451986eac09761fb24b0ff353753e8188f0a0bd1))
* **page-list:** depreciação do atributo ngModel do PageFilter ([4b85e51](https://github.com/po-ui/po-angular/commit/4b85e515fa7c9813f0b463544d843d7385b549ea))
* **rich-text:** adiciona literais em russo ([ec2fa3e](https://github.com/po-ui/po-angular/commit/ec2fa3ec982703e72111591a6cd4c9bda564670c))
* **sync:** cria schematics ngAdd e ng generate ([ce4428f](https://github.com/po-ui/po-angular/commit/ce4428fa8151c833ef130155253d1e007e92a24e))
* **upload:** permite traduzir as literais usando o serviço do i18n ([01c6229](https://github.com/po-ui/po-angular/commit/01c6229c58a424776a70996438aa775916c24609))


### Bug Fixes

* **combo:** corrige erro ao não possuir p-field-value no item retornado ([1f09991](https://github.com/po-ui/po-angular/commit/1f099919e98874a86499b51ed83ee655d23e2528))

## [2.9.0](https://github.com/po-ui/po-angular/compare/v2.8.0...v2.9.0) (2020-07-03)


### Features

* **code-editor:** cria schematics ngAdd ([1b6cf59](https://github.com/po-ui/po-angular/commit/1b6cf599bde8e565e613b3c08ffd2051cd248fb7))
* **page-job-scheduler:** esconde informações sensíveis na confirmação ([a584101](https://github.com/po-ui/po-angular/commit/a584101e888927d7b17224201e3a420fdeeaeb83))
* **storage:** cria schematics ngAdd ([01ca432](https://github.com/po-ui/po-angular/commit/01ca432008431dc4cf212240a18a546b6538d6ad))
* **table:** adiciona loading ao botão carregar mais ([8956850](https://github.com/po-ui/po-angular/commit/8956850fcd1788123b7e1c276d96ea8873ccdc03))

## [2.8.0](https://github.com/po-ui/po-angular/compare/v2.7.0...v2.8.0) (2020-06-26)


### Features

* **avatar:** adiciona evento de clique ([10ce7a6](https://github.com/po-ui/po-angular/commit/10ce7a6d52be85e6c4574cc23e310ee0479a9a60))
* **dynamic-form:** adiciona as propriedades fieldValue e fieldLabel ([abe7a5d](https://github.com/po-ui/po-angular/commit/abe7a5d5b2793e95b3340c18e4de2ab185dff159))
* **table:** adiciona propriedade para remover o gerenciador ([13ff91a](https://github.com/po-ui/po-angular/commit/13ff91a6e18980f5179d4e4947c5881b5dd231b8))
* **table:** adiciona templates para colunas(`PoTableColumnTemplateDirective`) e células (`PoTableCellTemplateDirective`)  ([2e40610](https://github.com/po-ui/po-angular/commit/2e406100bbbcc90a3f5e7cad5ec8ce08fac0cf85)), closes [#97](https://github.com/po-ui/po-angular/issues/97) [#141](https://github.com/po-ui/po-angular/issues/141)


### Bug Fixes

* **dynamic-form:** corrige problema ao atualizar valores no validate ([9300361](https://github.com/po-ui/po-angular/commit/930036146718aebf46f68fc3023464c9e16d5929))
* **page-dynamic-table:** correção no tratamento da ação removeAll ([f62c3ad](https://github.com/po-ui/po-angular/commit/f62c3ad0c5c50f550a1185d6fbda1629ac0b3f54))

## [2.7.0](https://github.com/po-ui/po-angular/compare/v2.6.0...v2.7.0) (2020-06-19)


### Features

* **page-dynamic-edit:** adiciona a propriedade beforeSaveNew ([4c9a88b](https://github.com/po-ui/po-angular/commit/4c9a88be3a6a85d9ef67ad998158b94c37f61106))
* **page-dynamic-table:** adiciona a propriedade beforeDuplicate ([b85c11e](https://github.com/po-ui/po-angular/commit/b85c11e99102935d20e22bfac8aaa8aa88a9f5c3))
* **page-dynamic-table:** adiciona propriedade beforeRemoveAll ([08d05cd](https://github.com/po-ui/po-angular/commit/08d05cd4b1d82f9b58e46f2388f35ef720b55429))
* **table:** permite PoTableColumnLabel.value aceitar números ([463996f](https://github.com/po-ui/po-angular/commit/463996f86360114d410c35f7b8aac43a66009bac))
* **table:** permite PoTableSubtitleColumn.value aceitar números ([8641358](https://github.com/po-ui/po-angular/commit/86413586fae4060fb451b87eed7fd73dde971063))


### Bug Fixes

* **combo:** corrige filtragem dos itens ([8ffa2ff](https://github.com/po-ui/po-angular/commit/8ffa2ffd71557e83a300fa803cc31aeee10c8a02))


### Performance

* **avatar**  adiciona ChangeDetectionStrategy.OnPush ([9383a7a](https://github.com/po-ui/po-angular/commit/9383a7a0f62a62cde29cbb4cc0dc4a0fed8acf6d))


## [2.6.0](https://github.com/po-ui/po-angular/compare/v2.5.0...v2.6.0) (2020-06-12)


### Features

* **dynamic-form:** adiciona a propriedade `order` nos campos ([220414d](https://github.com/po-ui/po-angular/commit/220414da76ababb261ab5145181e71802fbc9e76))
* **dynamic-view:** adiciona a propriedade `order` nos campos ([41f5843](https://github.com/po-ui/po-angular/commit/41f58439bd9d41ab6912ad4927803ce95116cab1))


### Bug Fixes

* **components:** corrige erro ao subir aplicação com Ivy desabilitado ([18688d4](https://github.com/po-ui/po-angular/commit/18688d459eac346046294038099077c493153c87))
* **table:** corrige tooltip em colunas do tipo `label` ([098743f](https://github.com/po-ui/po-angular/commit/098743fa243bb9611d23872c6bbba921a874c514))
* **templates:** corrige erro ao subir aplicação com Ivy desabilitado ([787d6d4](https://github.com/po-ui/po-angular/commit/787d6d42a815ae11fb3f1ac7a65396ffe8e10718))

## [2.5.0](https://github.com/po-ui/po-angular/compare/v2.4.1...v2.5.0) (2020-06-05)


### Features

* **dynamic-search:** permite iniciar os filtros com valores preenchidos ([7e9c1f7](https://github.com/po-ui/po-angular/commit/7e9c1f71850a72e5dfa38add55da859368170068))
* **dynamic-table:** permite iniciar os filtros com valores preenchidos ([df3c7ad](https://github.com/po-ui/po-angular/commit/df3c7ad520d3f03a3448d1ec3d9364d9e249d378))
* **page-dynamic-detail:** adiciona propriedade `beforeEdit` na actions ([35058d1](https://github.com/po-ui/po-angular/commit/35058d13461167b12ea68c2d1726a54250d3b672))
* **page-dynamic-edit:** adiciona o parâmetro id no `beforeSave` e `save`([a64a82e](https://github.com/po-ui/po-angular/commit/a64a82eee2bc9745eb52f363ccd4d17bf49a2a06))
* **page-dynamic-table:** adiciona propriedade `beforeEdit` na actions ([dfb6605](https://github.com/po-ui/po-angular/commit/dfb660569ab59eb4332ad338f65b9d3e32561924))
* **page-dynamic-table:** adiciona propriedade `beforeDetail` na actions ([a588475](https://github.com/po-ui/po-angular/commit/a5884750b716ad1ecf6c07df274b61ecf940f9f1))
* **page-list:** adiciona tamanho no filtro ([5392ba9](https://github.com/po-ui/po-angular/commit/5392ba91f5169df9d8f1008d327744a0cd8bc5be))


### Tests

* **page-dynamic:** corrige testes falhos ([fea7b06](https://github.com/po-ui/po-angular/commit/fea7b06e8cd36500ee0cda43442dfd258d6d3942))

### [2.4.1](https://github.com/po-ui/po-angular/compare/v2.4.0...v2.4.1) (2020-05-29)


### Bug Fixes

* **lookup:** adiciona tratamento para status 404 ([cd59dda](https://github.com/po-ui/po-angular/commit/cd59dda38a1335e891936d4e881a9bb5ebf93ae2))

## [2.4.0](https://github.com/po-ui/po-angular/compare/v2.3.0...v2.4.0) (2020-05-22)


### Features

* **modal:** transforma serviço da modal em um singleton ([23270c5](https://github.com/po-ui/po-angular/commit/23270c57af3d35036a63ca678598462ffc5ab4df))
* **page-dynamic-detail:** adiciona propriedade beforeRemove na actions ([2673e59](https://github.com/po-ui/po-angular/commit/2673e599efeaf8454582f4e5c2c9ff53c9c11663))
* **page-dynamic-edit:** adiciona propriedade beforeCancel na actions ([28e7562](https://github.com/po-ui/po-angular/commit/28e75622ba1d3f126d011333530a3e7b5993feb0))
* **page-dynamic-table:** adiciona propriedade beforeRemove na actions ([4395423](https://github.com/po-ui/po-angular/commit/439542313cf314cb4b8663e04115fa89bf567efd))

## [2.3.0](https://github.com/po-ui/po-angular/compare/v2.2.0...v2.3.0) (2020-05-15)


### Features

* **dynamic-form:** implementa a propriedade `PoDynamicFormField.Format` ([0919ea0](https://github.com/po-ui/po-angular/commit/0919ea0a95eb0ff860798032bedf7d09c30d2219))
* **schematics:** cria biblioteca @po-ui/ng-schematics ([9c85a76](https://github.com/po-ui/po-angular/commit/9c85a768f347704532129e7c986f53db49a99549))


### Bug Fixes

* **multiselect:** corrige exibição do campo de pesquisa ([896d3d7](https://github.com/po-ui/po-angular/commit/896d3d7e76553307d6f2df6c80bce0de7fe7a60e))


### Documentation

* **schematics:** melhora exibição dos links dos schematics disponíveis ([15421db](https://github.com/po-ui/po-angular/commit/15421db76a67dc33d0fff222abfcf1ae0b67ff7d))

## [2.2.0](https://github.com/po-ui/po-angular/compare/v2.1.1...v2.2.0) (2020-05-08)


### Features

* **page-dynamic-detail:** implementa a propriedade `PoPageDynamicDetailActions.beforeBack` ([07a177b](https://github.com/po-ui/po-angular/commit/07a177bb5deab1cc3ee4e13fec7834527b82aa28))
* **page-dynamic-edit:** implementa propriedade `PoPageDynamicEditActions.beforeSave` ([7c6f98d](https://github.com/po-ui/po-angular/commit/7c6f98d959d3597ba7b38e69021bd16c55c52ca3))
* **page-dynamic-table:** implementa propriedade `PoPageDynamicTableActions.beforeNew` ([b535537](https://github.com/po-ui/po-angular/commit/b5355375e51519472a157cb4cf55d95e838aeb4e))

### [2.1.1](https://github.com/po-ui/po-angular/compare/v2.1.0...v2.1.1) (2020-04-30)


### Bug Fixes

* **chart:** corrige erro no Firefox ([7c18319](https://github.com/po-ui/po-angular/commit/7c183199865ce1bf08afbec2534dbc8ee635bc3c))
* **table:** previne selecionar linha ao clicar em ação ([1650c35](https://github.com/po-ui/po-angular/commit/1650c35bf06fd3004edf07348d6dd8b62f61cc89))

## [2.1.0](https://github.com/po-ui/po-angular/compare/v2.0.0...v2.1.0) (2020-04-24)


### Features

* **page-dynamic:** utiliza cache do metadados se servidor não responder nos componentes: ([27099a9](https://github.com/po-ui/po-angular/commit/27099a922098d52c2f5b2b805ec4d7238e1957ce))
- PoPageDynamicTable
- PoPageDynamicEdit
- PoPageDynamicDetail


### Bug Fixes

* **page-job-scheduler:** corrige validação dos parametros ([3615048](https://github.com/po-ui/po-angular/commit/36150481207eb3cd3c19cf9abc7fdbdbdba6af8b))

## [2.0.0](https://github.com/po-ui/po-angular/compare/v1.28.0...v2.0.0) (2020-04-17)


### ⚠ BREAKING CHANGES

* **angular:** atualiza para a versão 9

Atualize seu projeto para utilizar a versão 9 do Angular, acesse a documentação [**Guia de Atualização do Angular**](https://update.angular.io/) para fazer a migração completa.

Veja nossa [**documentação para fazer a migração**](https://github.com/po-ui/po-angular/blob/master/docs/guides/migration-poui-v2.md) para a versão 2.

* **fields:** removida a propriedade `p-focus`

Foi removida a propriedade `p-focus`, deve-se utilizar a propriedade `p-auto-focus`.
Os componentes afetados são:
- datepicker;
- decimal;
- email,
- input;
- login;
- lookup;
- multiselect
- number;
- password;
- textarea;
- url;

Antes: ``` <po-component p-focus></po-component> ```

Depois: ``` <po-component p-auto-focus></po-component> ```

* **packages:** altera nome dos pacotes

Os nomes dos pacotes foram alterados para a seguinte nomenclatura:

- `@portinari/portinari-ui` ==> `@po-ui/ng-components`
- `@portinari/portinari-templates` ==> `@po-ui/ng-templates`
- `@portinari/portinari-code-editor` ==> `@po-ui/ng-code-editor`
- `@portinari/portinari-storage` ==> `@po-ui/ng-storage`
- `@portinari/portinari-sync` ==> `@po-ui/ng-sync`

* **interceptors:** altera inicial das chaves dos headers nos interceptors

Antes:
```
const headers = { 'X-Portinari-No-Message': 'true' };
...
const headers = { 'X-Portinari-SCREEN-LOCK': 'true' };
...
const headers = { 'X-Portinari-No-Count-Pending-Requests': 'true' }
```

Depois:
```
const headers = { 'X-PO-No-Message': 'true' };
...
const headers = { 'X-PO-SCREEN-LOCK': 'true' };
...
const headers = { 'X-PO-No-Count-Pending-Requests': 'true' }
```

* **page-detail:** remove o reconhecimento das ações via funções no typescript

O reconhecimento das ações via funções no typescript foi removido,
com isso para utilizar os botões "Voltar", "Editar" e "Remover"
deve-se utilizar as novas propriedades.

Antes:

HTML
```<po-page-detail p-title="Titulo"> </po-page-detail> ```

TS
```
export class ExampleDetail {
  back() { }
}
```

Depois:

HTML
```
<po-page-detail p-title="Titulo" (p-back)="back()">
</po-page-detail>
```

TS
```
export class ExampleDetail {
  back() { }
}
```

* **page-edit:** remove o reconhecimento das ações via funções no typescript

O reconhecimento das ações via funções no typescript foi removido,
com isso para utilizar os botões "Cancelar", "Salvar" e "Salvar e Novo"
deve-se utilizar as novas propriedades.

Antes:

HTML
```<po-page-edit p-title="Titulo"> </po-page-edit > ```

TS
```
export class ExampleEdit {
     save() { }
}
```

Depois:

HTML
```
<po-page-edit p-title="Titulo" (p-save)="save()">
</po-page-edit>
```

TS
```
export class ExampleEdit {
  save() { }
}
```

### Features

* **packages:** atualiza pacotes do projeto com `Angular@9.1.X `([9ac1ea8](https://github.com/po-ui/po-angular/commit/9ac1ea8d052b7e083a540f711f038bb685738092))
* **packages:** atualização do prettier para versão `2.0.2` ([b3a204b](https://github.com/po-ui/po-angular/commit/b3a204b8e2a6fc146e31ab36a83c843371022acf))
* **page-detail:** adiciona propriedades para informar as ações ([7fd1050](https://github.com/po-ui/po-angular/commit/7fd10505504a7b1065942882d5317e7cbe0969c2))
* **page-edit:** adiciona propriedades para informar as ações ([49fb1c3](https://github.com/po-ui/po-angular/commit/49fb1c3ac3eeb59576f96f0e12e66f3d3c214d98))
* **prettier:** inclusão do formatador prettier ([dff1281](https://github.com/po-ui/po-angular/commit/dff1281151d9cec5de6863f6edb9117bd1fab179))
* **schematics:** implementa `ng update` para versão 2 ([ba496d3](https://github.com/po-ui/po-angular/commit/ba496d3bb3265285c57db363331c80b0b3139e8d))
* **sync:** implementa ng update para v2 ([a62ac37](https://github.com/po-ui/po-angular/commit/a62ac372bec4b42ecbbcde8364b1ad70c0c9d8b2))
* **templates:** cria schematics `ng add` e `ng generate` ([86252de](https://github.com/po-ui/po-angular/commit/86252debeaa983af3384f990f92e21068b5e52c2))

### Code Refactoring

* **fields:** remove propriedade `p-focus` ([d3ba2d5](https://github.com/po-ui/po-angular/commit/d3ba2d599d9029504a21bccb8e94a7477f78515b))
* **interceptors:** altera inicial das chaves dos headers ([c64e3d4](https://github.com/po-ui/po-angular/commit/c64e3d49b4d5fba024a988e7de31fa52692a0296))
* **packages:** altera nome dos pacotes ([3fd3255](https://github.com/po-ui/po-angular/commit/3fd3255a5de510e057330973df4da38fc0d79ec4))
* **sync:** deprecia a propriedade `portinari_sync_date` ([83f5d85](https://github.com/po-ui/po-angular/commit/83f5d851e0b8756e684dbee3d7ed153b31fc437a))


### Bug Fixes

* **chart:** corrige erros no console ([a9440b5](https://github.com/po-ui/po-angular/commit/a9440b5c64c7ee13326359e20611ab0ee5572ad6))
* **code-editor:** corrige exibição do editor ([e470b4c](https://github.com/po-ui/po-angular/commit/e470b4c1e897c8769a117fae226b2b9500286186))
* **combo:** passa métodos para OnChanges ([47e7ae1](https://github.com/po-ui/po-angular/commit/47e7ae1b01013713d68435d698dc0b21212e957a))
* **combo:** corrige HTML Injection no `option.label` ([7f19f1b](https://github.com/po-ui/po-angular/commit/7f19f1bd763464f2b1b58e5372833bd8d95296a3))
* **datepicker-range:** corrige erro ao mudar valor ([641b8b6](https://github.com/po-ui/po-angular/commit/641b8b691838aca769c133ebef93e520f0fda308))
* **page-blocked-user:** corrige colunas de contatos ([a1516fd](https://github.com/po-ui/po-angular/commit/a1516fd609790b8957260d96e871e22efa964d11))
* **page-dynamic-table:** corrige lentidão ([55201c3](https://github.com/po-ui/po-angular/commit/55201c3fb419414666870bdfe758bc2464ad5a20)), closes [#260](https://github.com/po-ui/po-angular/issues/260)
* **page-dynamic-detail:** corrige ação `back` com string ([5411472](https://github.com/po-ui/po-angular/commit/54114729e6b6b0dff75941e378b3e0557d2935eb))
* **page-dynamic-search:** corrige erro ao utilizar o filtro ([b2d9bf9](https://github.com/po-ui/po-angular/commit/b2d9bf92e6c0b916845e8e65318c652ca8d44819))
* **page-job-scheduler:** corrige manipulação incorreta da recorrência ([73021dd](https://github.com/po-ui/po-angular/commit/73021dd08c5cd1b5ffc7ad4eee2d5bc13e76cb4b))
* **page-list:** corrige erro ao utilizar o filtro ([3051b27](https://github.com/po-ui/po-angular/commit/3051b2723f632bb9eae1aad24da619b18ee7704c))
* **schematics:** altera todas ocorrencias encontradas no update ([e0dcf22](https://github.com/po-ui/po-angular/commit/e0dcf22b2437627b653e9170f0d2ea6ae595e73f))
* **slide:** passa métodos para OnChanges ([7684812](https://github.com/po-ui/po-angular/commit/76848123a725d748e4f4527dae1be94048058411))
* **table:** corrige erro ao renderizar a tabela com container ([7e57e14](https://github.com/po-ui/po-angular/commit/7e57e14ca2457ca4829a6868e02df2defc4afaf5))
* **table:** corrige erro ao utilizar o `p-height` ([3263df3](https://github.com/po-ui/po-angular/commit/3263df3d6a441b383e4a7eee721ef68a68bb4e53))
* **table:** corrige exibição das seleções únicas ([12fa03e](https://github.com/po-ui/po-angular/commit/12fa03ed3eda76fc4a62437e89236f1a80fb5966))

### Documentation

* **code-editor:** correção caminho assets ([86f6117](https://github.com/po-ui/po-angular/commit/86f6117593db773cd148e2b2c251d3c703ec4c30))
* **contributing:** remove menção a branch em fork ([4b82313](https://github.com/po-ui/po-angular/commit/4b82313c8c4f4a470265567e5fc1d315b1962470))
* **docs:** informa a versão que as propriedades serão depreciadas no futuro ([9204b1c](https://github.com/po-ui/po-angular/commit/9204b1cf6998ae03260ce4cf2a4063f706cbaa75))
* **getting-started:** atualiza para a nova versão ([dfe0c91](https://github.com/po-ui/po-angular/commit/dfe0c91f890d2f27439979225cf18720a6cc89a4))
* **migration:** atualiza documento com @po-ui/ng-sync ([889a4b5](https://github.com/po-ui/po-angular/commit/889a4b5fe5d3e511e853ed3419bb466674a3bc46))
* **migration:** adiciona guia de migração para versão 2 ([bbdbb9b](https://github.com/po-ui/po-angular/commit/bbdbb9b943c7c79d4fbcc7605a2d694711aca350))
* **migration-thf:** atualiza para a nova versão ([4a4ec0b](https://github.com/po-ui/po-angular/commit/4a4ec0b1830220260265c04ede3ce74efee9b0d3))
* **packages:** adiciona README.md na distribuição dos pacotes ([98036ae](https://github.com/po-ui/po-angular/commit/98036aed783c42c92fd2485ebb56cab3ea6a2e6b))
* **page-dynamic-detail:** atualização serviço do sample ([419f5b4](https://github.com/po-ui/po-angular/commit/419f5b499cc7934602d65c9a39d68354da5ba7fe))
* **page-dynamic-edit:** atualização serviço do sample ([ebb1a8a](https://github.com/po-ui/po-angular/commit/ebb1a8ad859ca272812bd5854e37d385b4903d75))
* **page-dynamic-table:** atualização serviço do sample ([b682c2f](https://github.com/po-ui/po-angular/commit/b682c2f675f36379bd11d6920b3b1986812248bc))
* **select:** atualização serviço do sample ([df3cbc6](https://github.com/po-ui/po-angular/commit/df3cbc6d604c15092b8aef54c5ea1b7e1c36ed62))
* **sync-getting-started:** atualiza para a nova versão ([7705327](https://github.com/po-ui/po-angular/commit/7705327d57aac7f976cfcfd56c8b2ec519ab5342))
* **sync-getting-started:** atualiza versão @ionic/angular ([efcb8fa](https://github.com/po-ui/po-angular/commit/efcb8fa8c95d2b3a90974e313160ed9cb33a701e))

## [1.28.0](https://github.com/po-ui/po-angular/compare/v1.27.1...v1.28.0) (2020-03-06)


### Build System

* configura Travis para validação dos commits com commitlint ([11a374b](https://github.com/po-ui/po-angular/commit/11a374b))


### Features

* **assets:** cria link press kit no portal ([5acf6dd](https://github.com/po-ui/po-angular/commit/5acf6dd))
* **assets:** criada pasta assets com logos do PO UI ([72ec294](https://github.com/po-ui/po-angular/commit/72ec294))
* **page-dynamic-detail:** adiciona propriedade `serviceMetadataApi` ([c0ccb38](https://github.com/po-ui/po-angular/commit/c0ccb38))
* **page-dynamic-detail:** implementa a propriedade `p-load` e `serviceLoadApi` ([43cd0e1](https://github.com/po-ui/po-angular/commit/43cd0e1))
* **page-dynamic-edit:** adiciona propriedade `p-load` e `serviceLoadApi` ([083a728](https://github.com/po-ui/po-angular/commit/083a728))
* **page-dynamic-table:** adiciona propriedade `serviceLoadApi` ([cd1fc89](https://github.com/po-ui/po-angular/commit/cd1fc89))
* **stepper:** implementa tratamento de `catchError` ao `canActiveNextStep` ([132a568](https://github.com/po-ui/po-angular/commit/132a568))


### Tests

* **http-interceptor-detail:** utiliza literais de tradução em ingles ([d708f7b](https://github.com/po-ui/po-angular/commit/d708f7b))


### Documentation

* **code-editor-register:** corrige objeto de exemplo customEditor ([50efa36](https://github.com/po-ui/po-angular/commit/50efa36))

* **page-job-scheduler:** atualiza a documentação dos endpoints ([2d3fa64](https://github.com/po-ui/po-angular/commit/2d3fa64))

* **api:** remove parâmetro `filter` ([79017a9](https://github.com/po-ui/po-angular/commit/79017a9))



## [1.27.1](https://github.com/po-ui/po-angular/compare/v1.27.0...v1.27.1) (2020-02-28)


### Bug Fixes

* **page-default:** corrige abertura de URL externa nos botões de ações ([879877f](https://github.com/po-ui/po-angular/commit/879877f))
* **page-list:** corrige abertura de URL externa nos botões de ações ([d952c38](https://github.com/po-ui/po-angular/commit/d952c38))
* **page-list:** corrige a literal "Busca Avançada" em russo ([9a8e1fb](https://github.com/po-ui/po-angular/commit/9a8e1fb))
* **table:** corrige erro no console do IE/EDGE ([88f8b7a](https://github.com/po-ui/po-angular/commit/88f8b7a))


### Documentation

* **getting-started:** melhoria na documentação de primeiros passos ([f5c3120](https://github.com/po-ui/po-angular/commit/f5c3120))
* **readme:** melhoria na documentação dos primeiros passos ([1b7746b](https://github.com/po-ui/po-angular/commit/1b7746b))



## [1.27.0](https://github.com/po-ui/po-angular/compare/v1.26.0...v1.27.0) (2020-02-21)


### Bug Fixes

* **page-dynamic-search:** altera nome de interface `PoPageDynamicOptions` para `PoPageDynamicSearchOptions` ([263fdae](https://github.com/po-ui/po-angular/commit/263fdae))


### Features

* **page-dynamic-table:** adiciona a propriedade `serviceMetadataApi` ([b27501a](https://github.com/po-ui/po-angular/commit/b27501a))
* **page-dynamic-table:** adiciona a propriedade `p-load` ([1f5cfc4](https://github.com/po-ui/po-angular/commit/1f5cfc4))


### Documentation

* **http-interceptor:** melhora a documentação do funcionamento ([5aba713](https://github.com/po-ui/po-angular/commit/5aba713))
* **api:** adiciona documento guia de implementão de API ([a5a9c35](https://github.com/po-ui/po-angular/commit/a5a9c35))


## [1.26.0](https://github.com/po-ui/po-angular/compare/v1.25.0...v1.26.0) (2020-02-14)


### Bug Fixes

* **dynamic-view:** corrige impressão da página ([72f3544](https://github.com/po-ui/po-angular/commit/72f3544)), closes [#258](https://github.com/po-ui/po-angular/issues/258)
* **page-login:** ajusta quebra de layout no popover no idioma russo ([827cad4](https://github.com/po-ui/po-angular/commit/827cad4))
* **tooltip:** corrige o compartilhamento do serviço de posição ([cfc2b7a](https://github.com/po-ui/po-angular/commit/cfc2b7a))
* **tooltip:** esconde os múltiplos tooltips quando realizar mouseleave ([7e3d6bd](https://github.com/po-ui/po-angular/commit/7e3d6bd))


### Features

* **page-dynamic-edit:** adiciona propriedade `serviceMetadataApi` ([246ef13](https://github.com/po-ui/po-angular/commit/246ef13))
* **stepper:** permite próximo passo assíncrono ([095ce4f](https://github.com/po-ui/po-angular/commit/095ce4f)), closes [#171](https://github.com/po-ui/po-angular/issues/171)

### Documentation

* **readme:** adiciona twitter badge ([78726f3](https://github.com/po-ui/po-angular/commit/78726f3))
* **how-to-document:** adiciona documento de guia para documentação ([19455c5](https://github.com/po-ui/po-angular/commit/19455c5))
* **code-of-conduct:** adiciona documento de código de conduta ([b46d6e1](https://github.com/po-ui/po-angular/commit/b46d6e1))
* **style-guide:** adiciona documento de boas práticas ([4f57588](https://github.com/po-ui/po-angular/commit/4f57588))
* **page-login:** atualiza exemplos da documentação ([4497e83](https://github.com/po-ui/po-angular/commit/4497e83))

## [1.25.0](https://github.com/po-ui/po-angular/compare/v1.24.0...v1.25.0) (2020-02-07)


### Bug Fixes

* **decimal:** corrige falha no arredondamento dos decimais ([08f2382](https://github.com/po-ui/po-angular/commit/08f2382))


### Features

* **page-dynamic-search:** adiciona a propriedade `p-literals` ([ec298f9](https://github.com/po-ui/po-angular/commit/ec298f9))
* **page-dynamic-search:** implementa a propriedade `p-load` ([36160f2](https://github.com/po-ui/po-angular/commit/36160f2))

### Documentation

* **sync:** atualização das versões do tutorial ([acf5afb](https://github.com/po-ui/po-angular/commit/acf5afb))
* **loading-overlay:** documenta como utilizar `p-screen-lock="false"` ([65dedd7](https://github.com/po-ui/po-angular/commit/65dedd7))

## [1.24.0](https://github.com/po-ui/po-angular/compare/v1.23.0...v1.24.0) (2020-01-24)


### Documentation

* **multiselect:** corrige mutabilidade no sample labs ([01e6576](https://github.com/po-ui/po-angular/commit/01e6576))


### Features

* **dynamic-form:** adiciona a propriedade `PoDynamicFormField.optional` ([f54cdc1](https://github.com/po-ui/po-angular/commit/f54cdc1))
* **dynamic-form:** implementa a propriedade `PoDynamicFormField.errorMessage` ([1467cae](https://github.com/po-ui/po-angular/commit/1467cae))
* **field:** cria nova propriedade `p-auto-focus` e deprecia a propriedade `p-focus` ([e9e2eac](https://github.com/po-ui/po-angular/commit/e9e2eac))

Componentes atualizados:
* checkbox
* datepicker
* datepicker-range
* decimal
* email
* input
* lookup
* login
* number
* multiselect
* password
* textarea
* upload
* url
* richtext

Antes:
```
<po-input
  name="input"
  p-focus
  p-label="PO Input">
</po-input>
```
Agora:
```
<po-input
  name="input"
  p-auto-focus
  p-label="PO Input">
</po-input>
```




## [1.23.0](https://github.com/po-ui/po-angular/compare/v1.22.2...v1.23.0) (2020-01-17)


### Bug Fixes

* **page-dynamic-search:** corrige disclaimer com label undefined ([0cd6f1d](https://github.com/po-ui/po-angular/commit/0cd6f1d))
* **page-dynamic-search:** corrige disclaimers da busca avançada ([f56bfed](https://github.com/po-ui/po-angular/commit/f56bfed))


### Features

* **combo:** permite utilizar `p-filter-params` nas requisições ([faf2505](https://github.com/po-ui/po-angular/commit/faf2505))
* **dynamic-form:** nova propriedade `params` ([9c0aed5](https://github.com/po-ui/po-angular/commit/9c0aed5))
* **dynamic-form:** inclui novos `fields` na propriedade `p-auto-focus` ([f7fb47c](https://github.com/po-ui/po-angular/commit/f7fb47c))
* **combo:** implementa a propriedade `p-auto-focus` ([72c4f35](https://github.com/po-ui/po-angular/commit/72c4f35))
* **checkbox-group:** implementa a propriedade `p-auto-focus` ([497fee0](https://github.com/po-ui/po-angular/commit/497fee0))
* **radio-group:** implementa a propriedade `p-auto-focus` ([52caaf2](https://github.com/po-ui/po-angular/commit/52caaf2))
* **select:** implementa a propriedade `p-auto-focus` ([83b157b](https://github.com/po-ui/po-angular/commit/83b157b))
* **switch:** implementa a propriedade `p-auto-focus` ([d4c4f8b](https://github.com/po-ui/po-angular/commit/d4c4f8b))



### [1.22.2](https://github.com/po-ui/po-angular/compare/v1.22.1...v1.22.2) (2020-01-10)


### Code Refactoring

* **table:** propriedade `p-selectable` substitui a propriedade `p-checkbox` ([9cdd3d4](https://github.com/po-ui/po-angular/commit/9cdd3d4))


### [1.22.1](https://github.com/po-ui/po-angular/compare/v1.22.0...v1.22.1) (2020-01-06)


### Performance

* **divider:**: adiciona ChangeDetectionStrategy.OnPush ([4b8f3ce](https://github.com/po-ui/po-angular/commit/4b8f3ce))

* **table:**  implementa alguns itens de performance ([30ac592](https://github.com/po-ui/po-angular/commit/30ac592))

* **tag:** adiciona ChangeDetectionStrategy.OnPush ([2fe04cf](https://github.com/po-ui/po-angular/commit/2fe04cf))


## [1.22.0](https://github.com/po-ui/po-angular/compare/v1.21.0...v1.22.0) (2019-12-27)


### Features

* **http-interceptor:** permite a exibição de múltiplas mensagens do backend e depreciado o parâmetro `X-Portinari-No-Error` ([b7505dc](https://github.com/po-ui/po-angular/commit/b7505dc))



## [1.21.0](https://github.com/po-ui/po-angular/compare/v1.20.0...v1.21.0) (2019-12-23)


### Bug Fixes

* **input:** corrige o *bug* ao colar um texto com o *mouse* no input ([0b48421](https://github.com/po-ui/po-angular/commit/0b48421)), closes [#146](https://github.com/po-ui/po-angular/issues/146)
* **lookup:** corrige comportamento focal na tabulação do html ([4e2432b](https://github.com/po-ui/po-angular/commit/4e2432b))
* **multiselect:** corrige disparo do evento de *change* na inicialização ([d1b7124](https://github.com/po-ui/po-angular/commit/d1b7124))


### Features

* **dynamic-form:** adiciona métodos para inicialização ([d68ecef](https://github.com/po-ui/po-angular/commit/d68ecef))
* **table:** adiciona eventos e métodos para colapsar e expandir ([e632fbc](https://github.com/po-ui/po-angular/commit/e632fbc))



## [1.20.0](https://github.com/po-ui/po-angular/compare/v1.19.0...v1.20.0) (2019-12-13)


### Bug Fixes

* **table:** corrige colspan quando *detail* estiver expandido ([0ef53d7](https://github.com/po-ui/po-angular/commit/0ef53d7))


### Features

* **combo:** permite agrupamento dos itens ([a851fe2](https://github.com/po-ui/po-angular/commit/a851fe2))
* **dynamic-form:** adiciona métodos para validação dos campos ([941cfdb](https://github.com/po-ui/po-angular/commit/941cfdb))
* **dynamic-view:** permite executar uma função durante a inicialização ([2791236](https://github.com/po-ui/po-angular/commit/2791236))



## [1.19.0](https://github.com/po-ui/po-angular/compare/v1.18.0...v1.19.0) (2019-12-06)


### Build System

* **tsconfig:** altera annotateForClosureCompiler para false ([6a861e9](https://github.com/po-ui/po-angular/commit/6a861e9))


### Features

* **dynamic-form:** permite atribuir foco nos campos ([4bdab45](https://github.com/po-ui/po-angular/commit/4bdab45))
* **info:** possibilita transformar o valor em um *link* ([99c2eee](https://github.com/po-ui/po-angular/commit/99c2eee))



## [1.18.0](https://github.com/po-ui/po-angular/compare/v1.17.0...v1.18.0) (2019-11-29)


### Bug Fixes

* **grid:** remove arquivos css ([137c96e](https://github.com/po-ui/po-angular/commit/137c96e))


### Features

* **checkbox:** novo componente ([bed9970](https://github.com/po-ui/po-angular/commit/bed9970))
* **rich-text:** permite que o usuário edite um link adicionado ([a4f4970](https://github.com/po-ui/po-angular/commit/a4f4970))
* **tree-view:** adiciona a opção de seleção de item ([3033b40](https://github.com/po-ui/po-angular/commit/3033b40))



## [1.17.0](https://github.com/po-ui/po-angular/compare/v1.16.0...v1.17.0) (2019-11-25)


### Bug Fixes

* **table:** corrige exibição dos ícones de acordo com o valor da coluna ([aad0013](https://github.com/po-ui/po-angular/commit/aad0013))


### Features

* **datepicker:** permite definir formato de data ([7477b6d](https://github.com/po-ui/po-angular/commit/7477b6d))



## [1.16.0](https://github.com/po-ui/po-angular/compare/v1.15.0...v1.16.0) (2019-11-18)


### Features

* **chart:** adiciona gráfico do tipo gauge ([a6ffb69](https://github.com/po-ui/po-angular/commit/a6ffb69))
* **tree-view:** novo componente ([5ee70df](https://github.com/po-ui/po-angular/commit/5ee70df))



## [1.15.0](https://github.com/po-ui/po-angular/compare/v1.14.0...v1.15.0) (2019-11-08)


### Bug Fixes

* **page-job-scheduler:** corrige altura do container ([a8aaae8](https://github.com/po-ui/po-angular/commit/a8aaae8))


### Features

* **button:** implementa ChangeDetectionStrategy.OnPush ([91b3189](https://github.com/po-ui/po-angular/commit/91b3189))
* **combo:** permite customizar a lista de opções ([b0afdf9](https://github.com/po-ui/po-angular/commit/b0afdf9))



## [1.14.0](https://github.com/po-ui/po-angular/compare/v1.13.1...v1.14.0) (2019-11-01)


### Features

* **popover:** permite informar o target dinamicamente ([3c0ff80](https://github.com/po-ui/po-angular/commit/3c0ff80))
* **table:** adiciona gerenciador de colunas ([35d1157](https://github.com/po-ui/po-angular/commit/35d1157))



### [1.13.1](https://github.com/po-ui/po-angular/compare/v1.13.0...v1.13.1) (2019-10-25)


### Bug Fixes

* **chart:** corrige animação em loop em series com valores zerados ([5fedcd5](https://github.com/po-ui/po-angular/commit/5fedcd5))
* **url:** corrige validação de links que contenham caracteres maiúsculos ([3b45ccb](https://github.com/po-ui/po-angular/commit/3b45ccb))



## [1.13.0](https://github.com/po-ui/po-angular/compare/v1.12.0...v1.13.0) (2019-10-18)


### Bug Fixes

* **page-login:** corrige literais customizadas ao trocar de idioma ([7538c6b](https://github.com/po-ui/po-angular/commit/7538c6b))


### Code Refactoring

* **table:** melhoria na componentização do componente interno `po-table-column-icon` ([98009bd](https://github.com/po-ui/po-angular/commit/98009bd))


### Features

* **dynamic-view:** permite definir cores e ícones para o tipo tag ([95eca9d](https://github.com/po-ui/po-angular/commit/95eca9d))



## [1.12.0](https://github.com/po-ui/po-angular/compare/v1.11.0...v1.12.0) (2019-10-11)


### Bug Fixes

* **page-dynamic-edit:** alterado para `{ static: false}` no ViewChild do PoDynamicFormComponent ([b9cf19b](https://github.com/po-ui/po-angular/commit/b9cf19b))


### Features

* **rich-text:** permite inclusão de links ([238385b](https://github.com/po-ui/po-angular/commit/238385b))
* **tag:** adiciona a propriedade `p-inverse` que permite inversão de cores ([338dfd0](https://github.com/po-ui/po-angular/commit/338dfd0))



## [1.11.0](https://github.com/po-ui/po-angular/compare/v1.10.0...v1.11.0) (2019-10-04)


### Bug Fixes

* **dynamic-form:** `name` não estava sendo repassado corretamente ao componente `po-lookup` ([f924060](https://github.com/po-ui/po-angular/commit/f924060))
* **readme:** fixada a versão do angular-cli@8.0.0 ([8a95f2e](https://github.com/po-ui/po-angular/commit/8a95f2e))
* **table:** utiliza ordenação local mesmo utilizando o evento `p-sort-by` ([1cacc4d](https://github.com/po-ui/po-angular/commit/1cacc4d))


### Features

* **accordion:** novo componente ([ca05d1b](https://github.com/po-ui/po-angular/commit/ca05d1b))
* **lookup:** inclui coluna de ordenação na chamada do serviço ([1cacc4d](https://github.com/po-ui/po-angular/commit/1cacc4d))
* **notification:** permite alterar tempo de duração da notificação através da propriedade `PoNotification.duration` ([23eb81a](https://github.com/po-ui/po-angular/commit/23eb81a))
* **page-dynamic-table:** inclui coluna de ordenação na chamada do serviço([a9718f6](https://github.com/po-ui/po-angular/commit/a9718f6))
* **rich-text:** permite inclusão de imagem ([303bf04](https://github.com/po-ui/po-angular/commit/303bf04))
* **storage:** adiciona `po-loki-driver` no storage ([0cf3222](https://github.com/po-ui/po-angular/commit/0cf3222))
* **tag:** permite o uso da paleta de cores e ícones através das propriedade `p-color`e `p-icon` ([13587a4](https://github.com/po-ui/po-angular/commit/13587a4))
* **ui:** adiciona suporte para o idioma russo nos componentes: ([d5ae905](https://github.com/po-ui/po-angular/commit/d5ae905))
  - Componentes do pacote `@portinari/portinari-templates`:
    - PoModalPasswordRecovery;
    - PoPageBlockedUser;
    - PoPageChangePassword;

  - Componentes e seviço do pacote `@portinari/portinari-ui`:
    - PoCombo;
    - PoDatePickerRange;
    - PoLookup;
    - PoMultiselect;
    - PoUpload;
    - PoListView;
    - PoLoadingOverlay;
    - PoNavbar;
    - PoPageDetail;
    - PoPageEdit;
    - PoPageList;
    - PoTable;
    - PoDialog;

## [1.10.0](https://github.com/po-ui/po-angular/compare/v1.9.0...v1.10.0) (2019-09-27)


### Bug Fixes

* **page-login:** corrige erro ao usar `title` e `loginHint` com `undefined` ([20a36f9](https://github.com/po-ui/po-angular/commit/20a36f9))
* **toolbar:** corrige o funcionamento sem o `p-profile` ([c26f85a](https://github.com/po-ui/po-angular/commit/c26f85a))


### Features

* **upload:** adiciona propriedade `p-directory`, possibilitando envio de pastas ([6e6de71](https://github.com/po-ui/po-angular/commit/6e6de71))



## [1.9.0](https://github.com/po-ui/po-angular/compare/v1.8.1...v1.9.0) (2019-09-20)


### Features

* **chart:** adiciona gráfico do tipo donut ([f4403cc](https://github.com/po-ui/po-angular/commit/f4403cc))



### [1.8.1](https://github.com/po-ui/po-angular/compare/v1.8.0...v1.8.1) (2019-09-13)


### Bug Fixes

* **checkbox-group:** corrige texto sobreposto quando há quebra de linha com textos grandes. ([a04f569](https://github.com/po-ui/po-angular/commit/a04f569))
* **checkbox-group:** corrige inconsistência de uso no Edge e IE ([8319b3c](https://github.com/po-ui/po-angular/commit/8319b3c))
* **table:** remove scroll duplo do eixo y no IE ao utilizá-lo dentro do lookup ([d09e58d](https://github.com/po-ui/po-style/commit/d09e58d))


## [1.8.0](https://github.com/po-ui/po-angular/compare/v1.7.0...v1.8.0) (2019-09-06)


### Bug Fixes

* **combo:** corrige links quebrados dos exemplos de heróis ([18b9539](https://github.com/po-ui/po-angular/commit/18b9539))
* **multiselect:** corrige comportamento do componente no IE, que ao informar valores grandes na propriedade `p-options`
não abria a lista supensa ([d82a6dc](https://github.com/po-ui/po-angular/commit/d82a6dc))


### Features

* **button:** implementa o método `focus` que habilita o foco no componente ([71ccfc8](https://github.com/po-ui/po-angular/commit/71ccfc8))
* **fields:** implementa o método `focus` que habilita o foco nos componentes: ([015f617](https://github.com/po-ui/po-angular/commit/015f617))
  - Checkbox Group
  - Combo
  - Datepicker
  - Datepicker Range
  - Decimal
  - Email
  - Input
  - Login
  - Lookup
  - Multiselect
  - Number
  - Password
  - Radio Group
  - Rich Text
  - Select
  - Switch
  - Textarea
  - Upload
  - Url

* **progress:** adiciona evento o `p-retry` que habilita um ícone de tentar novamente ([c06e7c9](https://github.com/po-ui/po-angular/commit/c06e7c9))
* **rich-text:** possibilita que usuário mude a cor do texto ([3e11fe7](https://github.com/po-ui/po-angular/commit/3e11fe7))
* **upload:** utiliza o componente `po-progress` como barra de progresso e deprecia as propriedades: `cancel`, `deleteFile` e `tryAgain` da interface `PoUploadLiterals` ([9593412](https://github.com/po-ui/po-angular/commit/9593412))



## [1.7.0](https://github.com/po-ui/po-angular/compare/v1.6.0...v1.7.0) (2019-08-30)


### Features

* **fields:** implementa a propriedade `no-autocomplete` nos campos de entrada ([881d7b1](https://github.com/po-ui/po-angular/commit/881d7b1))
* **rich-text:** adiciona eventos de mudança de valores ([1b7444c](https://github.com/po-ui/po-angular/commit/1b7444c))
* **table:** adiciona evento para ordenação de colunas ([4dbd51a](https://github.com/po-ui/po-angular/commit/4dbd51a))



## [1.6.0](https://github.com/po-ui/po-angular/compare/v1.5.0...v1.6.0) (2019-08-23)


### Bug Fixes

* **datepicker:** corrige foco no campo após selecionar data no mobile ([fbb61b8](https://github.com/po-ui/po-angular/commit/fbb61b8))
* **lint:** corrige a falha no lint do projeto ([4ee6672](https://github.com/po-ui/po-angular/commit/4ee6672))


### Features

* **upload:** exibe restrições de arquivos ([fccbb10](https://github.com/po-ui/po-angular/commit/fccbb10))


### Tests

* **navbar:** corrige a falha no teste do método `validateMenuLogo` ([6f9d767](https://github.com/po-ui/po-angular/commit/6f9d767))



## [1.5.0](https://github.com/po-ui/po-angular/compare/v1.4.0...v1.5.0) (2019-08-16)

### Bug Fixes

* **menu:** aplica largura de 100% na area destinada ao menu-header-template ([23607f9](https://github.com/po-ui/po-style/commit/23607f9))

### Features

* **page-list:** traduz "busca avançada" com a linguagem utilizada no I18n ([eee5463](https://github.com/po-ui/po-angular/commit/eee5463))
* **tabs:** habilita scroll horizontal das tabs em dispositivos moveis ([30ed4ad](https://github.com/po-ui/po-angular/commit/30ed4ad))



## [1.4.0](https://github.com/po-ui/po-angular/compare/v1.3.1...v1.4.0) (2019-08-09)


### Bug Fixes

* **datepicker:** corrige disparo do p-change ([9cbe283](https://github.com/po-ui/po-angular/commit/9cbe283))
* **decimal:** impede a digitação de valores inválidos ([d8d2568](https://github.com/po-ui/po-angular/commit/d8d2568))
* **po-app:** possibilita a execução do projeto app localmente no IE ([c9baac4](https://github.com/po-ui/po-angular/commit/c9baac4))


### Features

* **progress:** cria o componente po-progress ([c3884bf](https://github.com/po-ui/po-angular/commit/c3884bf))



### [1.3.1](https://github.com/po-ui/po-angular/compare/v1.3.0...v1.3.1) (2019-08-02)


### Bug Fixes

* **build:** corrige erros de compilação com --prod ([9081b4d](https://github.com/po-ui/po-angular/commit/9081b4d))
* **samples:** altera o caminho dos serviços utilizados nos samples ([e8618c7](https://github.com/po-ui/po-angular/commit/e8618c7))



## [1.3.0](https://github.com/po-ui/po-angular/compare/v1.2.0...v1.3.0) (2019-07-26)


### Bug Fixes

* **app:** corrige os erros ao utilizar os samples ([1345cfb](https://github.com/po-ui/po-angular/commit/1345cfb))
* **modal:** corrige fechamento da modal ao selecionar opção no combo ([a5ebc3b](https://github.com/po-ui/po-angular/commit/a5ebc3b))
* **table:** corrige sobreposição do popup em dispositivos mobile iOS ([cf6764b](https://github.com/po-ui/po-angular/commit/cf6764b))


### Features

* **upload:** permite que o componente aceite drag and drop ([ef47ca8](https://github.com/po-ui/po-angular/commit/ef47ca8))



## [1.2.0](https://github.com/po-ui/po-angular/compare/v1.1.1...v1.2.0) (2019-07-19)


### Bug Fixes

* **loading:** trata o ícone de carregamento para conexões 3g ([ea3ba0a](https://github.com/po-ui/po-angular/commit/ea3ba0a))
* **table:** corrige a exibição do botão de visualizar legenda ([535a1af](https://github.com/po-ui/po-angular/commit/535a1af))


### Features

* **navbar:** remove a logo do menu utilizado com navbar ([6771395](https://github.com/po-ui/po-angular/commit/6771395))


### Tests

* **page-blocked-user-contacts:** remove o x do describe ([2ad40b7](https://github.com/po-ui/po-angular/commit/2ad40b7))



### [1.1.1](https://github.com/po-ui/po-angular/compare/v1.1.0...v1.1.1) (2019-07-12)


### Bug Fixes

* **lookup:** corrige ordenação das tabelas ([ee62bde](https://github.com/po-ui/po-angular/commit/ee62bde))
* **lookup:** corrige descrição dos registros ([ca9b4b4](https://github.com/po-ui/po-angular/commit/ca9b4b4))
* **sync:** corrige importação do thf-schema ([6e945ae](https://github.com/po-ui/po-angular/commit/6e945ae))

### Tests

* **navbar:** adiciona testes unitários ao componente ([4708a87](https://github.com/po-ui/po-angular/commit/4708a87))
* **rich-text:** adiciona testes unitários no componente ([89b6e44](https://github.com/po-ui/po-angular/commit/89b6e44))


## 1.1.0 (2019-07-05)


### Bug Fixes

* **po-language:** configuração do providedIn ([472464f](https://github.com/po-ui/po-angular/commit/472464f))
* **select:** corrigido scroll dos itens para quando houver valor atribuído no ngModel ([84da5f4](https://github.com/po-ui/po-angular/commit/84da5f4))
* **sync:** ajustes nas importações ([c5d58ee](https://github.com/po-ui/po-angular/commit/c5d58ee))


### Build System

* adiciona lint para os commits e cria tarefa de release ([f864873](https://github.com/po-ui/po-angular/commit/f864873))


### Features

* **page-login:** opção de tradução para o idioma russo ([00c93b8](https://github.com/po-ui/po-angular/commit/00c93b8))
