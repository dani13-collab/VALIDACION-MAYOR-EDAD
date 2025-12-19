import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, ReactiveFormsModule],
})
export class HomePage {

  form: FormGroup;
  mensajeExito = '';

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      fechaNacimiento: ['', [Validators.required, this.validarEdad]]
    });
  }

  validarEdad(control: AbstractControl) {
    const fechaNacimiento = new Date(control.value);
    const hoy = new Date();

    let edad = hoy.getFullYear() - fechaNacimiento.getFullYear();
    const mes = hoy.getMonth() - fechaNacimiento.getMonth();

    if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNacimiento.getDate())) {
      edad--;
    }

    return edad >= 18 ? null : { menorEdad: true };
  }

  registrar() {
    this.mensajeExito = '';

    if (this.form.invalid) {
      return;
    }

    this.mensajeExito = 'Registro exitoso. Eres mayor de edad.';
    console.log('Fecha de nacimiento:', this.form.value.fechaNacimiento);
  }

  get fechaNacimiento() {
    return this.form.get('fechaNacimiento');
  }
}

