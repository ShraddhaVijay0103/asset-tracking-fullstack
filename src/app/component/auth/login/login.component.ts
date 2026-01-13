import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LoaderService } from 'src/app/services/loader.service';
import { UserService } from 'src/app/services/user.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  loginForm: FormGroup;
  showPassword = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private apiService: UserService,
    private loader: LoaderService
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  get f() {
    return this.loginForm.controls;
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  // 🔓 JWT DECODE FUNCTION
  private decodeToken(token: string): any {
    try {
      const payload = token.split('.')[1];
      const decodedPayload = atob(payload);
      return JSON.parse(decodedPayload);
    } catch (error) {
      console.error('Invalid token');
      return null;
    }
  }

  onSubmit() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loader.show();

    this.apiService.postUserLogin(this.loginForm.value).subscribe({
      next: (res: any) => {
        this.loader.hide();

        const token = res.token;
        const userId = res.user.userId;

        sessionStorage.setItem('userId', userId);
        // 🔐 Store token
        sessionStorage.setItem('token', token);

        // 🔍 Decode token
        const decoded = this.decodeToken(token);

        // 📌 Store required values
        if (decoded) {
          if (decoded.Site) {
            sessionStorage.setItem('siteId', decoded.Site);
          }

          if (decoded.Role) {
            sessionStorage.setItem('role', decoded.Role);
          }

          if (decoded.email) {
            sessionStorage.setItem('email', decoded.email);
          }

          if (decoded.UserName) {
            sessionStorage.setItem('userName', decoded.UserName);
          }
        }

        Swal.fire({
          icon: 'success',
          title: 'Login Successful',
          showConfirmButton: false,
          timer: 1200,
          timerProgressBar: true,
          allowOutsideClick: false,
        });

        setTimeout(() => {
          this.router.navigateByUrl('/dashboard');
        }, 1200);
      },

      error: () => {
        this.loader.hide();

        Swal.fire({
          icon: 'error',
          title: 'Invalid Email Or Password',
          allowOutsideClick: false,
          confirmButtonColor: '#3c5471ff',
        });
      },
    });
  }
}
