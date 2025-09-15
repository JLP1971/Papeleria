import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Productos } from '../../services/productos';
import { ProductoDescripcion } from '../../interfaces/producto-descripcion.interface';

@Component({
  selector: 'app-item',
  standalone: false,
  templateUrl: './item.html',
  styleUrls: ['./item.css']
})
export class Item {

  producto!: ProductoDescripcion;
  id!: string;

  constructor( private route: ActivatedRoute,
    public productoService: Productos
  ) {

  }

  ngOnInit() {
    this.route.params
      .subscribe( parametros => {
        // console.log(parametros['id']);
        this.productoService.getProducto( parametros['id'])
        .subscribe( (producto: ProductoDescripcion) => {
          // console.log(producto)
          this.producto = producto;
          this.id = parametros['id'];
        })
      })
  }

}
