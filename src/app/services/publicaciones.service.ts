import { Injectable } from '@angular/core';

import { Publicacion } from '../models/publicacion.model';

@Injectable({
  providedIn: 'root'
})
export class PublicacionesService {

  private publicaciones: Publicacion[] = [];

  constructor() { }

  obtenerPublicaciones(): Publicacion[] {

    return this.publicaciones;

  }

  agregarPublicacion(publicacion: Publicacion) {

    this.publicaciones.push(publicacion);

  }

  eliminarPublicacion(id: number) {

    this.publicaciones = this.publicaciones.filter(
      publicacion => publicacion.id !== id
    );

  }

}