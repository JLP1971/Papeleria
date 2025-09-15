import { Component } from '@angular/core';
import { InfoPagina } from '../../services/info-pagina';

@Component({
  selector: 'app-about',
  standalone: false,
  templateUrl: './about.html',
  styleUrls: ['./about.css']
})
export class About {

  constructor( public infoService: InfoPagina){

  }

}