import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface Testimonial {
  name: string;
  role: string;
  text: string;
}

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: 'pizzas' | 'sobremesas' | 'bebidas';
  image: string;
  tag?: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
imports: [ CommonModule, RouterLink ],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class Home implements OnInit {
  currentYear: number = new Date().getFullYear();


  // Variável para controlar o menu mobile
  isMenuOpen: boolean = false;
  // Função para abrir/fechar
  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  // Função para fechar quando clicar em um link (opcional, mas recomendado)
  closeMenu() {
    this.isMenuOpen = false;
  }

testimonials: Testimonial[] = [
    {
      name: 'HELOISA PIRES',
      role: 'Google Local Guide',
      text: 'Pizza muito boa e caprichada! Preço justo para a qualidade dos ingredientes e sabor. Vale a pena conferir e, além dos sabores salgados, amo a pizza de chocolate com morango!'
    },
    {
      name: 'RAFAEL POIATTI',
      role: 'Google Local Guide',
      text: 'Sem dúvidas a melhor da zona norte! Pizza impecável, atendimento excelente e preço justíssimo. Sou cliente fiel, recomendo a todos!'
    },
    {
      name: 'NANNY SANTOS',
      role: 'Google Local Guide',
      text: 'Pizza muito recheada e atendimento perfeito mesmo quase pra fechar nos atenderam super bem. Super recomendo melhor pizzaria.'
    },
    {
      name: 'DUDU ALMEIDA',
      role: 'Cliente Vip',
      text: 'A massa é leve e o recheio é generoso. O delivery foi super rápido e a pizza chegou quentinha. Virei fã!'
    },
    {
      name: 'MARIA COSTA',
      role: 'Google Local Guide',
      text: 'Ambiente familiar e acolhedor. As pizzas doces são um espetáculo à parte. Recomendo a de Banana com Canela.'
    }
  ];






  selectedCategory: string = 'pizzas';

  // LISTA COMPLETA BASEADA NO PDF
  products: Product[] = [
    // --- PIZZAS SALGADAS (01 a 46) ---
   { 
      id: 36, 
      name: 'PORTUGUESA', 
      description: 'Presunto, ovos, cebola, mussarela e azeitonas.', 
      price: 80.00, 
      category: 'pizzas', 
      image: 'assets/portuguesa.webp', 
      tag: 'Mais Pedida' 
    },
    { 
      id: 14, 
      name: 'CALABRESA', 
      description: 'Calabresa fatiada e cebola.', 
      price: 69.00, 
      category: 'pizzas', 
      image: 'assets/calabresa.webp',
      tag: 'Promoção'
    },
    { 
      id: 27, 
      name: 'MARGUERITA', 
      description: 'Mussarela, rodelas de tomate e manjericão.', 
      price: 69.00, 
      category: 'pizzas', 
      image: 'assets/marguerita.webp' 
    },
    { 
      id: 23, 
      name: 'FRANGO C/ CATUPIRY', 
      description: 'Frango desfiado coberto com o autêntico Catupiry.', 
      price: 80.00, 
      category: 'pizzas', 
      image: 'assets/frango.webp' 
    },
    { 
      id: 29, 
      name: 'MUSSARELA', 
      description: 'Queijo mussarela derretido e azeitonas.', 
      price: 69.00, 
      category: 'pizzas', 
      image: 'assets/mussarela.webp' 
    },

    // --- AS ESPECIAIS (Para quem quer algo diferente) ---
    { 
      id: 39, 
      name: 'QUATRO QUEIJOS', 
      description: 'Catupiry, provolone, gorgonzola e mussarela.', 
      price: 82.00, 
      category: 'pizzas', 
      image: 'assets/quatro-queijo.webp' 
    },
    { 
      id: 5, 
      name: 'A MODA DA CASA', 
      description: 'Bacon, presunto, champignon, palmito e mussarela.', 
      price: 84.00, 
      category: 'pizzas', 
      image: 'assets/bacon.webp',
      tag: 'Chef Recomenda'
    },
    { 
      id: 46, 
      name: 'PARMA (BÚFALA)', 
      description: 'Mussarela de búfala, presunto parma e parmesão.', 
      price: 94.00, 
      category: 'pizzas', 
      image: 'assets/bufula.webp',
      tag: 'Premium'
    },

       { 
      id: 47, 
      name: 'Peperroni', 
      description: 'Pizza com recheio de muçarela coberta com deliciosas rodelas de pepperoni', 
      price: 64.00, 
      category: 'pizzas', 
      image: 'assets/peperoni.webp',
      tag: 'Premium'
    },

    // --- DOCES (As favoritas) ---
    { 
      id: 48, 
      name: 'BANANA', 
      description: 'Pizza com recheio de banana com calda acompanhada de leite condensado e pitadas de canela', 
      price: 80.00, 
      category: 'sobremesas', 
      image: 'assets/banana.webp' 
    },
    { 
      id: 51, 
      name: 'M&MS', 
      description: 'Pizza com recheio de chocolate ao leite coberta com confeitos M&Ms', 
      price: 80.00, 
      category: 'sobremesas', 
      image: 'assets/mm.webp' 
      
    },

        { 
      id: 51, 
      name: 'Chocolate Branco', 
      description: 'Pizza com recheio de chocolate branco ralado, levemente derretido e coberto com coco ralado e leite condensado', 
      price: 80.00, 
      category: 'sobremesas', 
      image: 'assets/branco.webp' 
      
    },

      { 
      id: 51, 
      name: 'Chocolate ', 
      description: 'Pizza com recheio de chocolate ralado, levemente derretido e coberto com morangos e leite condensado', 
      price: 80.00, 
      category: 'sobremesas', 
      image: 'assets/chocolate.webp' 
    },
        { 
      id: 51, 
      name: 'Sonho de valsa', 
      description: 'Pizza com recheio de creme de leite com bombons sonho de valsa acompanhados de leite condensado e cerejas', 
      price: 80.00, 
      category: 'sobremesas', 
      image: 'assets/valsa.webp' 
      
    },
        { 
      id: 51, 
      name: 'Brigadeiro com morango', 
      description: 'Pizza com recheio de brigadeiro coberto com morangos frescos e granulado', 
      price: 80.00, 
      category: 'sobremesas', 
      image: 'assets/morango.webp' 
      
    },

    // --- BEBIDAS ---
    { 
      id: 101, 
      name: 'COCA-COLA', 
      description: 'Refrigerante na garrafa bem gelada.', 
      price: 15.00,  
      category: 'bebidas', 
      image: 'assets/coca.png' 
    },
    { 
      id: 104, 
      name: 'CERVEJA HEINEKEN', 
      description: 'Long neck ou lata (350ml).', 
      price: 12.00, 
      category: 'bebidas', 
      image: 'assets/cerveja.webp' 
    },
    // --- BEBIDAS ---
    { id: 101, name: 'COCA-COLA ZERO 2L', description: '2 litros', price: 15.00, category: 'bebidas', image: 'assets/coca-zero.webp' },
    { id: 102, name: 'GUARANÁ 2L', description: 'Refrigerante Garrafa', price: 14.00, category: 'bebidas', image: 'assets/guarana.webp' },
    { id: 103, name: 'SUCO NATURAL', description: 'Laranja ou Limão (500ml)', price: 12.00, category: 'bebidas', image: 'assets/suco.png' },
    { id: 104, name: 'CERVEJA LATA', description: 'Heineken ou Stella (350ml)', price: 9.00, category: 'bebidas', image: 'assets/stela.png' }
  ];

  constructor() { }

  ngOnInit(): void {
  }

  setCategory(category: string) {
    this.selectedCategory = category;
  }

  get filteredProducts() {
    return this.products.filter(p => p.category === this.selectedCategory);
  }


  
}