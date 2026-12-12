
// Injectable — позволяет внедрять сервис через Dependency Injection.
import { Injectable } from '@angular/core';

// HttpClient отправляет запросы на сервер.
import { HttpClient } from '@angular/common/http';

// Инструменты RxJS для обработки асинхронных запросов.
import { Observable, of, throwError } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';

import { RegisterData, User } from './types';

// Ответ сервера при регистрации.
interface RegisterResponse {
  message: string;
  user: User;
}

// Ответ сервера при авторизации.
interface LoginResponse {
  message: string;
  token: string;
  user: User;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {

  // Адрес нашего Backend.
  private apiUrl = 'http://localhost:3000/api/auth';

  // Ключи для хранения данных текущей сессии.
  private readonly tokenKey = 'sport_shop_token';
  private readonly userKey = 'sport_shop_user';
  private readonly expiryKey = 'sport_shop_expiry';

  constructor(private http: HttpClient) {}

  // Регистрация пользователя через Backend.
  register(data: RegisterData): Observable<User> {
    return this.http.post<RegisterResponse>(
      `${this.apiUrl}/register`,
      data
    ).pipe(
      map(response => response.user)
    );
  }

  // Авторизация пользователя через Backend.
  login(email: string, password: string): Observable<boolean> {
    return this.http.post<LoginResponse>(
      `${this.apiUrl}/login`,
      { email, password }
    ).pipe(
      tap(response => {
        // Сохраняем токен и данные пользователя.
        localStorage.setItem(this.tokenKey, response.token);
        localStorage.setItem(
          this.userKey,
          JSON.stringify(response.user)
        );

        // Срок действия токена — 2 часа.
        localStorage.setItem(
          this.expiryKey,
          String(Date.now() + 2 * 60 * 60 * 1000)
        );
      }),

      map(() => true),

      // Если сервер вернул ошибку, вход не выполнен.
      catchError(() => of(false))
    );
  }

  // Выход из аккаунта.
  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
    localStorage.removeItem(this.expiryKey);
  }

  // Получение текущего пользователя.
  getCurrentUser(): User | null {
    if (!this.isLoggedIn()) {
      return null;
    }

    const userData = localStorage.getItem(this.userKey);

    if (!userData) {
      return null;
    }

    try {
      return JSON.parse(userData) as User;
    } catch {
      this.logout();
      return null;
    }
  }

  // Проверка наличия действующей клиентской сессии.
  isLoggedIn(): boolean {
    const token = localStorage.getItem(this.tokenKey);
    const expiry = Number(localStorage.getItem(this.expiryKey));

    if (!token || !expiry || Date.now() >= expiry) {
      this.logout();
      return false;
    }

    return true;
  }
}
