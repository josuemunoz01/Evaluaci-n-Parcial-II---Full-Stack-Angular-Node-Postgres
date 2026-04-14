import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { PerfilService } from '../../services/perfil.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './perfil.component.html',
  styleUrls: ['./perfil.component.scss'],
})
// IMPORTANTE: Asegúrate de que la clase se llame PerfilComponent
export class PerfilComponent implements OnInit {
  perfilForm: FormGroup;
  usuarioLogueado: any;
  tienePerfil: boolean = false;
  mensaje: string = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private perfilService: PerfilService,
    private router: Router,
  ) {
    // Definimos las validaciones estrictas solicitadas en la rúbrica
    this.perfilForm = this.fb.group({
      nombre: ['', Validators.required],
      apellido: ['', Validators.required],
      edad: ['', [Validators.required, Validators.min(1)]],
      correo: ['', [Validators.required, Validators.email]],
      telefono: ['', [Validators.required, Validators.pattern('^[0-9]{8}$')]],
    });
  }

  ngOnInit(): void {
    this.usuarioLogueado = this.authService.obtenerUsuarioSesion();

    // Seguridad básica: Si intenta entrar a /perfil sin login, lo pateamos a /login
    if (!this.usuarioLogueado) {
      this.router.navigate(['/login']);
      return;
    }

    this.cargarPerfil();
  }

  cargarPerfil() {
    this.perfilService.obtenerPerfil(this.usuarioLogueado.id).subscribe({
      next: (perfil) => {
        // Si el backend devuelve el perfil, llenamos el formulario y cambiamos el estado
        this.tienePerfil = true;
        this.perfilForm.patchValue(perfil);
      },
      error: (err) => {
        // Si da error 404, significa que es un usuario nuevo sin perfil
        this.tienePerfil = false;
      },
    });
  }

  onSubmit() {
    if (this.perfilForm.invalid) {
      this.perfilForm.markAllAsTouched();
      return;
    }

    // Armamos el objeto tal cual lo espera el backend
    const datosPerfil = {
      ...this.perfilForm.value,
      usuario_id: this.usuarioLogueado.id,
    };

    if (this.tienePerfil) {
      // Flujo de Actualización (PUT)
      this.perfilService.actualizarPerfil(datosPerfil).subscribe({
        next: () => (this.mensaje = '¡Perfil actualizado con éxito!'),
        error: () => (this.mensaje = 'Error al actualizar el perfil.'),
      });
    } else {
      // Flujo de Creación (POST)
      this.perfilService.crearPerfil(datosPerfil).subscribe({
        next: () => {
          this.mensaje = '¡Perfil creado con éxito!';
          this.tienePerfil = true; // Cambiamos el estado para que la próxima vez actualice
        },
        error: () => (this.mensaje = 'Error al crear el perfil.'),
      });
    }
  }

  cerrarSesion() {
    localStorage.removeItem('usuario');
    this.router.navigate(['/login']);
  }
}
