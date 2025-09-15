import { Component } from '@angular/core';
import { InfoPagina } from '../../services/info-pagina';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrls: ['./header.css'],
})
export class Header {
  constructor(public _servicio: InfoPagina, private router: Router) {}

  buscarProducto(termino: string) {
    if ( termino.length < 1 ) {return};
    this.router.navigate(['/search',termino]);
    // console.log(termino);
  
  }
}
