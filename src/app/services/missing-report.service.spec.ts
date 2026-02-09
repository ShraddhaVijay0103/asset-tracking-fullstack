import { TestBed } from '@angular/core/testing';

import { MissingReportService } from './missing-report.service';

describe('MissingReportService', () => {
  let service: MissingReportService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MissingReportService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
