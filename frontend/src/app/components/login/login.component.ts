import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  loginForm: FormGroup;
  mensajeError: string = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
  ) {
    // Definimos el formulario y sus validaciones (campos obligatorios)
    this.loginForm = this.fb.group({
      correo: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }

  onSubmit() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { correo, password } = this.loginForm.value;

    this.authService.login(correo, password).subscribe({
      next: (response) => {
        // Si el login es exitoso, guardamos el usuario y navegamos al perfil
        this.authService.guardarSesion(response.usuario);
        this.router.navigate(['/perfil']);
      },
      error: (error) => {
        // Capturamos el error exacto del backend (ej. "Credenciales incorrectas")
        if (error.status === 401 || error.status === 400) {
          this.mensajeError = error.error.error;
        } else {
          this.mensajeError = 'Error de conexión con el servidor.';
        }
      },
    });
  }
}
