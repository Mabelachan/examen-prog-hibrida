import { Injectable } from '@angular/core';

/*
 * --------------------------------------------------------------------------
 * Código SQLite anterior, lo cambié por Preferences
 * --------------------------------------------------------------------------
 *
 * import {
 *   CapacitorSQLite,
 *   SQLiteConnection,
 *   SQLiteDBConnection
 * } from '@capacitor-community/sqlite';
 *
 * @Injectable({ providedIn: 'root' })
 *
 * export class SqliteService {
 *
 *   private sqlite: SQLiteConnection;
 *   private db!: SQLiteDBConnection;
 *
 *   constructor() {
 *
 *     this.sqlite = new SQLiteConnection( CapacitorSQLite );
 *
 *   }
 *
 *   async inicializarBD() {
 *
 *     this.db = await this.sqlite.createConnection(
 *       'publicacionesDB',
 *       false,
 *       'no-encryption',
 *       1,
 *       false
 *     );
 *
 *     await this.db.open();
 *     await this.crearTablas();
 *
 *   }
 *
 *   async crearTablas() {
 *
 *     const query = `
 *
 *       CREATE TABLE IF NOT EXISTS publicaciones (
 *
 *         id INTEGER PRIMARY KEY NOT NULL,
 *         titulo TEXT NOT NULL,
 *         descripcion TEXT NOT NULL,
 *         fecha TEXT NOT NULL,
 *         imagen TEXT NOT NULL
 *
 *       );
 *
 *     `;
 *
 *     await this.db.execute(query);
 *
 *   }
 *
 *   obtenerDB() {
 *     return this.db;
 *   }
 * }
 *
 * --------------------------------------------------------------------------
 */

@Injectable({ providedIn: 'root' })
export class SqliteService {

  constructor() {}

  async inicializarBD(): Promise<void> {
    /* Antes: abría SQLite y creaba tablas. Ahora no hace nada. */
  }

}
