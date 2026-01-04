import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { FormsModule } from '@angular/forms'; 
import { CommonModule } from '@angular/common'; 


@Component({
  selector: 'app-login',
  standalone: true,
  
  imports: [ CommonModule, FormsModule ], 
  templateUrl: './login.html',
  styleUrl: './login.scss' 
})
export class Login { 

  // 1. Cria a "caixinha" para os dados do formulário
  loginData = {
    login: '',
    senha: ''
  };

  // 2. Injeta o AuthService e o Router
  authService = inject(AuthService);
  router = inject(Router);
  cdr = inject(ChangeDetectorRef); // 2. Injete o 'cdr' aqui
  // 3. Cria a mensagem de erro (para mostrar na tela)
  errorMessage: string | null = null;

  // 4. Esta função é chamada quando o formulário é enviado
  fazerLogin() {
    this.errorMessage = null; // Limpa erros antigos

    // 5. Chama o "mensageiro" (AuthService)
    this.authService.loginAdmin(this.loginData).subscribe({
      
      // --- Caso de SUCESSO ---
      next: (response) => {
        // O login funcionou! (Back-end retornou 200 OK)
        console.log('Login bem-sucedido!', response);
        
        // 6. Guarda a "prova" de que o usuário está logado
        localStorage.setItem('usuario_logado', 'true');
        
        // 7. Navega para o painel de admin
        this.router.navigate(['/admin-painel']);
        this.cdr.markForCheck();
      },

      // --- Caso de ERRO ---
      error: (err) => {
        // O login falhou! (Back-end retornou 401 Unauthorized)
        console.error('Erro no login:', err);
        this.errorMessage = 'Login ou senha inválidos.';
        this.cdr.markForCheck();
      }
    });
  }
}