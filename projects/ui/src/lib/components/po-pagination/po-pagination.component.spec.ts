import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PoPaginationComponent } from './po-pagination.component';
import { PoPaginationModule } from './po-pagination.module';

describe('PoPaginationComponent', () => {
  let component: PoPaginationComponent;
  let fixture: ComponentFixture<PoPaginationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PoPaginationModule],
    }).compileComponents();

    fixture = TestBed.createComponent(PoPaginationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve instanciar o componente com os valores padrão', () => {
    expect(component).toBeTruthy();
    expect(component.currentPage).toBe(1);
    expect(component.pageSize).toBe(10);
    expect(component.totalItems).toBe(0);
    expect(component.pageSizeOptions).toEqual([10, 25, 50, 100]);
    expect(component.disabled).toBe(false);
    expect(component.showPageSize).toBe(true);
    expect(component.showTotalItems).toBe(true);
    expect(component.showFirstLast).toBe(true);
    expect(component.showPageInput).toBe(true);
  });

  describe('Cálculo de total de páginas (totalPages)', () => {
    it('deve retornar 1 página quando totalItems for 0', () => {
      component.totalItems = 0;
      component.pageSize = 10;
      expect(component.totalPages).toBe(1);
    });

    it('deve retornar 1 página quando totalItems for menor ou igual a pageSize', () => {
      component.totalItems = 8;
      component.pageSize = 10;
      expect(component.totalPages).toBe(1);
    });

    it('deve calcular exatamente 2 páginas para 20 registros com pageSize 10', () => {
      component.totalItems = 20;
      component.pageSize = 10;
      expect(component.totalPages).toBe(2);
    });

    it('deve arredondar para cima com registros residuais (ex: 7547 itens com 10 por página = 755 páginas)', () => {
      component.totalItems = 7547;
      component.pageSize = 10;
      expect(component.totalPages).toBe(755);
    });

    it('deve recalcular totalPages quando pageSize for alterado', () => {
      component.totalItems = 100;
      component.pageSize = 10;
      expect(component.totalPages).toBe(10);

      component.pageSize = 25;
      expect(component.totalPages).toBe(4);

      component.pageSize = 50;
      expect(component.totalPages).toBe(2);
    });
  });

  describe('Cálculo de página efetiva (effectiveCurrentPage)', () => {
    it('deve retornar 1 quando totalItems for 0', () => {
      component.totalItems = 0;
      component.currentPage = 5;
      expect(component.effectiveCurrentPage).toBe(1);
    });

    it('deve limitar a página efetiva em 1 quando currentPage for menor que 1', () => {
      component.totalItems = 50;
      component.pageSize = 10;
      component.currentPage = -3;
      expect(component.effectiveCurrentPage).toBe(1);
    });

    it('deve limitar a página efetiva em totalPages quando currentPage exceder totalPages', () => {
      component.totalItems = 50;
      component.pageSize = 10;
      component.currentPage = 15;
      expect(component.effectiveCurrentPage).toBe(5);
    });

    it('deve calcular a página efetiva corretamente quando currentPage estiver no intervalo válido', () => {
      component.totalItems = 50;
      component.pageSize = 10;
      component.currentPage = 3;
      expect(component.effectiveCurrentPage).toBe(3);
    });
  });

  describe('Tratamento e normalização de pageSizeOptions', () => {
    it('deve ordenar, remover duplicatas e filtrar apenas inteiros positivos', () => {
      component.pageSizeOptions = [25, 10, 10, -5, 0, 50, 25];
      expect(component.pageSizeOptions).toEqual([10, 25, 50]);
    });

    it('deve restaurar opções padrão caso pageSizeOptions seja vazio ou sem positivos', () => {
      component.pageSizeOptions = [];
      expect(component.pageSizeOptions).toEqual([10, 25, 50, 100]);

      component.pageSizeOptions = [-10, 0];
      expect(component.pageSizeOptions).toEqual([10, 25, 50, 100]);

      component.pageSizeOptions = null as any;
      expect(component.pageSizeOptions).toEqual([10, 25, 50, 100]);
    });

    it('deve incluir o tamanho atualmente selecionado no seletor caso não esteja nas opções', () => {
      component.pageSizeOptions = [10, 25, 50];
      component.pageSize = 15;

      const formatted = component.formattedPageSizeOptions;
      expect(formatted.map(o => o.value)).toEqual([10, 15, 25, 50]);
      expect(formatted.find(o => o.value === 15)?.label).toBe('15 / pág');
    });

    it('não deve duplicar o tamanho atualmente selecionado se ele já constar nas opções', () => {
      component.pageSizeOptions = [10, 25, 50];
      component.pageSize = 25;

      const formatted = component.formattedPageSizeOptions;
      expect(formatted.map(o => o.value)).toEqual([10, 25, 50]);
    });
  });

  describe('Tratamento de valores inválidos de inputs', () => {
    it('deve normalizar valores inválidos para currentPage para 1', () => {
      component.currentPage = -5;
      expect(component.currentPage).toBe(1);

      component.currentPage = NaN as any;
      expect(component.currentPage).toBe(1);
    });

    it('deve normalizar valores inválidos para pageSize para o padrão (10)', () => {
      component.pageSize = 0;
      expect(component.pageSize).toBe(10);

      component.pageSize = -10;
      expect(component.pageSize).toBe(10);

      component.pageSize = NaN as any;
      expect(component.pageSize).toBe(10);
    });

    it('deve normalizar valores inválidos para totalItems para 0', () => {
      component.totalItems = -100;
      expect(component.totalItems).toBe(0);

      component.totalItems = NaN as any;
      expect(component.totalItems).toBe(0);
    });
  });

  describe('Estados de navegação (Disabled / Anterior / Próxima) com página efetiva', () => {
    it('deve desabilitar navegação anterior quando estiver na primeira página', () => {
      component.totalItems = 50;
      component.pageSize = 10;
      component.currentPage = 1;
      expect(component.isPreviousDisabled).toBe(true);
      expect(component.isNextDisabled).toBe(false);
    });

    it('deve desabilitar navegação posterior quando estiver na última página', () => {
      component.totalItems = 50;
      component.pageSize = 10;
      component.currentPage = 5;
      expect(component.isPreviousDisabled).toBe(false);
      expect(component.isNextDisabled).toBe(true);
    });

    it('deve habilitar ambas navegações quando estiver em página intermediária', () => {
      component.totalItems = 50;
      component.pageSize = 10;
      component.currentPage = 3;
      expect(component.isPreviousDisabled).toBe(false);
      expect(component.isNextDisabled).toBe(false);
    });

    it('deve desabilitar ambas navegações quando totalItems for 0', () => {
      component.totalItems = 0;
      component.currentPage = 1;
      expect(component.isPreviousDisabled).toBe(true);
      expect(component.isNextDisabled).toBe(true);
    });

    it('deve desabilitar todas as navegações quando p-disabled for true', () => {
      component.totalItems = 50;
      component.currentPage = 3;
      component.disabled = true;
      expect(component.isPreviousDisabled).toBe(true);
      expect(component.isNextDisabled).toBe(true);
    });
  });

  describe('Comportamento controlado: navegação e emissão de eventos', () => {
    it('deve emitir p-page-change sem alterar internamente o currentPage', () => {
      spyOn(component.pageChange, 'emit');
      component.totalItems = 100;
      component.pageSize = 10;
      component.currentPage = 1;

      component.goToPage(3);

      expect(component.pageChange.emit).toHaveBeenCalledWith(3);
      expect(component.currentPage).toBe(1);
    });

    it('não deve emitir p-page-change ao tentar navegar para a página efetiva atual', () => {
      spyOn(component.pageChange, 'emit');
      component.totalItems = 100;
      component.currentPage = 2;

      component.goToPage(2);

      expect(component.pageChange.emit).not.toHaveBeenCalled();
    });

    it('deve limitar e emitir página válida quando chamada com número fora do intervalo', () => {
      spyOn(component.pageChange, 'emit');
      component.totalItems = 50;
      component.pageSize = 10;
      component.currentPage = 2;

      component.goToPage(999);
      expect(component.pageChange.emit).toHaveBeenCalledWith(5);

      component.goToPage(-10);
      expect(component.pageChange.emit).toHaveBeenCalledWith(1);
    });

    it('não deve emitir p-page-change quando o componente estiver desabilitado', () => {
      spyOn(component.pageChange, 'emit');
      component.totalItems = 100;
      component.disabled = true;

      component.goToPage(4);

      expect(component.pageChange.emit).not.toHaveBeenCalled();
    });

    it('deve emitir eventos corretos com goToFirst, goToPrevious, goToNext e goToLast', () => {
      spyOn(component.pageChange, 'emit');
      component.totalItems = 50;
      component.pageSize = 10;
      component.currentPage = 3;

      component.goToNext();
      expect(component.pageChange.emit).toHaveBeenCalledWith(4);

      component.goToPrevious();
      expect(component.pageChange.emit).toHaveBeenCalledWith(2);

      component.goToLast();
      expect(component.pageChange.emit).toHaveBeenCalledWith(5);

      component.goToFirst();
      expect(component.pageChange.emit).toHaveBeenCalledWith(1);

      expect(component.currentPage).toBe(3);
    });
  });

  describe('Comportamento controlado: alteração do tamanho da página (p-page-size-change)', () => {
    it('deve emitir p-page-size-change sem alterar internamente o pageSize', () => {
      spyOn(component.pageSizeChange, 'emit');
      component.pageSize = 10;

      const mockEvent = {
        target: { value: '25' },
      } as unknown as Event;

      component.onPageSizeSelect(mockEvent);

      expect(component.pageSizeChange.emit).toHaveBeenCalledWith(25);
      expect(component.pageSize).toBe(10);
    });

    it('não deve emitir evento quando o valor selecionado for igual ao atual', () => {
      spyOn(component.pageSizeChange, 'emit');
      component.pageSize = 10;

      const mockEvent = {
        target: { value: '10' },
      } as unknown as Event;

      component.onPageSizeSelect(mockEvent);

      expect(component.pageSizeChange.emit).not.toHaveBeenCalled();
    });
  });

  describe('Redução de totalItems e integridade dos intervalos', () => {
    it('deve manter o intervalo e navegação válidos mesmo com redução drástica de totalItems', () => {
      component.totalItems = 100;
      component.pageSize = 10;
      component.currentPage = 10;

      component.totalItems = 20;

      expect(component.currentPage).toBe(10);
      expect(component.effectiveCurrentPage).toBe(2);
      expect(component.rangeStart).toBe(11);
      expect(component.rangeEnd).toBe(20);
      expect(component.isNextDisabled).toBe(true);
      expect(component.isPreviousDisabled).toBe(false);
    });

    it('deve retornar range 0 quando totalItems for reduzido para 0', () => {
      component.currentPage = 5;
      component.totalItems = 0;

      expect(component.rangeStart).toBe(0);
      expect(component.rangeEnd).toBe(0);
      expect(component.isNextDisabled).toBe(true);
      expect(component.isPreviousDisabled).toBe(true);
    });
  });

  describe('Cálculo da janela deslizante e reticências (pageItems)', () => {
    it('deve exibir todas as páginas sem reticências quando totalPages <= 7', () => {
      component.totalItems = 50;
      component.pageSize = 10;
      component.currentPage = 3;

      const items = component.pageItems;
      expect(items.length).toBe(5);
      expect(items.every(item => item.type === 'page')).toBe(true);
      expect(items.map(i => i.label)).toEqual(['1', '2', '3', '4', '5']);
    });

    it('deve exibir reticências à direita quando estiver no início de muitas páginas', () => {
      component.totalItems = 7547;
      component.pageSize = 10;
      component.currentPage = 2;

      const items = component.pageItems;
      expect(items.map(i => i.label)).toEqual(['1', '2', '3', '4', '5', '...', '755']);
      expect(items[5].type).toBe('ellipsis');
    });

    it('deve exibir reticências em ambos os lados quando estiver no meio de muitas páginas', () => {
      component.totalItems = 7547;
      component.pageSize = 10;
      component.currentPage = 10;

      const items = component.pageItems;
      expect(items.map(i => i.label)).toEqual(['1', '...', '9', '10', '11', '...', '755']);
      expect(items[1].type).toBe('ellipsis');
      expect(items[5].type).toBe('ellipsis');
    });

    it('deve exibir reticências à esquerda quando estiver próximo do final', () => {
      component.totalItems = 7547;
      component.pageSize = 10;
      component.currentPage = 754;

      const items = component.pageItems;
      expect(items.map(i => i.label)).toEqual(['1', '...', '751', '752', '753', '754', '755']);
      expect(items[1].type).toBe('ellipsis');
    });
  });

  describe('Cálculo de intervalo de registros (rangeStart e rangeEnd)', () => {
    it('deve retornar range 1 a 10 na primeira página', () => {
      component.totalItems = 45;
      component.pageSize = 10;
      component.currentPage = 1;
      expect(component.rangeStart).toBe(1);
      expect(component.rangeEnd).toBe(10);
    });

    it('deve retornar range 41 a 45 na última página parcial', () => {
      component.totalItems = 45;
      component.pageSize = 10;
      component.currentPage = 5;
      expect(component.rangeStart).toBe(41);
      expect(component.rangeEnd).toBe(45);
    });

    it('deve retornar 0 quando não houver registros', () => {
      component.totalItems = 0;
      expect(component.rangeStart).toBe(0);
      expect(component.rangeEnd).toBe(0);
    });
  });

  describe('Acessibilidade (ARIA e DOM)', () => {
    it('deve conter aria-label no container principal de navegação', () => {
      component.ariaLabel = 'Navegação de registros';
      fixture.detectChanges();

      const navEl = fixture.nativeElement.querySelector('nav.po-pagination');
      expect(navEl.getAttribute('aria-label')).toBe('Navegação de registros');
      expect(navEl.getAttribute('role')).toBe('navigation');
    });

    it('deve aplicar aria-current="page" apenas na página ativa', () => {
      component.totalItems = 30;
      component.pageSize = 10;
      component.currentPage = 2;
      fixture.detectChanges();

      const pageButtons = fixture.nativeElement.querySelectorAll('.po-pagination-btn-page');
      expect(pageButtons[0].getAttribute('aria-current')).toBeNull();
      expect(pageButtons[1].getAttribute('aria-current')).toBe('page');
      expect(pageButtons[2].getAttribute('aria-current')).toBeNull();
    });

    it('deve aplicar disabled e aria-disabled nos botões quando desabilitados', () => {
      component.totalItems = 20;
      component.currentPage = 1;
      fixture.detectChanges();

      const prevBtn = fixture.nativeElement.querySelector('.po-pagination-prev');
      expect(prevBtn.disabled).toBe(true);
      expect(prevBtn.getAttribute('aria-disabled')).toBe('true');
    });
  });

  describe('Salto direto para página específica (Quick Jump)', () => {
    it('deve permitir saltar diretamente para qualquer página (ex: página 750 de 2000 páginas)', () => {
      spyOn(component.pageChange, 'emit');
      component.totalItems = 20000;
      component.pageSize = 10;
      component.currentPage = 1;
      fixture.detectChanges();

      const inputEl = fixture.nativeElement.querySelector('#po-pagination-quick-input') as HTMLInputElement;
      expect(inputEl).toBeTruthy();

      inputEl.value = '750';
      inputEl.dispatchEvent(new Event('change'));

      expect(component.pageChange.emit).toHaveBeenCalledWith(750);
      expect(component.currentPage).toBe(1);
    });

    it('deve limitar ao totalPages se o usuário digitar uma página maior (ex: 99999 com 2000 páginas)', () => {
      spyOn(component.pageChange, 'emit');
      component.totalItems = 20000;
      component.pageSize = 10;
      component.currentPage = 1;
      fixture.detectChanges();

      const inputEl = fixture.nativeElement.querySelector('#po-pagination-quick-input') as HTMLInputElement;
      inputEl.value = '99999';
      inputEl.dispatchEvent(new Event('change'));

      expect(component.pageChange.emit).toHaveBeenCalledWith(2000);
    });

    it('deve limitar para 1 se o usuário digitar uma página menor ou igual a 0', () => {
      spyOn(component.pageChange, 'emit');
      component.totalItems = 20000;
      component.pageSize = 10;
      component.currentPage = 50;
      fixture.detectChanges();

      const inputEl = fixture.nativeElement.querySelector('#po-pagination-quick-input') as HTMLInputElement;
      inputEl.value = '-5';
      inputEl.dispatchEvent(new Event('change'));

      expect(component.pageChange.emit).toHaveBeenCalledWith(1);
    });

    it('não deve emitir evento se o usuário digitar a mesma página atual', () => {
      spyOn(component.pageChange, 'emit');
      component.totalItems = 20000;
      component.pageSize = 10;
      component.currentPage = 100;
      fixture.detectChanges();

      const inputEl = fixture.nativeElement.querySelector('#po-pagination-quick-input') as HTMLInputElement;
      inputEl.value = '100';
      inputEl.dispatchEvent(new Event('change'));

      expect(component.pageChange.emit).not.toHaveBeenCalled();
    });

    it('deve restaurar o valor efetivo e não emitir quando digitar valor inválido (NaN)', () => {
      spyOn(component.pageChange, 'emit');
      component.totalItems = 20000;
      component.pageSize = 10;
      component.currentPage = 25;
      fixture.detectChanges();

      const inputEl = fixture.nativeElement.querySelector('#po-pagination-quick-input') as HTMLInputElement;
      inputEl.value = 'abc';
      inputEl.dispatchEvent(new Event('change'));

      expect(component.pageChange.emit).not.toHaveBeenCalled();
      expect(inputEl.value).toBe('25');
    });

    it('deve ocultar o campo de salto direto quando showPageInput for false', () => {
      component.totalItems = 20000;
      component.pageSize = 10;
      component.showPageInput = false;
      fixture.detectChanges();

      const inputEl = fixture.nativeElement.querySelector('#po-pagination-quick-input');
      expect(inputEl).toBeNull();
    });

    it('deve ocultar o campo de salto direto quando houver apenas 1 página', () => {
      component.totalItems = 5;
      component.pageSize = 10;
      fixture.detectChanges();

      const inputEl = fixture.nativeElement.querySelector('#po-pagination-quick-input');
      expect(inputEl).toBeNull();
    });
  });
});
