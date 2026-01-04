import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router'; // 1. Importe o RouterLink
import { AuthService } from '../../services/auth'; 

@Component({
  selector: 'app-gestao-usuarios',
  standalone: true,
  // 2. Importe os módulos
  imports: [ CommonModule, FormsModule, RouterLink ],
  templateUrl: './gestao-usuarios.html', 
  styleUrl: './gestao-usuarios.scss'   
})
export class GestaoUsuarios { // <-- Seu nome de classe 'GestaoUsuarios'

  // 3. Injeta o serviço e o detector
  authService = inject(AuthService);
  cdr = inject(ChangeDetectorRef);

  // 4. "Caixinha" para os dados do novo usuário
  novoUsuario: any = {
    login: '',
    senha: '',
    cpf: ''
  };

  // 5. "Caixinhas" para as mensagens de feedback
  errorMessage: string | null = null;
  successMessage: string | null = null;

  constructor() {}

  // 6. Função chamada pelo formulário
  cadastrarUsuario() {
    // Limpa mensagens antigas
    this.errorMessage = null;
    this.successMessage = null;

    this.authService.cadastrarUsuarioAdmin(this.novoUsuario).subscribe({
      // --- Caso de SUCESSO ---
      next: (response) => {
        console.log('Usuário cadastrado!', response);
        this.successMessage = `Usuário "${response.login}" cadastrado com sucesso!`;
        this.novoUsuario = { login: '', senha: '', cpf: '' }; // Limpa o formulário
        this.cdr.markForCheck();
      },

      // --- Caso de ERRO ---
    error: (err) => {
        // Esta linha é a mais importante. Ela nos mostra o erro exato no console (F12)
        console.error('ESTRUTURA COMPLETA DO ERRO:', err); 

        this.successMessage = null; // Limpa a msg de sucesso
        const errorBody = err.error; // O corpo do erro (geralmente um JSON)

        // O Spring (com @Valid) geralmente retorna um mapa dos erros.
        // A chave é o nome do campo (ex: "cpf") e o valor é a mensagem.
        if (err.status === 400 && errorBody && errorBody.cpf) {
          this.errorMessage = `Erro: ${errorBody.cpf}`; // Ex: "Erro: CPF inválido"
        } 
        // Se o erro for o "Login duplicado" (que é uma string simples)
        else if (err.status === 400 && typeof errorBody === 'string' && errorBody.includes("Login já está em uso")) {
          this.errorMessage = errorBody;
        } 
        // Qualquer outro erro
        else {
          this.errorMessage = 'Não foi possível cadastrar. Verifique os dados.';
        }
        
        this.cdr.markForCheck(); // Força a atualização da tela
      }
    });
  }
}