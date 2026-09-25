import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BotonFloPage } from './boton-flo.page';

describe('BotonFloPage', () => {
  let component: BotonFloPage;
  let fixture: ComponentFixture<BotonFloPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(BotonFloPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
