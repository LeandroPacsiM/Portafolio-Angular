import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('lets visitors override the system theme and return to it', () => {
    const fixture = TestBed.createComponent(App);
    const root = document.documentElement;
    const storage = window.localStorage;
    try {
      fixture.detectChanges();
      const toggle = fixture.nativeElement.querySelector('.theme-button') as HTMLButtonElement;
      const reset = fixture.nativeElement.querySelector('.theme-reset') as HTMLButtonElement;
      const first = toggle.getAttribute('aria-label') === 'Activar modo claro' ? 'light' : 'dark';
      for (const preference of [first, first === 'light' ? 'dark' : 'light']) {
        toggle.click();
        fixture.detectChanges();
        expect(root.getAttribute('data-theme')).toBe(preference);
        expect(storage.getItem('portfolio-theme')).toBe(preference);
        expect(toggle.getAttribute('aria-label')).toBe(preference === 'light' ? 'Activar modo oscuro' : 'Activar modo claro');
      }
      reset.click();
      fixture.detectChanges();
      expect(root.hasAttribute('data-theme')).toBe(false);
      expect(storage.getItem('portfolio-theme')).toBeNull();
      expect(reset.getAttribute('aria-pressed')).toBe('true');
    } finally {
      root.removeAttribute('data-theme');
      storage.removeItem('portfolio-theme');
    }
  });
});
