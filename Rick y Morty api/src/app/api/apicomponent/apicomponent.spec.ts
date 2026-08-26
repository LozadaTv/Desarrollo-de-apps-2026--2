import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Apicomponent } from './apicomponent';

describe('Apicomponent', () => {
  let component: Apicomponent;
  let fixture: ComponentFixture<Apicomponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Apicomponent],
    }).compileComponents();

    fixture = TestBed.createComponent(Apicomponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
