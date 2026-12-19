import { Component, signal } from '@angular/core';
import { ProyectoCard } from '../proyecto-card/proyecto-card';
import { ProyectoService } from '../../services/proyecto.service';

@Component({
  selector: 'app-inicio',
  imports: [ProyectoCard],
  templateUrl: './inicio.html',
  styleUrl: './portfolio-home.css',
})
export class Inicio {
  protected readonly sobreMi = signal({
    nombre: 'Leandro Pacsi',
    descripcion: 'Estudio Ingeniería de Software y me especializo en desarrollo backend. Me interesa cómo se conectan una API, sus reglas de negocio y la base de datos, desde el diseño de los endpoints hasta los permisos de cada usuario.',
    tecnologias: [
      { grupo: 'Backend', herramientas: 'Java, Spring Boot, Spring Security' },
      { grupo: 'Datos', herramientas: 'PostgreSQL, SQL, JPA / Hibernate' },
      { grupo: 'Pruebas y herramientas', herramientas: 'JUnit, Swagger, Docker, Git' }
    ],
    github: 'https://github.com/LeandroPacsiM',
    linkedin: 'https://www.linkedin.com/in/leandropacsi27/',
    email: 'leandropacsi27@gmail.com',
  });

  protected readonly proyectos;

  constructor(private proyectoService: ProyectoService) {
    this.proyectos = this.proyectoService.getProyectos();
  }
}
