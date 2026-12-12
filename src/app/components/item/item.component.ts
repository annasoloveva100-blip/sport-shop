
import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnChanges,
  SimpleChanges,
  OnInit,
  DoCheck,
  AfterContentInit,
  AfterContentChecked,
  AfterViewInit,
  AfterViewChecked,
  OnDestroy
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Product } from '../../shared/product';
import { ProductService } from '../../shared/product.service';

@Component({
  selector: 'app-item',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './item.component.html'
})
export class ItemComponent implements
  OnChanges,
  OnInit,
  DoCheck,
  AfterContentInit,
  AfterContentChecked,
  AfterViewInit,
  AfterViewChecked,
  OnDestroy {

  // Получаем товар от родительского компонента
  @Input({ required: true }) item!: Product;

  // Определяем режим отображения товара
  @Input() mode: 'shop' | 'cart' = 'shop';

  // События для передачи данных родительскому компоненту
  @Output() delete = new EventEmitter<string>();
  @Output() add = new EventEmitter<Product>();

  constructor(private productService: ProductService) {}

  // 1. Вызывается при изменении входных параметров
  ngOnChanges(changes: SimpleChanges): void {
    console.log('[Item] ngOnChanges', changes);
  }

  // 2. Вызывается при инициализации компонента
  ngOnInit(): void {
    console.log('[Item] ngOnInit');
  }

  // 3. Вызывается при проверке изменений
  ngDoCheck(): void {
    console.log('[Item] ngDoCheck');
  }

  // 4. Вызывается после инициализации переданного содержимого
  ngAfterContentInit(): void {
    console.log('[Item] ngAfterContentInit');
  }

  // 5. Вызывается после проверки переданного содержимого
  ngAfterContentChecked(): void {
    console.log('[Item] ngAfterContentChecked');
  }

  // 6. Вызывается после инициализации представления
  ngAfterViewInit(): void {
    console.log('[Item] ngAfterViewInit');
  }

  // 7. Вызывается после проверки представления
  ngAfterViewChecked(): void {
    console.log('[Item] ngAfterViewChecked');
  }

  // 8. Вызывается перед уничтожением компонента
  ngOnDestroy(): void {
    console.log('[Item] ngOnDestroy — очистка компонента');
  }

  // Добавление товара в корзину
  addToCart(): void {
    this.add.emit(this.item);
  }

  // Изменение количества товара
  quantityChanged(value: number): void {
    this.productService.updateQuantity(
      this.item.NameProduct,
      Number(value)
    );
  }

  // Удаление товара
  remove(): void {
    this.delete.emit(this.item.NameProduct);
  }
}
