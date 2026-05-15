import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { AlertController } from '@ionic/angular';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { addOutline } from 'ionicons/icons';

import { Publicacion } from 'src/app/models/publicacion.model';
import { PublicacionCardComponent } from 'src/app/components/publicacion-card/publicacion-card.component';
import { PublicacionesService } from 'src/app/services/publicaciones.service';

@Component({
  selector: 'app-lista-publicaciones',
  templateUrl: './lista-publicaciones.page.html',
  styleUrls: ['./lista-publicaciones.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonicModule,
    PublicacionCardComponent
  ]
})
export class ListaPublicacionesPage {

  publicaciones: Publicacion[] = [];

  constructor(
    private publicacionesService: PublicacionesService,
    private alertController: AlertController,
    private router: Router
  ) {
    addIcons({ addOutline });
  }

  irCrearPublicacion(): void {
    void this.router.navigate(['/crear-publicacion']);
  }

  async ionViewWillEnter() {
    await this.publicacionesService.asegurarCarga();
    this.publicaciones =
      this.publicacionesService.obtenerPublicaciones();
  }

  async eliminarPublicacion(id: number) {

    const alerta = await this.alertController.create({
  
      header: 'Confirmar eliminación',
      message: '¿Desea eliminar esta publicación?',
      buttons: [
  
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Eliminar',
          handler: async () => {
            await this.publicacionesService.eliminarPublicacion(id);
            this.publicaciones =
              this.publicacionesService.obtenerPublicaciones();
          }
        }
      ]
    });
    await alerta.present();
  }

}