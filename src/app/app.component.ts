import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';
import { SqliteService } from './services/sqlite.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent {
  constructor(
    private sqliteService: SqliteService
  ) {
  
    this.inicializarApp() ;
  
  }
  async inicializarApp() {

    await this.sqliteService.inicializarBD();
  
  }
}
