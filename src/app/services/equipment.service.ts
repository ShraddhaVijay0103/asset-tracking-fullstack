import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class EquipmentService {
  apiUrl = environment.baseUrl;

  constructor(
    private http: HttpClient,
    private router: Router,
  ) {}

  getAlerts() {
    return this.http.get(this.apiUrl + 'Alerts');
  }
  getLEquipment(page: number, pageSize: number): Observable<any> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('pageSize', pageSize.toString());

    return this.http.get<any>(this.apiUrl + 'Equipment', { params });
  }

  getcheckoutdata(): Observable<any> {
    return this.http.get(this.apiUrl + '/Trucks/EquipmentAssignments');
  }

  getmissingDtaa(): Observable<any> {
    return this.http.get(this.apiUrl + '/Trucks/MissingEquipmentData');
  }

  getLEquipmenttype() {
    return this.http.get(this.apiUrl + 'admin/equipment-types');
  }
  getLRfidTags() {
    return this.http.get(this.apiUrl + 'admin/rfid');
  }

  post(id: any, body: any) {
    return this.http.post(this.apiUrl + 'Equipment', body);
  }

  updateMissingEquipmentInvestigation(siteId: string, payload: any) {
    return this.http.put(
      `${this.apiUrl}/Equipment/${siteId}/missing-equipment-investigation`,
      payload,
    );
  }

  getCheckoutInStatus(siteId: any): Observable<any> {
    const url = `${this.apiUrl}/Trucks/site/${siteId}/complete-status`;
    return this.http.get<any>(url);
  }
}
