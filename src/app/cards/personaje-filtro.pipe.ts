import { Pipe, PipeTransform } from '@angular/core';
import { Personaje } from './personaje';

@Pipe({
  name: 'personajeFiltro',
  standalone: true
})

export class PersonajeFiltroPipe implements PipeTransform {

  transform(personajes: Personaje[], filtro: string): Personaje[] {

    if (!personajes) {
      return [];
    }

    if (!filtro) {
      return personajes;
    }

    filtro = filtro.toLowerCase();

    return personajes.filter(personaje =>
      personaje.name.toLowerCase().includes(filtro)
    );

  }

}