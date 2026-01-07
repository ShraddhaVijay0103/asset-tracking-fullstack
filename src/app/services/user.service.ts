import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  apiUrl = environment.baseUrl;

  constructor(private http: HttpClient, private router: Router) {}
  siteId = sessionStorage.getItem('siteId');
  saveUser(body: any) {
    return this.http.post(`${this.apiUrl}/admin/users/${this.siteId}`, body);
  }

  getUsers() {
    return this.http.get(this.apiUrl + '/admin/users');
  }

  updateUser(id: string, body: any, siteid: any) {
    return this.http.put<any>(
      `${this.apiUrl}/admin/users/${id}/${siteid}`,
      body
    );
  }

  deleteUser(id: string) {
    return this.http.delete(this.apiUrl + `/admin/users/${id}`);
  }

  getSite() {
    return this.http.get(this.apiUrl + '/Trucks/sites');
  }
  getRoles() {
    return this.http.get(this.apiUrl + '/Trucks/roles');
  }

  postUserLogin(body: any) {
    return this.http.post(this.apiUrl + '/admin/users/login', body);
  }
  changeSite(siteId: any) {
    return siteId;
    this.http.post<any>('https://localhost:62582/api/auth/change-site', {
      siteId,
    });
  }
}
