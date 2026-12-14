import { Component, OnInit } from '@angular/core';

interface Hero {
  name: string;
  nickname: string;
  email: string;
}

@Component({
  selector: 'sample-po-pagination-basic',
  templateUrl: './sample-po-pagination-basic.component.html',
  standalone: false
})
export class SamplePoPaginationBasicComponent implements OnInit {
  currentPage = 1;
  pageSize = 4;
  totalItems = 0;

  readonly allHeroes: Array<Hero> = [
    { name: 'Robert Bruce Banner', nickname: 'Hulk', email: 'hulksmash@marvel.com' },
    { name: 'Peter Parker', nickname: 'Homem Aranha', email: 'spiderman@marvel.com' },
    { name: 'Tony Stark', nickname: 'Homem de Ferro', email: 'ironman@marvel.com' },
    { name: 'Steve Rogers', nickname: 'Capitão América', email: 'captain@marvel.com' },
    { name: 'Natasha Romanova', nickname: 'Viúva Negra', email: 'natasha@marvel.com' },
    { name: 'Nicholas Joseph Fury', nickname: 'Nick Fury', email: 'nickfury@marvel.com' },
    { name: 'Clint Barton', nickname: 'Gavião Arqueiro', email: 'hawkeye@marvel.com' },
    { name: 'Thor Odinson', nickname: 'Thor', email: 'thor@marvel.com' },
    { name: 'Clark Kent', nickname: 'Superman', email: 'superman@dc.com' },
    { name: 'Bruce Wayne', nickname: 'Batman', email: 'batman@dc.com' },
    { name: 'Peter Jason Quill', nickname: 'Senhor das Estrelas', email: 'star-lord@marvel.com' },
    { name: 'Loki Laufeyson', nickname: 'Loki', email: 'loki@asgard.com' }
  ];

  paginatedHeroes: Array<Hero> = [];

  ngOnInit(): void {
    this.totalItems = this.allHeroes.length;
    this.updatePage();
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.updatePage();
  }

  onPageSizeChange(size: number): void {
    this.pageSize = size;
    this.currentPage = 1;
    this.updatePage();
  }

  private updatePage(): void {
    const start = (this.currentPage - 1) * this.pageSize;
    this.paginatedHeroes = this.allHeroes.slice(start, start + this.pageSize);
  }
}
