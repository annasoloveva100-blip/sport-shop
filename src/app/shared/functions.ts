import {Product} from './product';
// Function declaration.
export function calculateTotal(price:number,count:number):number{return price*count;}
// Function expression.
export const formatPrice=function(price:number):string{return price.toFixed(2)+' €';}
// Перегрузка функции.
export function calculateDiscount(price:number):number;
export function calculateDiscount(price:number,percent:number):number;
export function calculateDiscount(price:number,percent:number=10):number{return price-price*percent/100;}
// Необязательный параметр.
export function createProduct(name:string,price:number,category?:string):Product{return new Product(name,0,price,category);}
// Стрелочная функция.
export const calculateCartTotal=(products:Product[]):number=>products.reduce((sum,p)=>sum+p.SummaProduct,0);