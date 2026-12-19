import { Component, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface Captura {
  url: string;
  descripcion: string;
}

export interface TechTag {
  nombre: string;
  color: string;
}

export interface Proyecto {
  titulo: string;
  descripcion: string;
  slug: string;
  linkGithub: string;
  linkDemo?: string;
  linkVideoDemo?: string;
  repositoriosAdicionales?: { nombre: string; url: string }[];
  tecnologias: TechTag[];
  capturas: Captura[];
  enDesarrollo?: boolean;
}

@Component({
  selector: 'app-proyecto-card',
  imports: [RouterLink],
  templateUrl: './proyecto-card.html',
  styleUrl: './project-preview.css'
})
export class ProyectoCard {
  data = input.required<Proyecto>();
  indice = input<number>();
  destacado = input(false);
  protected readonly portadaFallida = signal(false);
}
