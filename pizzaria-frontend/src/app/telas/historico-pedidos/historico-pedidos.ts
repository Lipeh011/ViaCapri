import { Component, inject, OnInit, PLATFORM_ID, ChangeDetectorRef } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common'; // Importe CommonModule e isPlatformBrowser
import { RouterLink } from '@angular/router'; // Importe RouterLink para navegação

@Component({
  selector: 'app-historico-pedidos',
  standalone: true,
  // Adiciona os módulos para *ngFor, | date, | currency, e routerLink
  imports: [ CommonModule, RouterLink ],
  templateUrl: './historico-pedidos.html', // Corrija se o seu for .component.html
  styleUrl: './historico-pedidos.scss'      // Corrija se o seu for .component.scss
})
export class HistoricoPedidos implements OnInit { // <-- Seu nome de classe

  platformId = inject(PLATFORM_ID);
  cdr = inject(ChangeDetectorRef);

  historico: any[] = []; // Array para guardar os pedidos

  ngOnInit(): void {
    this.carregarHistorico();
  }

  carregarHistorico() {
    // Só tenta ler o localStorage se estiver no navegador
    if (isPlatformBrowser(this.platformId)) {
      this.historico = JSON.parse(localStorage.getItem('historico_pedidos') || '[]');
      this.cdr.markForCheck();
    }
  }
}