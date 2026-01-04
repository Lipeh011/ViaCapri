import { Routes } from '@angular/router';
import { MeuPerfil } from './telas/meu-perfil/meu-perfil'; 
import { Home } from './telas/home/home';
import { Login } from './telas/login/login'; // Login do ADMIN
import { AdminPainel } from './telas/admin-painel/admin-painel';
import { GestaoUsuarios } from './telas/gestao-usuarios/gestao-usuarios';
import { LoginCliente } from './telas/login-cliente/login-cliente'; 
import { Registro } from './telas/registro/registro'; 
import { ClientePainel } from './telas/cliente-painel/cliente-painel';
import { HistoricoPedidos } from './telas/historico-pedidos/historico-pedidos'; 
// --- Importe os DOIS guardiões ---
import { authGuard } from './guards/auth-guard'; // Guardião do ADMIN
import { clienteGuard } from './guards/cliente-guard'; // Novo Guardião do CLIENTE

export const routes: Routes = [

  // --- Rotas Públicas ---
  { path: '',
    component:
    Home }, // A nova página inicial

  { path: 'login-cliente',
    component: 
    LoginCliente
     },
  { path: 'registro',
    component:
    Registro
   },
  { path: 'login-admin',
     component: 
     Login 
    }, 

  // --- Rotas do 
  // Cliente Logado ---
  {path: 'meu-painel',
    component: ClientePainel,
    canActivate: [clienteGuard] // Protegido pelo novo guardião
  },

  {
  path: 'historico-pedidos',
  component: HistoricoPedidos,
  canActivate: [clienteGuard] // Protegido pelo mesmo guardião
},
{
  path: 'meu-perfil',
  component: MeuPerfil,
  canActivate: [clienteGuard] // Protegido!
},

  // --- Rotas do Admin Logado ---
  {
    path: 'admin-painel',
    component: AdminPainel,
    canActivate: [authGuard] // Protegido pelo guardião antigo
  },
  {
    path: 'gestao-usuarios',
    component: GestaoUsuarios,
    canActivate: [authGuard] // Protegido pelo guardião antigo
  },

  // --- Redirecionamentos ---
  { path: '**', redirectTo: '' } // Se não achar, volta para a Home
];