import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

import { Publicacion } from 'src/app/models/publicacion.model';
import { FormatoFechaPipe } from 'src/app/pipes/formato-fecha-pipe';

@Component({
  selector: 'app-publicacion-card',
  templateUrl: './publicacion-card.component.html',
  styleUrls: ['./publicacion-card.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, FormatoFechaPipe],
})
export class PublicacionCardComponent {

  @Input() publicacion!: Publicacion;

  @Output() eliminar = new EventEmitter<number>();

  eliminarPublicacion() {
    this.eliminar.emit(this.publicacion.id);
  }

}