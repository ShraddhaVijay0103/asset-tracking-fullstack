import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
@Injectable({
  providedIn: 'root',
})
export class AlertService {
  apiUrl = environment.baseUrl;

  constructor(private http: HttpClient, private router: Router) {}

  getAlertList() {
    return this.http.get(this.apiUrl + '/Alerts');
  }
}
