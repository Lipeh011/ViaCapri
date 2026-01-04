import { Component, inject, ChangeDetectorRef } from '@angular/core'; 
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router'; 
import { AuthService } from '../../services/auth'; 

@Component({
  selector: 'app-login-cliente',
  standalone: true,
  imports: [ CommonModule, FormsModule, RouterLink ],
  templateUrl: './login-cliente.html', 
  styleUrl: './login-cliente.scss'    
})
export class LoginCliente { 

  loginData = {
    email: '',
    senha: ''
  };

  authService = inject(AuthService);
  router = inject(Router);
  cdr = inject(ChangeDetectorRef);

  errorMessage: string | null = null;

  constructor() {}

  fazerLogin() {
    this.errorMessage = null; 

    this.authService.loginCliente(this.loginData).subscribe({
      
      next: (response) => {
        console.log('Login de CLIENTE bem-sucedido!', response);
        
        localStorage.setItem('cliente_logado', 'true');
      // Salva o objeto cliente inteiro como uma string JSON
        localStorage.setItem('cliente_info', JSON.stringify(response));
        this.router.navigate(['/meu-painel']);
        
        this.cdr.markForCheck();
      },

      error: (err) => {
        console.error('Erro no login:', err);
        this.errorMessage = err.error || 'Email ou senha inválidos.';
        this.cdr.markForCheck();
      }
    });
  }
}