import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Producto } from '../interfaces/producto.interface';

@Injectable({
  providedIn: 'root',
})
export class Productos {
  cargada = true;
  productos: any[] = [];
  productosFiltrado: any[] = [];

  constructor(private http: HttpClient) {
    // console.log('Info Pagina cargada')
    // this.cargarInfo();
    this.cargarProductos();
  }

  private cargarProductos(): Promise<void> {
    return new Promise<void>((resolve, reject) => {
      this.http
        .get('https://angular-html-197f0-default-rtdb.firebaseio.com/productos_idx.json')
        .subscribe({
          next: (resp: any) => {
            this.cargada = false;
            this.productos = resp;
            resolve(); // ahora TypeScript sabe que no se espera un valor
          },
          error: (err) => {
            console.error('Error al cargar productos', err);
            reject(err);
          },
        });
    });
  }

  getProducto(id: string) {
    return this.http.get(
      `https://angular-html-197f0-default-rtdb.firebaseio.com/productos/${id}.json`
    );
  }

  buscarProducto(termino: string) {
    if (this.productos.length === 0) {
      // cargar productos
      this.cargarProductos().then(() => {
        // ejecutar después de tener los productos
        // Aplicar filtro
        this.filtrarProductos(termino);
      });
    } else {
      // aplicar el filtro
      this.filtrarProductos(termino);
    }
  }

  private filtrarProductos(termino: string) {
    // console.log(this.productos);
    this.productosFiltrado = [];

    termino = termino.toLocaleLowerCase();

    this.productos.forEach((prod) => {
      const tituloLower = prod.titulo.toLocaleLowerCase();

      if (prod.categoria.indexOf(termino) >= 0 || tituloLower.indexOf(termino) >= 0) {
        this.productosFiltrado.push(prod);
      }
    });
  }
}
