import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ButtonsBar } from './buttons-bar';

describe('ButtonsBar', () => {
  let component: ButtonsBar;
  let fixture: ComponentFixture<ButtonsBar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonsBar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ButtonsBar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
