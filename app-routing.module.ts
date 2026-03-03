/* app-routing.module.ts — Req #2: canActivate: [AuthGuard] */
import { NgModule }             from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard }            from './auth/auth.guard';
import { LoginPageComponent }   from './pages/login-page/login-page.component';
import { HomePageComponent }    from './pages/home-page/home-page.component';
import { VotesPageComponent }   from './pages/votes-page/votes-page.component';

const routes: Routes = [
  { path: 'login',  component: LoginPageComponent },
  { path: 'tareas', component: HomePageComponent,  canActivate: [AuthGuard] },  /* Req #2 */
  { path: 'votos',  component: VotesPageComponent, canActivate: [AuthGuard] },  /* Req #2 */
  { path: '',       redirectTo: 'tareas', pathMatch: 'full' },
  { path: '**',     redirectTo: 'tareas' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
