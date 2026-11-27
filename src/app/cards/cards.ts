import { Component, OnInit, ChangeDetectorRef } from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DragonballService } from './dragonball.service';
import { Personaje, PersonajeDetalle, Transformacion } from './personaje';
import { PersonajeFiltroPipe } from './personaje-filtro.pipe';
import { Descripcion } from './descripcion/descripcion';

@Component({
  selector: 'app-cards',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule,
    PersonajeFiltroPipe,
    Descripcion
  ],

  templateUrl: './cards.html'
})

export class Cards implements OnInit {

  personajes: Personaje[] = [];

  listFilter: string = '';

  cargando: boolean = true;

  error: string = '';

   // Almacenar los detalles de cada personaje
  detalles: Record<number, PersonajeDetalle> = {};


  // Controlar las consultas individuales
  cargandoDetalle: Record<number, boolean> = {};

  errorDetalle: Record<number, boolean> = {};

  // Índice de la transformación seleccionada
  indicesTransformacion: Record<number, number> = {};

  // Personaje seleccionado para mostrar su descripción
  personajeSeleccionado: Personaje | null = null;

  constructor(
    private dragonball: DragonballService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.cargarPersonajes();
  }

  cargarPersonajes(): void {

    this.cargando = true;
    this.error = '';

    this.dragonball.getPersonajes().subscribe({

      next: (respuesta) => {

        this.personajes = respuesta.items;

        this.cargando = false;

        this.cdr.markForCheck();

      },

      error: (err) => {

        console.error('Error al consultar la API:', err);

        this.error = 'No se pudieron cargar los personajes.';

        this.cargando = false;

        this.cdr.markForCheck();

      }

    });

  }

    // Consultar detalles de un personaje
  cargarDetalle(personaje: Personaje): void {

    const id = personaje.id;

    // Evitar consultas repetidas
    if (this.detalles[id] || this.cargandoDetalle[id]) {

      return;

    }

    this.cargandoDetalle = {
      ...this.cargandoDetalle,
      [id]: true
    };

    this.errorDetalle = {
      ...this.errorDetalle,
      [id]: false
    };


    this.dragonball.getPersonaje(id).subscribe({

      next: (respuesta) => {

        // Guardar los detalles del personaje
        this.detalles = {
          ...this.detalles,
          [id]: respuesta
        };

        this.cargandoDetalle = {
          ...this.cargandoDetalle,
          [id]: false
        };

        this.cdr.markForCheck();

      },

      error: (err) => {

        console.error(
          'Error al obtener los detalles:',
          err
        );

        this.cargandoDetalle = {
          ...this.cargandoDetalle,
          [id]: false
        };

        this.errorDetalle = {
          ...this.errorDetalle,
          [id]: true
        };

        this.cdr.markForCheck();

      }

    });

  }


  // Obtener las transformaciones
  obtenerTransformaciones(personaje: Personaje): Transformacion[] {

    return this.detalles[personaje.id]?.transformations || [];

  }


  // Comprobar si tiene transformaciones
  tieneTransformaciones(personaje: Personaje): boolean {

    return this.obtenerTransformaciones(personaje).length > 0;

  }


  // Obtener la transformación seleccionada
  transformacionActual(personaje: Personaje): Transformacion | null {

    const transformaciones = this.obtenerTransformaciones(personaje);

    const indice = this.indicesTransformacion[personaje.id];

    if (indice === undefined || !transformaciones.length) {

      return null;

    }

    return transformaciones[indice] || null;

  }


  // Obtener imagen actual
  imagenActual(personaje: Personaje): string {

    const transformacion = this.transformacionActual(personaje);

    return transformacion?.image || personaje.image;

  }


  // Obtener nombre actual
  nombreActual(personaje: Personaje): string {

    const transformacion = this.transformacionActual(personaje);

    return transformacion?.name || personaje.name;

  }


  // Obtener Ki actual
  kiActual(personaje: Personaje): string {

    const transformacion = this.transformacionActual(personaje);

    return transformacion?.ki || personaje.ki;

  }


  // Siguiente transformación
  siguienteTransformacion(personaje: Personaje): void {

    const transformaciones = this.obtenerTransformaciones(personaje);

    const total = transformaciones.length;

    if (total === 0) return;

    const id = personaje.id;

    const actual = this.indicesTransformacion[id];

    const siguiente = actual === undefined
      ? 0
      : (actual + 1) % total;

    this.indicesTransformacion = {
      ...this.indicesTransformacion,
      [id]: siguiente
    };

    this.cdr.markForCheck();

  }


  // Transformación anterior
  anteriorTransformacion(personaje: Personaje): void {

    const transformaciones = this.obtenerTransformaciones(personaje);

    const total = transformaciones.length;

    if (total === 0) return;

    const id = personaje.id;

    const actual = this.indicesTransformacion[id];

    const anterior = actual === undefined
      ? total - 1
      : (actual - 1 + total) % total;

    this.indicesTransformacion = {
      ...this.indicesTransformacion,
      [id]: anterior
    };

    this.cdr.markForCheck();

  }


  // Regresar a la forma original
  volverFormaBase(personaje: Personaje): void {

    const copia = { ...this.indicesTransformacion };

    delete copia[personaje.id];

    this.indicesTransformacion = copia;

    this.cdr.markForCheck();

  }

// Abrir descripción del personaje
abrirDescripcion(personaje: Personaje): void {

  this.personajeSeleccionado = personaje;

  // También solicitar sus detalles y transformaciones
  this.cargarDetalle(personaje);

  this.cdr.markForCheck();

}


// Cerrar descripción
cerrarDescripcion(): void {

  this.personajeSeleccionado = null;

  this.cdr.markForCheck();

}


  trackById(index: number, personaje: Personaje): number {
    return personaje.id;
  }

}