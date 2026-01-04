import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // --- URLs da API ---
  private readonly ADMIN_API_URL = 'http://localhost:8080/api/usuarios';
  private readonly CLIENTE_API_URL = 'http://localhost:8080/api/clientes';

  private http = inject(HttpClient);
  private router = inject(Router);

  constructor() { }

  // =========================================
  // === MÉTODOS DO ADMIN (JÁ FEITOS) ===
  // =========================================

  loginAdmin(dadosLogin: any): Observable<any> {
    return this.http.post<any>(`${this.ADMIN_API_URL}/login`, dadosLogin);
  }

  cadastrarUsuarioAdmin(dadosUsuario: any): Observable<any> {

    return this.http.post<any>(this.ADMIN_API_URL, dadosUsuario);
  }

  logoutAdmin() {
    localStorage.removeItem('usuario_logado');
    this.router.navigate(['/login-admin']);
  }


  // --- Método de Login do Cliente ---
  loginCliente(dadosLogin: any): Observable<any> {
    return this.http.post<any>(`${this.CLIENTE_API_URL}/login`, dadosLogin);
  }

  // --- Método de Registro do Cliente ---
  registrarCliente(dadosRegistro: any): Observable<any> {
    return this.http.post<any>(`${this.CLIENTE_API_URL}/register`, dadosRegistro);
  }

  // --- Método de Logout do Cliente ---
  logoutCliente() {
    localStorage.removeItem('cliente_logado');
    this.router.navigate(['/login-cliente']);
  }
  // --- Método de Atualizar Perfil do Cliente ---
atualizarCliente(id: number, dadosCliente: any): Observable<any> {
  // Faz uma requisição PUT para /api/clientes/{id}
  return this.http.put<any>(`${this.CLIENTE_API_URL}/${id}`, dadosCliente);
}
}