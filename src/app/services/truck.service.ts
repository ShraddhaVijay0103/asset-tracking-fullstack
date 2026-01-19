import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class TruckService {
  apiUrl = environment.baseUrl;

  constructor(private http: HttpClient, private router: Router) {}
  post(body: any) {
    return this.http.post(this.apiUrl + '/Trucks/create', body);
  }
  put(body: any, id: number) {
    return this.http.put(`${this.apiUrl}/Trucks/${id}/assign`, body);
  }
  getTruckList(siteId: any) {
    return this.http.get(`${this.apiUrl}/Trucks/site/${siteId}`);
  }

  getLTruckDropdownList(siteId: any) {
    return this.http.get(`${this.apiUrl}/Trucks/${siteId}/trucks`);
  }
  getDriverDropdownList(siteId: any) {
    return this.http.get(`${this.apiUrl}/Trucks/${siteId}/drivers`);
  }
}
