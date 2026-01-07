import { Injectable } from "@angular/core";
import { jwtDecode } from "jwt-decode";
@Injectable({
  providedIn: "root",
})
export class AuthService {
  getToken(): string | null {
    return sessionStorage.getItem("token");
  }

  decodeToken(token: string): any {
    try {
      return jwtDecode(token);
    } catch {
      return null;
    }
  }

  isTokenExpired(token: string): boolean {
    const decoded: any = this.decodeToken(token);
    if (!decoded?.exp) return true;
    return Date.now() > decoded.exp * 1000;
  }

  isLoggedIn(): boolean {
    const token = this.getToken();
    if (!token) return false;
    else {
      return true;
    }
  }

  logout() {
    sessionStorage.removeItem("token");
  }
}
