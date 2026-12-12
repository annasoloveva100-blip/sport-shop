import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { ShopComponent } from './components/shop/shop.component';
import { CartComponent } from './components/cart/cart.component';
import { authGuard } from './shared/auth.guard';
export const routes: Routes = [
{path:'',pathMatch:'full',redirectTo:'shop'},
{path:'login',component:LoginComponent},
{path:'register',component:RegisterComponent},
{path:'shop',component:ShopComponent,canActivate:[authGuard]},
{path:'cart',component:CartComponent,canActivate:[authGuard]},
{path:'**',redirectTo:'shop'}];