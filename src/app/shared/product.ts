// Класс Product — тема «Классы TypeScript».
export class Product {
  NameProduct:string; CountProduct:number; PriceProduct:number; SummaProduct:number; Category:string;
  constructor(NameProduct:string,CountProduct:number=0,PriceProduct:number=15,Category:string='Другое'){
    this.NameProduct=NameProduct; this.CountProduct=CountProduct; this.PriceProduct=PriceProduct;
    this.SummaProduct=PriceProduct*CountProduct; this.Category=Category;
  }
  increase():void{this.CountProduct++;this.updateSum();}
  decrease():void{if(this.CountProduct>1){this.CountProduct--;this.updateSum();}}
  updateSum():void{this.SummaProduct=this.PriceProduct*this.CountProduct;}
  delete():void{this.CountProduct=0;this.updateSum();}
  addItem(count:number=1):void{if(count>0){this.CountProduct+=count;this.updateSum();}}
}