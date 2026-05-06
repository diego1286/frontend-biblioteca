import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ejemplar } from './ejemplar';

describe('Ejemplar', () => {
  let component: Ejemplar;
  let fixture: ComponentFixture<Ejemplar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ejemplar],
    }).compileComponents();

    fixture = TestBed.createComponent(Ejemplar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
