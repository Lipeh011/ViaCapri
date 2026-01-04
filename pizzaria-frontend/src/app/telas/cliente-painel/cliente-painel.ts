import { Component, inject, OnInit, ChangeDetectorRef, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common'; // 1. Importe CommonModule e isPlatformBrowser
import { FormsModule } from '@angular/forms';
import { PizzaService } from '../../services/pizza'; 
import { AuthService } from '../../services/auth';  
import { CartService } from '../../services/cart';  
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cliente-painel',
  standalone: true,
  // 2. Adicione os módulos
  imports: [ CommonModule, FormsModule, RouterLink ],
  templateUrl: './cliente-painel.html', 
  styleUrl: './cliente-painel.scss'      
})
export class ClientePainel implements OnInit {

  // 3. Injeta os serviços
  pizzaService = inject(PizzaService);
  authService = inject(AuthService);
  cdr = inject(ChangeDetectorRef);
  cartService = inject(CartService);
  
  // 4. Injeta o PLATFORM_ID para usar o localStorage com segurança
  platformId = inject(PLATFORM_ID);

  pizzas: any[] = []; // Para a lista de pizzas
  nomeCliente: string | null = null; // Para o "Boas-vindas"

  // 5. Esta função roda assim que o componente é carregado
ngOnInit(): void {
    this.carregarPizzas();
    
    // Pega o nome do cliente do localStorage (apenas no navegador)
    if (isPlatformBrowser(this.platformId)) {
      // 1. Pega o objeto COMPLETO que salvamos no login
      const clienteInfo = JSON.parse(localStorage.getItem('cliente_info') || '{}');
      
      // 2. Extrai apenas a propriedade 'nome' de dentro dele
      this.nomeCliente = clienteInfo.nome; 
    }
  }

  carregarPizzas() {
    this.pizzaService.getPizzas().subscribe(lista => {
      this.pizzas = lista;
      this.cdr.markForCheck(); // Força a atualização da tela
    });
  }
   adicionarAoCarrinho(pizza: any) {
  this.cartService.addToCart(pizza); 
  }
  finalizarPedido() {
  // 1. Pega os dados do cliente do localStorage
  const clienteInfo = JSON.parse(localStorage.getItem('cliente_info') || '{}');
  const nomeCliente = clienteInfo.nome;
  const enderecoCliente = clienteInfo.endereco;

  // 2. Pega os itens do carrinho
  const itensDoCarrinho = this.cartService.getItems();
  const total = this.cartService.getTotal();

  // 3. Monta a mensagem de texto (pré-formatada)
  let pedidoText = `Olá, Me chamo ${nomeCliente}!🍕\n\nGostaria de fazer um pedido:\n`;

  itensDoCarrinho.forEach(item => {
    pedidoText += `\n- 1x ${item.nome} (R$ ${item.preco.toFixed(2)})`;
  });

  pedidoText += `\n\n---------------------`;
  pedidoText += `\n*Total: R$ ${total.toFixed(2)}*`;
  pedidoText += `\n\n*Cliente:* ${nomeCliente}`;
  pedidoText += `\n*Endereço de Entrega:* ${enderecoCliente}`;
  pedidoText += `\n\n(Pedido feito pelo App Web)`;
  // 4. Abre o WhatsApp com a mensagem pronta
  const numeroPizzaria = '5511934161955'; 
  const whatsappUrl = `https://api.whatsapp.com/send?phone=${numeroPizzaria}&text=${encodeURIComponent(pedidoText)}`;
  window.open(whatsappUrl, '_blank');

  // --- INÍCIO DO TRUQUE DO HISTÓRICO ---
  // 5. Pega o histórico antigo (ou uma lista vazia)
  // (Só fazemos isso se estivermos no navegador)
  if (isPlatformBrowser(this.platformId)) {
    const historico = JSON.parse(localStorage.getItem('historico_pedidos') || '[]');

    // 6. Cria o novo pedido
    const novoPedido = {
      data: new Date(), // Salva a data de hoje
      itens: this.cartService.getItems(),
      total: this.cartService.getTotal()
    };
     
    // 7. Adiciona o novo pedido no topo da lista
    historico.unshift(novoPedido); 

    // 8. Salva a lista atualizada de volta no localStorage
    localStorage.setItem('historico_pedidos', JSON.stringify(historico));
  }
  // --- FIM DO TRUQUE ---

  // 9. Limpa o carrinho
  this.cartService.clearCart();
  this.cdr.markForCheck();
}

  // --- Logout ---
  logout() {
    this.authService.logoutCliente(); // 6. Chama o logout do CLIENTE
  }
}