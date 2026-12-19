import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './shell.css'
})


export class App {
  protected readonly isMenuOpen = signal(false);
  protected readonly year = new Date().getFullYear();

  toggleMenu() {
    this.isMenuOpen.update(v => !v);
  }

  closeMenu(trigger?: HTMLButtonElement) {
    this.isMenuOpen.set(false);
    trigger?.focus();
  }

  protected readonly sobreMi = signal({
    nombre: 'Leandro Pacsi',
    github: 'https://github.com/LeandroPacsiM',
    linkedin: 'https://www.linkedin.com/in/leandropacsi27/',
  });
}
