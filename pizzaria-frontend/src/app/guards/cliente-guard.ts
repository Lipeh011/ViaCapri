import { inject, PLATFORM_ID } from '@angular/core'; // 1. Importe PLATFORM_ID
import { isPlatformBrowser } from '@angular/common'; // 2. Importe isPlatformBrowser
import { CanActivateFn, Router } from '@angular/router';

// 3. Confira o nome da função (deve bater com o nome do arquivo)
export const clienteGuard: CanActivateFn = (route, state) => {

  const router = inject(Router);
  const platformId = inject(PLATFORM_ID); // 4. Injete o Platform ID

  // 5. VERIFIQUE SE ESTÁ NO NAVEGADOR
  if (isPlatformBrowser(platformId)) {

    // --- Estamos no NAVEGADOR ---
    // 6. Procure pelo "cliente_logado" (diferente do admin)
    const isLogged = localStorage.getItem('cliente_logado');

    if (isLogged) {
      // 7. Logado? Pode passar para /meu-painel.
      return true;
    } else {
      // 8. Não logado? Vá para /login-cliente.
      router.navigate(['/login-cliente']);
      return false;
    }

  } else {

    // --- Estamos no SERVIDOR (SSR) ---
    router.navigate(['/login-cliente']);
    return false;
  }
};