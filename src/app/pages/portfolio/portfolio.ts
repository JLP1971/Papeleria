import { Component } from '@angular/core';
import { Productos } from '../../services/productos';

@Component({
  selector: 'app-portfolio',
  standalone: false,
  templateUrl: './portfolio.html',
  styleUrls: ['./portfolio.css']
})
export class Portfolio {

  constructor(
    public productos: Productos
  ){
    
  }

}
