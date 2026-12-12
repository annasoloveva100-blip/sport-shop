
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { UserService } from '../../shared/user.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.component.html'
})
export class LoginComponent {

  email = '';
  password = '';
  message = '';

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  login(formValid: boolean | null): void {
    if (!formValid) {
      return;
    }

    // Отправляем email и пароль на сервер.
    this.userService.login(this.email, this.password)
      .subscribe(success => {

        if (success) {
          // При успешном входе открываем магазин.
          this.router.navigate(['/shop']);
        } else {
          this.message = 'Неверный email или пароль. Сначала зарегистрируйтесь.';
        }

      });
  }
}
