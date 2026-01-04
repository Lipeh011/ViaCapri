import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PizzaService } from '../../services/pizza'; 
import { AuthService } from '../../services/auth';  
import { RouterLink } from '@angular/router'; 

@Component({
  
  selector: 'app-admin-painel',
  standalone: true,
  // 1. Importa os módulos para *ngFor, *ngIf, e [(ngModel)]
  imports: [ CommonModule, FormsModule, RouterLink ], // 2. Adicione aqui
  templateUrl: './admin-painel.html', 
  styleUrl: './admin-painel.scss'      
})
export class AdminPainel implements OnInit { 

  // 2. Injeta os serviços e o detector de mudanças
  pizzaService = inject(PizzaService);
  authService = inject(AuthService);
  cdr = inject(ChangeDetectorRef);

  // 3. Nossas "caixinhas" de dados
  pizzas: any[] = []; // Para a lista de pizzas
  pizzaEmEdicao: any = {}; // Para o formulário (criar/editar)

  // 4. Esta função roda assim que o componente é carregado
  ngOnInit(): void {
    this.carregarPizzas();
  }

  // --- Funções do CRUD ---

  carregarPizzas() {
    this.pizzaService.getPizzas().subscribe(lista => {
      this.pizzas = lista;
      this.cdr.markForCheck(); // Força a atualização da tela
    });
  }

  salvarPizza() {
    // Se a pizza já tem um ID, é uma atualização (UPDATE)
    if (this.pizzaEmEdicao.id) {
      this.pizzaService.updatePizza(this.pizzaEmEdicao.id, this.pizzaEmEdicao).subscribe(() => {
        this.limparFormularioEAtualizar();
      });
    } else {
      // Se não tem ID, é uma criação (CREATE)
      this.pizzaService.addPizza(this.pizzaEmEdicao).subscribe(() => {
        this.limparFormularioEAtualizar();
      });
    }
  }

  deletarPizza(id: number) {
    // Confirmação antes de apagar
    if (confirm('Tem certeza que deseja apagar esta pizza?')) {
      this.pizzaService.deletePizza(id).subscribe(() => {
        console.log('Pizza deletada', id);
        this.carregarPizzas(); // Atualiza a lista
      });
    }
  }

  // --- Funções Auxiliares ---

  // Coloca uma pizza da lista no formulário para edição
  carregarParaEditar(pizza: any) {
    // Usamos '...' (spread operator) para copiar o objeto
    // Se não fizermos isso, mexer no formulário mexe na lista (bug)
    this.pizzaEmEdicao = { ...pizza };
    this.cdr.markForCheck();
  }

  limparFormularioEAtualizar() {
    this.pizzaEmEdicao = {}; // Limpa o formulário
    this.carregarPizzas();     // Atualiza a lista
    this.cdr.markForCheck();
  }

  // --- Logout ---
  logout() {
    this.authService.logoutAdmin();
    // (O serviço já redireciona para /login)
  } 
}