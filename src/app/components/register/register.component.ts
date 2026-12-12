
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

import { MyFormComponent } from '../myform/myform.component';
import { UserService } from '../../shared/user.service';
import { RegisterData } from '../../shared/types';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, MyFormComponent, RouterLink],
  templateUrl: './register.component.html'
})
export class RegisterComponent {

  message = '';
  isError = false;

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  register(data: RegisterData): void {

    // Отправляем данные пользователя на сервер.
    this.userService.register(data).subscribe({

      // Если сервер успешно сохранил пользователя.
      next: () => {
        this.isError = false;
        this.message = 'Регистрация успешна. Перейдите ко входу.';

        this.router.navigate(['/login']);
      },

      // Если сервер вернул ошибку.
      error: (error) => {
        this.isError = true;

        if (error.status === 409) {
          this.message = 'Пользователь с таким email уже зарегистрирован.';
        } else {
          this.message = error.error?.message ||
            'Ошибка регистрации. Проверьте подключение к серверу.';
        }
      }

    });
  }
}
