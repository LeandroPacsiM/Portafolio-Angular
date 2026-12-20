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
      const toggle = fixture.nativeElement.querySelector('button[aria-controls="opciones-tema"]') as HTMLButtonElement;
      const options = fixture.nativeElement.querySelector('#opciones-tema') as HTMLElement;
      for (const [label, preference] of [['Claro', 'light'], ['Oscuro', 'dark'], ['Sistema', null]] as const) {
        toggle.click();
        fixture.detectChanges();
        expect(toggle.getAttribute('aria-expanded')).toBe('true');
        const option = Array.from(options.querySelectorAll('button')).find(button => button.textContent?.trim().startsWith(label))!;
        option.click();
        fixture.detectChanges();
        expect(root.getAttribute('data-theme')).toBe(preference);
        expect(storage.getItem('portfolio-theme')).toBe(preference);
        expect(toggle.getAttribute('aria-expanded')).toBe('false');
        expect(option.getAttribute('aria-pressed')).toBe('true');
      }
    } finally {
      root.removeAttribute('data-theme');
      storage.removeItem('portfolio-theme');
    }
  });
});
