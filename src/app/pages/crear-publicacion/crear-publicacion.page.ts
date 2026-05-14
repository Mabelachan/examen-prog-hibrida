import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';

import { Camera } from '@capacitor/camera';

import { PublicacionesService } from 'src/app/services/publicaciones.service';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';


@Component({
  selector: 'app-crear-publicacion',
  templateUrl: './crear-publicacion.page.html',
  styleUrls: ['./crear-publicacion.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonicModule,
    ReactiveFormsModule
  ]
})
export class CrearPublicacionPage {

  formulario: FormGroup;
  imagenPreview: string = '';
  
  constructor(
    private fb: FormBuilder,
    private publicacionesService: PublicacionesService,
    private router: Router
  ){
    
    this.formulario = this.fb.group({

      titulo: [
        '',
        [
          Validators.required,
          Validators.minLength(5)
        ]
      ],

      descripcion: [
        '',
        [
          Validators.required,
          Validators.minLength(20)
        ]
      ]

    });

  }
  async tomarFoto() {

    const imagen = await Camera.takePhoto({
      quality: 90,
      editable: 'no'
    });

    this.imagenPreview = imagen.webPath ?? imagen.uri ?? '';

  }
  guardarPublicacion() {

    if (this.formulario.invalid) {
  
      this.formulario.markAllAsTouched();
      return;
  
    }
  
    const nuevaPublicacion = {
  
      id: Date.now(),
  
      ...this.formulario.value,
  
      fecha: new Date().toISOString(),
  
      imagen: this.imagenPreview
  
    };
  
    this.publicacionesService.agregarPublicacion(
      nuevaPublicacion
    );
  
    this.router.navigate(['/lista-publicaciones']);
  
  }

}