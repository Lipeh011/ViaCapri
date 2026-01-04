import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  
  const router = inject(Router);
  const platformId = inject(PLATFORM_ID); 

  // 4. VERIFIQUE SE ESTÁ NO NAVEGADOR
  if (isPlatformBrowser(platformId)) {
    
    // --- Estamos no NAVEGADOR ---
    // É seguro checar o localStorage
    const isLogged = localStorage.getItem('usuario_logado');
  
    if (isLogged) {
      // 5. Logado? Pode passar.
      return true;
    } else {
      // 6. Não logado? Vá para /login.
      router.navigate(['/login']);
      return false;
    }

  } else {
    
    // --- Estamos no SERVIDOR (SSR) ---
    // localStorage não existe. Não podemos saber se o usuário está logado.
    // A única coisa segura a fazer é redirecionar para o login.
    router.navigate(['/login']);
    return false;
  }
};