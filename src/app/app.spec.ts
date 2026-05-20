import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the club name', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Fit Harbor');
  });

  it('should switch the page copy by language', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const buttons = compiled.querySelectorAll<HTMLButtonElement>('.language-switcher__button');

    buttons[1].click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(compiled.querySelector('.hero__lead')?.textContent).toContain('mensalidade acessível');

    buttons[2].click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(compiled.querySelector('.hero__lead')?.textContent).toContain('membresía accesible');
  });
});
