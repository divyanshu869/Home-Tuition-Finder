import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BecomeTutor } from './become-tutor';

describe('BecomeTutor', () => {
  let component: BecomeTutor;
  let fixture: ComponentFixture<BecomeTutor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BecomeTutor],
    }).compileComponents();

    fixture = TestBed.createComponent(BecomeTutor);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
