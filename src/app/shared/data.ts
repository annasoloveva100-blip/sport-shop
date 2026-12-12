import {Product} from './product';
import {Category} from './types';
// Типизированный массив моковых товаров.
export const PRODUCTS:Product[]=[
new Product('Футболка Nike Dri-FIT',0,45,Category.TShirt),
new Product('Футболка Adidas Sport',0,39,Category.TShirt),
new Product('Спортивные штаны Nike',0,65,Category.Pants),
new Product('Штаны Adidas Essentials',0,55,Category.Pants),
new Product('Кроссовки Nike Air Max',0,120,Category.Shoes),
new Product('Кроссовки Adidas Run',0,95,Category.Shoes),
new Product('Толстовка Puma',0,75,Category.Hoodie),
new Product('Спортивные шорты',0,30,Category.Shorts),
new Product('Спортивная кепка',0,20,Category.Accessories)];