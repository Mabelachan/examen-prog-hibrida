import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

import { Publicacion } from '../models/publicacion.model';

const CLAVE_PUBLICACIONES = 'publicaciones_json';

@Injectable({
  providedIn: 'root'
})
export class PublicacionesService {

  private publicaciones: Publicacion[] = [];
  private readonly cargaInicial: Promise<void>;

  constructor() {
    this.cargaInicial = this.restaurarDesdePreferencias();
  }

  /** Espera a que se haya leído Preferences  */
  async asegurarCarga(): Promise<void> {
    await this.cargaInicial;
  }

  private async restaurarDesdePreferencias(): Promise<void> {
    try {
      const { value } = await Preferences.get({ key: CLAVE_PUBLICACIONES });
      if (!value) {
        return;
      }
      const datos = JSON.parse(value) as unknown;
      if (Array.isArray(datos)) {
        this.publicaciones = datos as Publicacion[];
      }
    } catch {
      this.publicaciones = [];
    }
  }

  private async persistir(): Promise<void> {
    await Preferences.set({
      key: CLAVE_PUBLICACIONES,
      value: JSON.stringify(this.publicaciones),
    });
  }

  obtenerPublicaciones(): Publicacion[] {
    return this.publicaciones;
  }

  async agregarPublicacion(publicacion: Publicacion): Promise<void> {
    this.publicaciones.push(publicacion);
    await this.persistir();
  }

  async eliminarPublicacion(id: number): Promise<void> {
    this.publicaciones = this.publicaciones.filter(
      (publicacion) => publicacion.id !== id
    );
    await this.persistir();
  }

}
