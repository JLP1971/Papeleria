import { Component } from '@angular/core';
import { InfoPagina } from '../../services/info-pagina';

@Component({
  selector: 'app-footer',
  standalone: false,
  templateUrl: './footer.html',
  styleUrls: ['./footer.css']
})
export class Footer {
  year: number = new Date().getFullYear();

  constructor( public _servicio: InfoPagina){
  
    }
  

}
