import { inject } from '@angular/core';
import { CanActivateFn, Routes } from '@angular/router';
import { I18n } from './i18n/i18n';
import { Lang } from './i18n/locales';
import { Home } from './pages/home';

/** Define o idioma da página antes de ela ser ativada (funciona também no prerender). */
const useLang =
  (lang: Lang): CanActivateFn =>
  () => {
    inject(I18n).use(lang);
    return true;
  };

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'pt' },
  { path: 'pt', component: Home, canActivate: [useLang('pt')] },
  { path: 'en', component: Home, canActivate: [useLang('en')] },
  // Próxima etapa: { path: 'pt/projetos', ... } e { path: 'en/projects', ... }
  { path: '**', redirectTo: 'pt' },
];
