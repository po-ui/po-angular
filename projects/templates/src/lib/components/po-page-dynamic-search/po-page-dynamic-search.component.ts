import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  OnChanges,
  OnDestroy,
  OnInit,
  SimpleChanges,
  ViewChild,
  inject,
  ChangeDetectionStrategy
} from '@angular/core';

import {
  PoComboOption,
  PoDisclaimerGroup,
  PoDisclaimerGroupRemoveAction,
  PoDynamicFieldType,
  PoDynamicFormField,
  PoLanguageService,
  PoPageFilter,
  PoPageListComponent,
  poLocaleDefault
} from '@po-ui/ng-components';
import { Observable, Subscription } from 'rxjs';

import { PoPageCustomizationService } from '../../services/po-page-customization/po-page-customization.service';
import { addZero, capitalizeFirstLetter, formatYear, getBrowserLanguage } from '../../utils/util';

import { PoPageDynamicOptionsSchema } from '../../services';
import { PoPageDynamicSearchFilters } from './interfaces/po-page-dynamic-search-filters.interface';
import { PoPageDynamicSearchOptions } from './interfaces/po-page-dynamic-search-options.interface';
import { PoAdvancedFilterComponent } from './po-advanced-filter/po-advanced-filter.component';
import {
  PoPageDynamicSearchBaseComponent,
  poPageDynamicSearchLiteralsDefault
} from './po-page-dynamic-search-base.component';

type UrlOrPoCustomizationFunction = string | (() => PoPageDynamicSearchOptions);

/**
 * @docsExtends PoPageDynamicSearchBaseComponent
 *
 * @example
 *
 * <example name="po-page-dynamic-search-basic" title="PO Page Dynamic Search Basic">
 *  <file name="sample-po-page-dynamic-search-basic/sample-po-page-dynamic-search-basic.component.html"> </file>
 *  <file name="sample-po-page-dynamic-search-basic/sample-po-page-dynamic-search-basic.component.ts"> </file>
 * </example>
 *
 * <example name="po-page-dynamic-search-hiring-processes" title="PO Page Dynamic Search - Hiring processes">
 *  <file name="sample-po-page-dynamic-search-hiring-processes/sample-po-page-dynamic-search-hiring-processes.component.html"> </file>
 *  <file name="sample-po-page-dynamic-search-hiring-processes/sample-po-page-dynamic-search-hiring-processes.component.ts"> </file>
 *  <file name="sample-po-page-dynamic-search-hiring-processes/sample-po-page-dynamic-search-hiring-processes.service.ts"> </file>
 * </example>
 *
 * @docsCategory dynamic
 */
@Component({
  selector: 'po-page-dynamic-search',
  templateUrl: './po-page-dynamic-search.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class PoPageDynamicSearchComponent
  extends PoPageDynamicSearchBaseComponent
  implements OnInit, OnDestroy, AfterViewInit, OnChanges
{
  private readonly languageService: PoLanguageService;
  private readonly poPageCustomizationService = inject(PoPageCustomizationService);
  private readonly changeDetector = inject(ChangeDetectorRef);

  @ViewChild(PoAdvancedFilterComponent, { static: true }) poAdvancedFilter: PoAdvancedFilterComponent;
  @ViewChild(PoPageListComponent, { static: true }) poPageList: PoPageListComponent;

  private loadSubscription: Subscription;

  private readonly _disclaimerGroup: PoDisclaimerGroup = {
    remove: this.onRemoveDisclaimer.bind(this),
    removeAll: this.onRemoveAllDisclaimers.bind(this),
    disclaimers: [],
    title: this.literals.disclaimerGroupTitle,
    hideRemoveAll: this.hideRemoveAllDisclaimer
  };

  private readonly _filterSettings: PoPageFilter = {
    action: this.onAction.bind(this),
    advancedAction: this.onAdvancedAction.bind(this),
    placeholder: this.literals.searchPlaceholder,
    width: this.quickSearchWidth
  };

  constructor() {
    const languageService = inject(PoLanguageService);

    super(languageService);

    this.languageService = languageService;
  }

  get disclaimerGroup() {
    return Object.assign({}, this._disclaimerGroup, {
      title: this.literals.disclaimerGroupTitle,
      hideRemoveAll: this.hideRemoveAllDisclaimer
    });
  }

  get filterSettings() {
    const thereAreValidFilters =
      this.filters.length > 0 && this.filters.some(filter => filter.visible === true || filter.visible === undefined);
    this._filterSettings.advancedAction = thereAreValidFilters ? this.onAdvancedAction.bind(this) : undefined;

    return Object.assign({}, this._filterSettings, {
      placeholder: this.literals.searchPlaceholder,
      width: this.quickSearchWidth
    });
  }

  ngOnInit() {
    this.setAdvancedFilterLiterals(this.literals);
    if (this.onLoad) {
      this.loadOptionsOnInitialize(this.onLoad);
    }
    //coloca o disclaimer inicial caso envie p-quick-search-value
    if (this.quickSearchValue) {
      this.onAction(this.quickSearchValue, true);
    }
  }

  ngOnDestroy() {
    if (this.loadSubscription) {
      this.loadSubscription.unsubscribe();
    }
  }

  ngAfterViewInit(): void {
    if (this.stringify(this.filters) !== this.stringify(this.previousFilters)) {
      this.onChangeFilters(this.filters);

      this.previousFilters = [...this.filters];
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    const visibleFixedFilters = changes.visibleFixedFilters;

    if (
      visibleFixedFilters &&
      visibleFixedFilters.currentValue !== visibleFixedFilters.previousValue &&
      this.filters.some(filter => filter.fixed)
    ) {
      this.onChangeFilters(this.filters);
      this.previousFilters = [...this.filters];
      return;
    }

    if (changes.filters && this.stringify(this.filters) !== this.stringify(this.previousFilters)) {
      this.onChangeFilters(this.filters);
      this.previousFilters = [...this.filters];
    }
  }

  onChangeFilters(filters: Array<PoPageDynamicSearchFilters>) {
    const filterObjectWithValue = filters
      .filter(filter => filter.initValue)
      .reduce((prev, current) => ({ ...prev, ...{ [current.property]: current.initValue } }), {});

    if (Object.keys(filterObjectWithValue).length) {
      this.onAdvancedSearch({ filter: filterObjectWithValue });
    }
  }

  onAction(quickFilter: string, quickSearchValue?: boolean) {
    const disclaimerQuickSearchUpdated = {
      property: 'search',
      label: `${this.literals.quickSearchLabel} ${quickFilter}`,
      value: quickFilter,
      hideClose: this.hideCloseDisclaimers.some(hideCloseDisclaimer => hideCloseDisclaimer === 'search') || false
    };

    const getDisclaimersWithConcatFilters = () => [
      ...this.getDisclaimersWithoutQuickSearch(),
      disclaimerQuickSearchUpdated
    ];

    this._disclaimerGroup.disclaimers = this.concatFilters
      ? getDisclaimersWithConcatFilters()
      : [disclaimerQuickSearchUpdated];

    if (this.quickSearch.observers && this.quickSearch.observers.length > 0 && !quickSearchValue) {
      this.quickSearch.emit(quickFilter);
    }

    if (this.keepFilters && !this.concatFilters) {
      this.filters.forEach(element => delete element.initValue);
    }

    this.changeDetector.detectChanges();
  }

  onAdvancedAction() {
    this.poAdvancedFilter.open();
  }

  onAdvancedSearch(filteredItems, isAdvancedSearch?) {
    const { optionsService } = filteredItems;
    let { filter } = filteredItems;

    const visibleFilters =
      this.visibleFixedFilters === false
        ? this.filters.filter(filter => !('fixed' in filter) || !filter.fixed)
        : this.filters;

    this._disclaimerGroup.disclaimers = this.setDisclaimers(filter, optionsService, visibleFilters);

    this.setFilters(filter);

    filter = this.addComplexFilter(filter);

    this.advancedSearch.emit(filter);

    if (isAdvancedSearch) {
      this.poPageList.clearInputSearch();
    }
  }

  private getDisclaimersWithoutQuickSearch() {
    const quickSearchProperty = 'search';
    return this._disclaimerGroup.disclaimers.filter(item => item.property !== quickSearchProperty);
  }

  private setFilters(filters) {
    const formattedFilters = this.convertToFilters(filters);

    this.filters.forEach(element => {
      const compatibleObject = formattedFilters.find(item => item.property === element.property);

      if (compatibleObject) {
        element.initValue = compatibleObject.value;
      } else {
        delete element.initValue;
      }
    });
  }

  private convertToFilters(filters) {
    return Object.entries(filters).map(([property, value]) => ({ property, value }));
  }

  private optionsServiceDisclaimerLabel(value: any, optionsServiceObjectsList: Array<PoComboOption>) {
    const optionServiceMatch = optionsServiceObjectsList.find(option => option.value === value);

    return optionServiceMatch.label || optionServiceMatch.value;
  }

  private applyDisclaimerLabelValue(field: any, filterValue: any) {
    const values = Array.isArray(filterValue) ? filterValue : [filterValue];

    const labels = values.map(value => {
      const filteredField = field.options.find(option => option.value === value || option === value);

      if (filteredField) {
        return filteredField.label || filteredField.value || filteredField;
      }
    });

    return labels.join(', ');
  }

  private formatDate(date: string, mode?: 'month-year' | 'year', locale?: string) {
    if (mode) {
      return this.formatDateByMode(date, mode, locale);
    }

    const year = parseInt(date.substr(0, 4), 10);
    const month = parseInt(date.substr(5, 2), 10);
    const day = parseInt(date.substr(8, 2), 10);

    return new Date(year, month - 1, day).toLocaleDateString(getBrowserLanguage());
  }

  private formatDateByMode(date: string, mode: 'month-year' | 'year', locale?: string) {
    const monthYear = this.getMonthYear(date, mode);

    if (!monthYear || monthYear.month < 1 || monthYear.month > 12) {
      return date;
    }

    const year = formatYear(monthYear.year);

    if (mode === 'year') {
      return year;
    }

    const month = addZero(monthYear.month);
    return `${month}${this.languageService.getDateSeparator(locale)}${year}`;
  }

  private getMonthYear(date: string, mode: 'month-year' | 'year') {
    const monthYear = /^(\d{1,2})\/(\d{4})$/.exec(date);
    if (mode === 'month-year' && monthYear) {
      return { year: Number.parseInt(monthYear[2], 10), month: Number.parseInt(monthYear[1], 10) };
    }

    if (mode === 'year' && /^\d{4}$/.test(date)) {
      return { year: Number.parseInt(date, 10), month: 1 };
    }

    const iso = /^(\d{4})-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])/.exec(date);
    return iso ? { year: Number.parseInt(iso[1], 10), month: Number.parseInt(iso[2], 10) } : undefined;
  }

  private formatArrayToObjectKeyValue(filters: Array<{ property: string; value?: any; initValue?: any }>): {
    [key: string]: any;
  } {
    const formattedObject = filters.reduce(
      (result, item) => Object.assign(result, { [item.property]: item.value || item.initValue }),
      {}
    );

    Object.keys(formattedObject).forEach(key => {
      if (!formattedObject[key]) {
        delete formattedObject[key];
      }
    });

    return formattedObject;
  }

  private formatValueToCurrency(field: any, value: any) {
    const language = this.languageService.getLanguage();
    return new Intl.NumberFormat(field.locale ? field.locale : language, {
      minimumFractionDigits: 2
    }).format(value);
  }

  private getFieldByProperty(fields: Array<PoDynamicFormField>, fieldName: string) {
    return fields.find((field: PoDynamicFormField) => field.property === fieldName);
  }

  private getFilterValueToDisclaimer(field: any, value: any, optionsServiceObjectsList?: Array<PoComboOption>) {
    if (field.optionsService && optionsServiceObjectsList) {
      return this.optionsServiceDisclaimerLabel(value, optionsServiceObjectsList);
    }

    if (field.type === PoDynamicFieldType.Currency && value) {
      return this.formatValueToCurrency(field, value);
    }

    if (field.type === PoDynamicFieldType.Date || field.type?.toLowerCase() === PoDynamicFieldType.DateTime) {
      const mode = field.type === PoDynamicFieldType.Date ? field.mode : undefined;

      return field.range
        ? this.formatDate(value.start, mode, field.locale) + ' - ' + this.formatDate(value.end, mode, field.locale)
        : this.formatDate(value, mode, field.locale);
    }

    if (field.type === PoDynamicFieldType.Boolean && typeof value === 'boolean') {
      return this.formatValueToBoolean(field, value);
    }

    if (field.options && value) {
      return this.applyDisclaimerLabelValue(field, value);
    }

    return value;
  }

  private formatValueToBoolean(field: PoDynamicFormField, value: boolean): string {
    if (value && field.booleanTrue) {
      return field.booleanTrue;
    }

    if (!value && field.booleanFalse) {
      return field.booleanFalse;
    }

    const language = this.languageService.getShortLanguage();
    const fallbackLiterals =
      poPageDynamicSearchLiteralsDefault[language] ?? poPageDynamicSearchLiteralsDefault[poLocaleDefault];

    const customLiterals = this['_literals'];
    const trueLabel = customLiterals?.disclaimerBooleanTrue ?? fallbackLiterals.disclaimerBooleanTrue;
    const falseLabel = customLiterals?.disclaimerBooleanFalse ?? fallbackLiterals.disclaimerBooleanFalse;

    return value ? trueLabel : falseLabel;
  }

  private emitChangesDisclaimers(currentDisclaimers: any) {
    this.changeDisclaimers.emit(currentDisclaimers);
    this.setFilters(this.formatArrayToObjectKeyValue(currentDisclaimers));
  }

  private onRemoveAllDisclaimers() {
    const disclaimersToKeep = this.getFixedFiltersDisclaimers();
    this.emitChangesDisclaimers(disclaimersToKeep);
  }

  private onRemoveDisclaimer(removeData: PoDisclaimerGroupRemoveAction) {
    const { currentDisclaimers } = removeData;

    const updatedDisclaimers = [...currentDisclaimers, ...this.getFixedFiltersDisclaimers(currentDisclaimers)];

    this.emitChangesDisclaimers(updatedDisclaimers);
  }

  private getFixedFiltersDisclaimers(currentDisclaimers?: Array<any>): Array<any> {
    const fixedFilters = this.filters.filter(
      filter =>
        filter.fixed === true &&
        filter.hasOwnProperty('initValue') &&
        filter.initValue !== undefined &&
        filter.initValue !== null
    );

    return fixedFilters
      .map(filter => ({
        property: filter.property,
        value: filter.initValue,
        label: `${filter.label}: ${filter.initValue}`,
        hideClose: true
      }))
      .filter(
        fixedFilter =>
          !currentDisclaimers || !currentDisclaimers.some(disclaimer => disclaimer.property === fixedFilter.property)
      );
  }

  private setDisclaimers(
    filters,
    optionsServiceObjects?: Array<PoComboOption>,
    visibleFilters?: Array<PoPageDynamicSearchFilters>
  ) {
    const disclaimers = [];
    const properties = Object.keys(filters);
    const visibleProperties = visibleFilters ? visibleFilters.map(filter => filter.property) : properties;

    properties.forEach(property => {
      if (visibleProperties.includes(property)) {
        const field = this.getFieldByProperty(this.filters, property);
        const label = field.label || capitalizeFirstLetter(field.property);
        const value = filters[property];
        const hideClose =
          this.hideCloseDisclaimers.some(hideCloseDisclaimer => hideCloseDisclaimer === property) || false;

        const valueDisplayedOnTheDisclaimerLabel = this.getFilterValueToDisclaimer(field, value, optionsServiceObjects);

        if (valueDisplayedOnTheDisclaimerLabel !== '') {
          disclaimers.push({
            label: `${label}: ${valueDisplayedOnTheDisclaimerLabel}`,
            property,
            value,
            hideClose
          });
        }
      }
    });

    return disclaimers;
  }

  private loadOptionsOnInitialize(onLoad: UrlOrPoCustomizationFunction) {
    this.loadSubscription = this.getPoDynamicPageOptions(onLoad).subscribe(responsePoOption => {
      this.poPageCustomizationService.changeOriginalOptionsToNewOptions(this, responsePoOption);

      if (this.stringify(this.filters) !== this.stringify(this.previousFilters)) {
        this.onChangeFilters(this.filters);
        this.previousFilters = [...this.filters];
      }
    });
  }

  private getPoDynamicPageOptions(onLoad: UrlOrPoCustomizationFunction): Observable<PoPageDynamicSearchOptions> {
    const originalOption: PoPageDynamicSearchOptions = {
      title: this.title,
      actions: this.actions,
      breadcrumb: this.breadcrumb,
      filters: this.filters,
      keepFilters: this.keepFilters,
      concatFilters: this.concatFilters,
      hideRemoveAllDisclaimer: this.hideRemoveAllDisclaimer,
      hideCloseDisclaimers: this.hideCloseDisclaimers,
      quickSearchWidth: this.quickSearchWidth
    };

    const pageOptionSchema: PoPageDynamicOptionsSchema<PoPageDynamicSearchOptions> = {
      schema: [
        {
          nameProp: 'filters',
          merge: true,
          keyForMerge: 'property'
        },
        {
          nameProp: 'actions',
          merge: true,
          keyForMerge: 'label'
        },
        {
          nameProp: 'breadcrumb'
        },
        {
          nameProp: 'title'
        },
        {
          nameProp: 'keepFilters'
        },
        {
          nameProp: 'concatFilters'
        },
        {
          nameProp: 'hideRemoveAllDisclaimer'
        },
        {
          nameProp: 'hideCloseDisclaimers'
        },
        {
          nameProp: 'quickSearchWidth'
        }
      ]
    };

    return this.poPageCustomizationService.getCustomOptions(onLoad, originalOption, pageOptionSchema);
  }

  private addComplexFilter(filter: object): object {
    let complexFilter;

    Object.keys(filter).forEach(property => {
      if (filter[property].start && filter[property].end) {
        if (!complexFilter) {
          complexFilter = '';
        } else {
          complexFilter += ' and ';
        }
        complexFilter += `${property} ge '${filter[property].start}' and ${property} le '${filter[property].end}'`;
        delete filter[property];
      }
    });

    if (complexFilter) {
      filter = Object.assign(filter, { $filter: complexFilter });
    }

    return filter;
  }
}
