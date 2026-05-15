import { Component } from '@angular/core';
import { Capacitor } from '@capacitor/core';
import { StatusBar, Style } from '@capacitor/status-bar';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';
// import { SqliteService } from './services/sqlite.service';
import { PublicacionesService } from './services/publicaciones.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent {
  constructor(
    // private sqliteService: SqliteService,
    private publicacionesService: PublicacionesService
  ) {
    void this.inicializarApp();
    void this.configurarBarraEstadoNativa();
  }

  async inicializarApp() {
    // await this.sqliteService.inicializarBD();
    await this.publicacionesService.asegurarCarga();
  }

  private async configurarBarraEstadoNativa() {
    if (!Capacitor.isNativePlatform()) {
      return;
    }
    try {
      await StatusBar.setStyle({ style: Style.Dark });
    } catch {
     
    }
    try {
      await StatusBar.setOverlaysWebView({ overlay: true });
    } catch {
      
    }
  }
}
