import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';
@Injectable({
  providedIn: 'root',
})
export class GateprocessingService {
  apiUrl = environment.baseUrl;

  constructor(private http: HttpClient, private router: Router) {}

  getAlerts() {
    return this.http.get(this.apiUrl + 'Alerts');
  }
  getLiveGateEventt() {
    return this.http.get(this.apiUrl + 'GateEvents');
  }
}
