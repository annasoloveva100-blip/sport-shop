
// enum — категории товаров.
export enum Category {
  TShirt = 'Футболки',
  Pants = 'Штаны',
  Shoes = 'Кроссовки',
  Hoodie = 'Толстовки',
  Shorts = 'Шорты',
  Accessories = 'Аксессуары'
}

// Tuple — кортеж [название, цена].
export type ProductInfo = [string, number];

// Пользователь без пароля.
// Пароль не передаётся и не хранится в Angular.
export interface User {
  id: number;
  name: string;
  email: string;
}

// Данные, которые пользователь вводит при регистрации.
export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

// Демонстрация типов TypeScript.
export const exampleBoolean: boolean = false;
export const exampleNumber: number = 49.99;
export const exampleString: string = 'Sport T-shirt';
export const exampleArray: Array<string> = ['Футболка', 'Штаны'];
export const exampleTuple: ProductInfo = ['Кроссовки', 89.99];

export let unknownValue: any = 'Неизвестный тип';
export let emptyValue: null = null;
export let notAssigned: undefined = undefined;

export function showTypeExamples(): void {
  console.log(
    exampleBoolean,
    exampleNumber,
    exampleString,
    exampleArray,
    exampleTuple,
    unknownValue,
    emptyValue,
    notAssigned
  );
}
