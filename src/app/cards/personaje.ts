export interface Personaje {
    id: number;
  name: string;
  ki: string;
  maxKi?: string;
  race: string;
  gender: string;
  description: string;
  image: string;
  affiliation?: string;
  transformations?: Transformacion[];
}

export interface Transformacion {
  id: number;
  name: string;
  image: string;
  ki: string;
}

export interface PersonajeDetalle extends Personaje {
  transformations: Transformacion[];
}
