import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Productos } from '../../services/productos';

@Component({
  selector: 'app-search',
  standalone: false,
  templateUrl: './search.html',
  styleUrl: './search.css'
})
export class Search {
  
  constructor( private route: ActivatedRoute,
    public productosService: Productos
  ){}

  ngOnInit(){
    this.route.params
      .subscribe(params => {
        console.log(params['termino'])
        this.productosService.buscarProducto(params['termino']);
      });
  }
}
