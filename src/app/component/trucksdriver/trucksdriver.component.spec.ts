import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrucksdriverComponent } from './trucksdriver.component';

describe('TrucksdriverComponent', () => {
  let component: TrucksdriverComponent;
  let fixture: ComponentFixture<TrucksdriverComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TrucksdriverComponent]
    });
    fixture = TestBed.createComponent(TrucksdriverComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
