import {Component,EventEmitter,Input,Output} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {Product} from '../../shared/product';
import {RegisterData} from '../../shared/types';
@Component({selector:'app-myform',standalone:true,imports:[CommonModule,FormsModule],templateUrl:'./myform.component.html'})
export class MyFormComponent{
 @Input() mode:'register'|'product'='register';
 @Output() registerSubmit=new EventEmitter<RegisterData>();
 @Output() productSubmit=new EventEmitter<Product>();
 name='';email='';password='';productName='';price=15;category='Спортивная одежда';
 submitRegister():void{this.registerSubmit.emit({name:this.name,email:this.email,password:this.password});}
 submitProduct():void{this.productSubmit.emit(new Product(this.productName,0,Number(this.price),this.category));}
}