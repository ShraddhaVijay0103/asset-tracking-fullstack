import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MissingReportComponent } from './missing-report.component';

describe('MissingReportComponent', () => {
  let component: MissingReportComponent;
  let fixture: ComponentFixture<MissingReportComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MissingReportComponent]
    });
    fixture = TestBed.createComponent(MissingReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
