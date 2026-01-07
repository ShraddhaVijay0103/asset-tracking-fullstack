import { Injectable } from "@angular/core";
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
} from "@angular/common/http";
import { Observable } from "rxjs";
import { finalize } from "rxjs/operators";
import { LoaderService } from "./loader.service";

@Injectable()
export class LoaderInterceptor implements HttpInterceptor {
  constructor(private loader: LoaderService) {}

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    // Show loader for outgoing requests
    try {
      this.loader.show();
    } catch (e) {
      // guard in case loader is not available
    }

    return next.handle(req).pipe(
      finalize(() => {
        try {
          this.loader.hide();
        } catch (e) {}
      })
    );
  }
}
