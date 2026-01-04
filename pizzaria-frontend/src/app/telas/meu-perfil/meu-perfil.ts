import { Component, inject, OnInit, PLATFORM_ID, ChangeDetectorRef } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth'; 

@Component({
  selector: 'app-meu-perfil',
  standalone: true,
  imports: [ CommonModule, FormsModule, RouterLink ],
  templateUrl: './meu-perfil.html', 
  styleUrl: './meu-perfil.scss'      
})
export class MeuPerfil implements OnInit {

  authService = inject(AuthService);
  router = inject(Router);
  cdr = inject(ChangeDetectorRef);
  platformId = inject(PLATFORM_ID);

  // "Caixinha" para os dados do formulário
  
  perfilData: any = {
    id: null,
    nome: '',
    email: '',
    cpf: '',
    endereco: '',
    senha: '' 
  };

  errorMessage: string | null = null;
  successMessage: string | null = null;

  ngOnInit(): void {
    this.carregarDadosDoCliente();
  }

  carregarDadosDoCliente() {
    if (isPlatformBrowser(this.platformId)) {
      // 1. Pega os dados do localStorage
      const clienteInfo = JSON.parse(localStorage.getItem('cliente_info') || '{}');
      
      // 2. Preenche o formulário
      // (O CPF é lido mas não será enviado, apenas exibido)
      this.perfilData.id = clienteInfo.id;
      this.perfilData.nome = clienteInfo.nome;
      this.perfilData.email = clienteInfo.email;
      this.perfilData.cpf = clienteInfo.cpf;
      this.perfilData.endereco = clienteInfo.endereco;
      // NÃO carregamos a senha, o campo fica em branco
      this.perfilData.senha = ''; 
    }
  }

  salvarPerfil() {
    this.errorMessage = null;
    this.successMessage = null;

    // 1. Chama o "mensageiro" com o ID do cliente e os dados do form
    this.authService.atualizarCliente(this.perfilData.id, this.perfilData).subscribe({
      
      // --- Caso de SUCESSO ---
      next: (response) => {
        console.log('Perfil atualizado!', response);
        
        // 2. ATUALIZA o localStorage com os novos dados
        localStorage.setItem('cliente_info', JSON.stringify(response));
        
        this.successMessage = 'Perfil atualizado com sucesso!';
        this.perfilData.senha = ''; // Limpa o campo de senha
        this.cdr.markForCheck();
      },

      // --- Caso de ERRO ---
      error: (err) => {
        console.error('Erro ao atualizar:', err);
        const errorBody = err.error;

        // Erro de Email duplicado
        if (err.status === 400 && typeof errorBody === 'string' && errorBody.includes("Email já está em uso")) {
          this.errorMessage = errorBody;
        } 
        // Outros erros de validação (ex: email em formato inválido)
        else if (err.status === 400 && errorBody) {
          this.errorMessage = errorBody.email || errorBody.nome || 'Dados inválidos.';
        }
        else {
          this.errorMessage = 'Não foi possível atualizar o perfil.';
        }
        this.cdr.markForCheck();
      }
    });
  }
}