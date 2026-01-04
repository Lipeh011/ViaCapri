import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PizzaService { // <-- Confira o nome da sua classe

  // 1. A URL base da API de Pizzas
  private readonly API_URL = 'http://localhost:8080/api/pizzas';

  // 2. Injeta o HttpClient
  private http = inject(HttpClient);

  constructor() { }

  // --- READ (GET) ---
  // Retorna uma lista (array) de pizzas
  getPizzas(): Observable<any[]> {
    return this.http.get<any[]>(this.API_URL);
  }

  // --- CREATE (POST) ---
  // Recebe um objeto pizza e retorna a pizza salva (com ID)
  addPizza(pizza: any): Observable<any> {
    return this.http.post<any>(this.API_URL, pizza);
  }

  // --- UPDATE (PUT) ---
  // Recebe o ID e o objeto pizza atualizado
  updatePizza(id: number, pizza: any): Observable<any> {
    return this.http.put<any>(`${this.API_URL}/${id}`, pizza);
  }

  // --- DELETE (DELETE) ---
  // Recebe o ID da pizza para apagar
  deletePizza(id: number): Observable<any> {
    return this.http.delete<any>(`${this.API_URL}/${id}`);
  }
}