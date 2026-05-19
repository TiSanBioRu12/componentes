import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-producto',
  templateUrl: './producto.page.html',
  styleUrls: ['./producto.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, IonicModule],
})
export class ProductoPage implements OnInit {
  formProducto: FormGroup;

  constructor(private fb: FormBuilder) {
    this.formProducto = this.fb.group({
      nombre: ['', [Validators.required]],
      precio: ['', [Validators.required, Validators.min(0.01)]],
      stock: ['', [Validators.required, Validators.pattern(/^[0-9]+$/)]],
      codigo: [
        '',
        [Validators.required, Validators.pattern(/^[a-zA-Z0-9]{8}$/)],
      ],
    });
  }

  ngOnInit() {}

  guardar() {
    if (this.formProducto.valid) {
      console.log('✅ Producto registrado:');
      console.log(this.formProducto.value);
    } else {
      console.log('❌ Formulario inválido');
    }
  }

  // Getters para acceder fácil a los campos en el HTML
  get nombre() {
    return this.formProducto.get('nombre');
  }
  get precio() {
    return this.formProducto.get('precio');
  }
  get stock() {
    return this.formProducto.get('stock');
  }
  get codigo() {
    return this.formProducto.get('codigo');
  }
}
