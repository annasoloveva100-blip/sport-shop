
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, tap } from 'rxjs';
import { Product } from './product';

interface ProductResponse {
  id: number;
  name: string;
  price: number;
  count: number;
  category: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private apiUrl = 'http://localhost:3000/api/products';

  private products: Product[] = [];
  private cart: Product[] = [];

  constructor(private http: HttpClient) {}

  // Получение товаров из SQLite.
  getProducts(): Observable<Product[]> {
    return this.http.get<ProductResponse[]>(this.apiUrl).pipe(
      map(items =>
        items.map(item =>
          new Product(item.name, 0, item.price, item.category)
        )
      ),
      tap(products => {
        this.products = products;
      })
    );
  }

  getCart(): Product[] {
    return this.cart;
  }

  addProduct(product: Product): void {
    const found = this.cart.find(
      p => p.NameProduct === product.NameProduct
    );

    if (found) {
      found.increase();
    } else {
      this.cart.push(
        new Product(
          product.NameProduct,
          1,
          product.PriceProduct,
          product.Category
        )
      );
    }
  }

  delete(name: string): void {
    this.cart = this.cart.filter(
      p => p.NameProduct !== name
    );
  }

  updateQuantity(name: string, count: number): void {
    const product = this.cart.find(
      p => p.NameProduct === name
    );

    if (product) {
      product.CountProduct = Number.isFinite(count)
        ? Math.max(1, Math.floor(count))
        : 1;

      product.updateSum();
    }
  }

  getTotal(): number {
    return this.cart.reduce(
      (sum, product) => sum + product.SummaProduct,
      0
    );
  }
}
