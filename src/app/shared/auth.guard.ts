import {inject} from '@angular/core';
import {CanActivateFn,Router} from '@angular/router';
import {UserService} from './user.service';
// Guard защищает магазин и корзину.
export const authGuard:CanActivateFn=()=>{const users=inject(UserService);const router=inject(Router);return users.isLoggedIn()?true:router.createUrlTree(['/login']);};