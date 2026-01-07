import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  apiUrl = environment.baseUrl; // e.g. https://localhost:62582/api

  constructor(private http: HttpClient, private router: Router) {}

  getAlerts() {
    return this.http.get(`${this.apiUrl}/Alerts`);
  }

  getLiveGateEventt() {
    return this.http.get(`${this.apiUrl}/GateEvents/live`);
  }

  // ✅ Equipment Summary
  getMissingEquipmentSummary(siteId: string): Observable<any> {
    return this.http.get<any>(
      `${this.apiUrl}/Equipment/${siteId}/missing-equipment-summary`
    );
  }

  // ✅ Equipment List
  getMissingEquipment(siteId: string): Observable<any> {
    return this.http.get<any>(
      `${this.apiUrl}/Equipment/${siteId}/missing-equipment`
    );
  }
  getQuickAlerts(siteId: any) {
    return this.http.get<any>(
      `${this.apiUrl}/Equipment/${siteId}/quick-alerts`
    );
  }
}
