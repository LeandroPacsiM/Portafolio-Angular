import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';
import { LucideArrowUpRight, LucideCodeXml, LucideMenu, LucideMoon, LucideSun, LucideX } from '@lucide/angular';

type ThemePreference = 'system' | 'light' | 'dark';
const themeKey = 'portfolio-theme';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, LucideArrowUpRight, LucideCodeXml, LucideMenu, LucideMoon, LucideSun, LucideX],
  templateUrl: './app.html',
  styleUrl: './shell.css'
})


export class App {
  private readonly document = inject(DOCUMENT);
  private readonly systemTheme = this.document.defaultView?.matchMedia?.('(prefers-color-scheme: dark)');
  private readonly systemIsDark = signal(this.systemTheme?.matches ?? false);
  protected readonly isMenuOpen = signal(false);
  protected readonly theme = signal<ThemePreference>(this.initialTheme());
  protected readonly isDark = computed(() => this.theme() === 'system' ? this.systemIsDark() : this.theme() === 'dark');
  protected readonly year = new Date().getFullYear();

  constructor() {
    const onSystemChange = (event: MediaQueryListEvent) => this.systemIsDark.set(event.matches);
    this.systemTheme?.addEventListener('change', onSystemChange);
    inject(DestroyRef).onDestroy(() => this.systemTheme?.removeEventListener('change', onSystemChange));
  }

  private initialTheme(): ThemePreference {
    const theme = this.document.documentElement.dataset['theme'];
    return theme === 'light' || theme === 'dark' ? theme : 'system';
  }

  protected toggleTheme() {
    this.chooseTheme(this.isDark() ? 'light' : 'dark');
  }

  protected chooseTheme(theme: ThemePreference) {
    this.theme.set(theme);
    const root = this.document.documentElement;
    if (theme === 'system') root.removeAttribute('data-theme');
    else root.dataset['theme'] = theme;

    try {
      const storage = this.document.defaultView?.localStorage;
      if (theme === 'system') storage?.removeItem(themeKey);
      else storage?.setItem(themeKey, theme);
    } catch {
      // The selected theme still applies for this page.
    }
  }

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
