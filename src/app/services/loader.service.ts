import { Injectable } from "@angular/core";
import Swal from "sweetalert2";

@Injectable({
  providedIn: "root",
})
export class LoaderService {
  show() {
    Swal.fire({
      backdrop: true,
      allowOutsideClick: false,
      allowEscapeKey: false,
      showConfirmButton: false,
      background: "transparent",
      customClass: {
        popup: "only-loader-popup",
      },
      didOpen: () => {
        Swal.showLoading();
      },
    });
  }
  hide() {
    Swal.close();
  }
}
