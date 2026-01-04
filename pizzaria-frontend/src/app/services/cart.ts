import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  items: any[] = []; 

  constructor() { }

  addToCart(pizza: any) {
    this.items.push(pizza);
    alert(`${pizza.nome} adicionada ao carrinho!`);
  }

  getItems() {
    return this.items;
  }

  clearCart() {
    this.items = [];
    return this.items;
  }

  getTotal() {
    return this.items.reduce((acc, pizza) => acc + pizza.preco, 0);
  }
}