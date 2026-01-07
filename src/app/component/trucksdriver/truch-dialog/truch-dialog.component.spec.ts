import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TruchDialogComponent } from './truch-dialog.component';

describe('TruchDialogComponent', () => {
  let component: TruchDialogComponent;
  let fixture: ComponentFixture<TruchDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TruchDialogComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TruchDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
