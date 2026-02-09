import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class MissingReportService {
  apiUrl = environment.baseUrl;

  constructor(private http: HttpClient) {}

  getMissingReport(siteId: string) {
    return this.http.get<any>(
      `${this.apiUrl}/reports/report/missing-equipment-cases/${siteId}`,
    );
  }

  getMissingCaseByDate(siteId: string, date: string) {
    return this.http.get<any>(
      `${this.apiUrl}/reports/report/missing-equipment-case-by-date/${siteId}`,
      {
        params: { date: date },
      },
    );
  }
}
