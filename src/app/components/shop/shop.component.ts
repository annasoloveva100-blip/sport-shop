
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../shared/product';
import { ProductService } from '../../shared/product.service';
import { ListComponent } from '../list/list.component';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [
    CommonModule,
    ListComponent
  ],
  templateUrl: './shop.component.html'
})
export class ShopComponent implements OnInit, OnDestroy {

  NewProduct: Product[] = [];
  message = '';

  constructor(private productservice: ProductService) {}

  // Загрузка каталога из SQLite.
  ngOnInit(): void {
    console.log('[Shop parent] ngOnInit');

    this.productservice.getProducts().subscribe({
      next: (products) => {
        this.NewProduct = products;
        console.log('Товары загружены из SQLite:', products);
      },
      error: (error) => {
        console.error('Ошибка загрузки товаров:', error);
        this.message = 'Не удалось загрузить товары. Проверьте сервер.';
      }
    });
  }

  // Добавление товара в корзину.
  addToCart(product: Product): void {
    this.productservice.addProduct(product);
    this.message = product.NameProduct + ' добавлен(а) в корзину';
  }

  ngOnDestroy(): void {
    console.log('[Shop] ngOnDestroy');
  }
}
