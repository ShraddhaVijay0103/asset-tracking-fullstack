import { Injectable } from "@angular/core";
import { CanActivate, CanActivateChild, Router } from "@angular/router";

@Injectable({
  providedIn: "root",
})
export class AuthGuard implements CanActivate, CanActivateChild {
  constructor(private router: Router) {}

  private checkAuth(): boolean {
    const token = sessionStorage.getItem("token");

    if (!token) {
      this.router.navigateByUrl("/auth/login");
      return false;
    }
    return true;
  }

  canActivate(): boolean {
    return this.checkAuth();
  }

  canActivateChild(): boolean {
    return this.checkAuth();
  }
}
