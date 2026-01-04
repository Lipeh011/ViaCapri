import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router'; 
import { AuthService } from '../../services/auth'; 

@Component({
  selector: 'app-registro',
  standalone: true,
  // 2.  os módulos
  imports: [ CommonModule, FormsModule, RouterLink ],
  templateUrl: './registro.html', 
  styleUrl: './registro.scss'     
})
export class Registro { 

  // 3. Injeta os serviços
  authService = inject(AuthService);
  router = inject(Router);
  cdr = inject(ChangeDetectorRef);

  // 4. "Caixinha" para os dados do formulário
  registroData = {
    nome: '',
    email: '',
    senha: '',
    cpf: '',
    endereco: ''
  };

  // 5. "Caixinhas" para as mensagens
  errorMessage: string | null = null;
  successMessage: string | null = null;

  constructor() {}

  // 6. Função chamada pelo formulário
  registrarCliente() {
    this.errorMessage = null;
    this.successMessage = null;

    this.authService.registrarCliente(this.registroData).subscribe({
      // --- Caso de SUCESSO ---
      next: (response) => {
        console.log('Cliente registrado!', response);
        this.successMessage = 'Cadastro realizado com sucesso! Você será redirecionado para o login...';
        this.cdr.markForCheck();

        // Espera 2 segundos e redireciona para o login
        setTimeout(() => {
          this.router.navigate(['/login-cliente']);
        }, 2000);
      },

      // --- Caso de ERRO ---
      error: (err) => {
        console.error('Erro no registro:', err);
        const errorBody = err.error;

        // Erro de CPF (do @Valid)
        if (err.status === 400 && errorBody && errorBody.cpf) {
          this.errorMessage = `Erro: ${errorBody.cpf}`;
        }
        // Erro de Email (do @Valid)
        else if (err.status === 400 && errorBody && errorBody.email) {
          this.errorMessage = `Erro: ${errorBody.email}`;
        }
        // Erro de Email duplicado (que programamos)
        else if (err.status === 400 && typeof errorBody === 'string' && errorBody.includes("Email já está em uso")) {
          this.errorMessage = "Este email já está cadastrado.";
        }
        // Outros erros
        else {
          this.errorMessage = 'Não foi possível realizar o cadastro. Verifique os dados.';
        }
        
        this.cdr.markForCheck(); // Força a atualização da tela
      }
    });
  }
}