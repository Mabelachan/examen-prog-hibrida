import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';

import { Capacitor } from '@capacitor/core';
import { Camera, MediaResult, MediaType } from '@capacitor/camera';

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
      editable: 'no',
      includeMetadata: true,
    });

    this.imagenPreview = await this.imagenAPersistir(imagen);
  }

  private async imagenAPersistir(imagen: MediaResult): Promise<string> {
    if (imagen.type !== MediaType.Photo) {
      return '';
    }
    if (imagen.thumbnail) {
      const mime = this.mimeDesdeFormato(imagen.metadata?.format);
      return `data:${mime};base64,${imagen.thumbnail}`;
    }
    if (imagen.webPath?.startsWith('data:')) {
      return imagen.webPath;
    }
    if (imagen.webPath) {
      const response = await fetch(imagen.webPath);
      const blob = await response.blob();
      return await this.blobADataUrl(blob);
    }
    if (imagen.uri) {
      const urlNativo = Capacitor.isNativePlatform()
        ? Capacitor.convertFileSrc(imagen.uri)
        : imagen.uri;
      const response = await fetch(urlNativo);
      const blob = await response.blob();
      return await this.blobADataUrl(blob);
    }
    return '';
  }

  private mimeDesdeFormato(formato?: string): string {
    const f = (formato ?? 'jpeg').toLowerCase().replace('jpg', 'jpeg');
    if (f === 'png') {
      return 'image/png';
    }
    if (f === 'gif') {
      return 'image/gif';
    }
    return 'image/jpeg';
  }

  private blobADataUrl(blob: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = () => reject(new Error('No se pudo leer la imagen'));
      reader.readAsDataURL(blob);
    });
  }
  async guardarPublicacion() {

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
  
    await this.publicacionesService.agregarPublicacion(
      nuevaPublicacion
    );
  
    await this.router.navigate(['/lista-publicaciones']);
  
  }

}