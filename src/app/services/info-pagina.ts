import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { InfoPaginaP } from '../interfaces/info-pagina.interface';


@Injectable({
  providedIn: 'root'
})
export class InfoPagina {
  
  info: InfoPaginaP = {};
  cargada = false;

  equipo: any[] = [];

  constructor(private http: HttpClient){

    // console.log('Info Pagina cargada')
    this.cargarInfo();
    this.cargarEquipo();
   
  }

  private cargarInfo(){
    
    this.http.get('/data/data-pagina.json')
    

    .subscribe( (resp: InfoPaginaP) => {
      this.cargada = true;
      this.info = resp;

      // console.log(resp)
    })

  }

    private cargarEquipo(){
    
    this.http.get('https://angular-html-197f0-default-rtdb.firebaseio.com/equipo.json')
    

    .subscribe( (resp: any) => {
      
      this.equipo = resp;

      // console.log(resp)
    })

  }
}
