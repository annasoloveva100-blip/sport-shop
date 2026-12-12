
import {
  Component,
  Input,
  Output,
  EventEmitter
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { ItemComponent } from '../item/item.component';
import { Product } from '../../shared/product';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule, ItemComponent],
  templateUrl: './list.component.html'
})
export class ListComponent {

  @Input() products: Product[] = [];
  @Input() mode: 'shop' | 'cart' = 'shop';

  @Output() delete = new EventEmitter<string>();
  @Output() add = new EventEmitter<Product>();

  // Передача события удаления родительскому компоненту
  onDelete(name: string): void {
    this.delete.emit(name);
  }

  // Передача события добавления родительскому компоненту
  onAdd(product: Product): void {
    this.add.emit(product);
  }
}
