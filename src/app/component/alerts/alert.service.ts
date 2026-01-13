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

  getItem(siteId: any) {
    return this.http.get(`${this.apiUrl}/Alerts`, {
      params: { siteId },
    });
  }
}

// https://localhost:62582/api/Trucks/site/b7d2a4f9-9c11-4e8d-8b44-45f2ea1abc12
// https://localhost:62582/api/Alerts?siteId=b7d2a4f9-9c11-4e8d-8b44-45f2ea1abc12
