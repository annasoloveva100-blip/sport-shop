import {Component} from '@angular/core';
import {CommonModule} from '@angular/common';
import {Router,RouterLink,RouterOutlet} from '@angular/router';
import {UserService} from '../shared/user.service';
import {ProductService} from '../shared/product.service';
@Component({selector:'app-root',standalone:true,imports:[CommonModule,RouterOutlet,RouterLink],templateUrl:'./app.component.html'})
export class AppComponent{
 constructor(public userService:UserService,public productService:ProductService,private router:Router){}
 logout():void{this.userService.logout();this.router.navigate(['/login']);}
}