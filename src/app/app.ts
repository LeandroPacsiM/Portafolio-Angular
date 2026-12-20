import { Component, inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';

type ThemePreference = 'system' | 'light' | 'dark';
const themeKey = 'portfolio-theme';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './shell.css'
})


export class App {
  private readonly document = inject(DOCUMENT);
  protected readonly isMenuOpen = signal(false);
  protected readonly isThemeOpen = signal(false);
  protected readonly theme = signal<ThemePreference>(this.initialTheme());
  protected readonly themes: ReadonlyArray<{ value: ThemePreference; label: string }> = [
    { value: 'system', label: 'Sistema' },
    { value: 'light', label: 'Claro' },
    { value: 'dark', label: 'Oscuro' },
  ];
  protected readonly year = new Date().getFullYear();

  private initialTheme(): ThemePreference {
    const theme = this.document.documentElement.dataset['theme'];
    return theme === 'light' || theme === 'dark' ? theme : 'system';
  }

  protected toggleThemeOptions() {
    this.closeMenu();
    this.isThemeOpen.update(open => !open);
  }

  protected closeThemeOptions(trigger?: HTMLButtonElement) {
    this.isThemeOpen.set(false);
    trigger?.focus();
  }

  protected onThemeFocusOut(event: FocusEvent, container: HTMLElement) {
    if (!container.contains(event.relatedTarget as Node | null)) this.closeThemeOptions();
  }

  protected chooseTheme(theme: ThemePreference, trigger: HTMLButtonElement) {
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
    this.closeThemeOptions(trigger);
  }

  toggleMenu() {
    this.closeThemeOptions();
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
