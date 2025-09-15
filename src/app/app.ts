import { Component, signal } from '@angular/core';
import { InfoPagina } from './services/info-pagina';
import { Productos } from './services/productos';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('portfolio');

  constructor( public infoPaginaService: InfoPagina,
              public productos: Productos ){

  }
}
