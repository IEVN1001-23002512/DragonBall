import { Component, Input, Output, EventEmitter } from '@angular/core';

import { CommonModule } from '@angular/common';

import { Personaje } from '../personaje';

@Component({

  selector: 'app-descripcion',

  standalone: true,

  imports: [
    CommonModule
  ],

  templateUrl: './descripcion.html'

})

export class Descripcion {

  @Input() personaje: Personaje | null = null;

  @Output() cerrar = new EventEmitter<void>();

}