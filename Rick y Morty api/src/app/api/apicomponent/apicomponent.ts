import { Component, signal } from '@angular/core';
import { Data } from '../../services/data';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  imports: [CommonModule],
  selector: 'app-apicomponent',
  styleUrl: './apicomponent.css',
  templateUrl: './apicomponent.html',
})
export class Apicomponent {

  constructor(private dataService: Data) {}

  personajes = signal<any[]>([]);

  ngOnInit() {
    this.dataService.obtenerPersonajes().subscribe((response: any) => {
      this.personajes.set(response.results); // de esta forma no imprime todo el objeto, sino solo el arreglo de personajes
      console.log(this.personajes());
    });
  }



  eliminarPersonaje(id: number) {
    this.personajes.update((lista) => lista.filter((personaje) => personaje.id !== id));
  }

}
