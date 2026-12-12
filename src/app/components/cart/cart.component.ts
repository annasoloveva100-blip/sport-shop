import {Component,OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {Product} from '../../shared/product';
import {ProductService} from '../../shared/product.service';
import {ListComponent} from '../list/list.component';
@Component({selector:'app-cart',standalone:true,imports:[CommonModule,ListComponent],templateUrl:'./cart.component.html'})
export class CartComponent implements OnInit{
 cartProducts:Product[]=[];
 constructor(public productService:ProductService){}
 ngOnInit():void{this.cartProducts=this.productService.getCart();console.log('[Cart] ngOnInit');}
 deleteProduct(name:string):void{this.productService.delete(name);this.cartProducts=this.productService.getCart();}
 get total():number{return this.productService.getTotal();}
}