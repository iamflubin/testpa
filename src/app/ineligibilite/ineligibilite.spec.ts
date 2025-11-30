import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ineligibilite } from './ineligibilite';

describe('Ineligibilite', () => {
  let component: Ineligibilite;
  let fixture: ComponentFixture<Ineligibilite>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ineligibilite]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ineligibilite);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
