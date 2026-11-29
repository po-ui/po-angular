import { Component, OnInit } from '@angular/core';
import { PoCheckboxGroupOption } from '@po-ui/ng-components';

@Component({
  selector: 'sample-po-pagination-labs',
  templateUrl: './sample-po-pagination-labs.component.html',
  standalone: false
})
export class SamplePoPaginationLabsComponent implements OnInit {
  currentPage: number;
  pageSize: number;
  totalItems: number;
  properties: Array<string>;

  readonly propertiesOptions: Array<PoCheckboxGroupOption> = [
    { value: 'disabled', label: 'Disabled' },
    { value: 'showPageSize', label: 'Show Page Size' },
    { value: 'showTotalItems', label: 'Show Total Items' },
    { value: 'showFirstLast', label: 'Show First/Last' },
    { value: 'showPageInput', label: 'Show Page Input' }
  ];

  ngOnInit(): void {
    this.restore();
  }

  restore(): void {
    this.currentPage = 1;
    this.pageSize = 10;
    this.totalItems = 250;
    this.properties = ['showPageSize', 'showTotalItems', 'showFirstLast', 'showPageInput'];
  }

  onPageChange(page: number): void {
    this.currentPage = page;
  }

  onPageSizeChange(size: number): void {
    this.pageSize = size;
    this.currentPage = 1;
  }
}
