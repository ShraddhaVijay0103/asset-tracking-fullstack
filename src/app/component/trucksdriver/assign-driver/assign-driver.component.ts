import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { forkJoin } from 'rxjs';

import { UserService } from 'src/app/services/user.service';
import { TruckService } from 'src/app/services/truck.service';
import Swal from 'sweetalert2';
export interface TruckPayload {
  truck: string;
  driver: string;
  site: string;
}

@Component({
  selector: 'app-assign-driver',
  templateUrl: './assign-driver.component.html',
  styleUrls: ['./assign-driver.component.scss'],
})
export class AssignDriverComponent implements OnInit {
  form!: FormGroup;

  sites = ['Dallas North', 'Dallas South', 'Carrollton', 'Plano'];
  statuses = ['IN YARD', 'ON ROUTE', 'LATE'];
  siteList: any[] = [];
  truckList: any[] = [];
  driverList: any[] = [];
  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<AssignDriverComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private apiService: UserService,
    private truckService: TruckService
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      truck: ['', Validators.required],
      driver: ['', Validators.required],
      site: ['', Validators.required],
    });

    this.loadTruckAndDriver();
    this.loadSites();
    this.loadTruckAndDriverr();
  }

  // save() {
  //   const truckId = this.form.value.truck;

  //   const selectedTruck = this.truckList.find(
  //     (t: any) => t.truckId === truckId
  //   );
  //   const payload: any = {
  //     truckNumber: selectedTruck.truckNumber,
  //     driverName: this.form.value.driver,
  //     siteId: this.form.value.site,
  //   };

  //   this.truckService.put(payload, this.form.value.truck).subscribe({
  //     next: (response) => {
  //       console.log('User saved successfully:', response);
  //       alert('User saved successfully!');
  //       this.dialogRef.close(true);
  //     },
  //     error: (err) => {
  //       console.error('Error saving user:', err);
  //       alert('User save failed!');
  //     },
  //   });
  // }

  save() {
    const truckId = this.form.value.truck;

    const selectedTruck = this.truckList.find(
      (t: any) => t.truckId === truckId
    );
    const payload: any = {
      truckNumber: selectedTruck.truckNumber,
      driverName: this.form.value.driver,
      siteId: this.form.value.site,
    };

    this.truckService.put(payload, this.form.value.truck).subscribe({
      next: (response) => {
        console.log('User saved successfully:', response);

        Swal.fire({
          icon: 'success',
          title: ' Added Successfully.',

          confirmButtonText: 'OK',
          allowOutsideClick: false,
          backdrop: true,
          customClass: {
            confirmButton: 'swal-gradient-btn',
          },
          buttonsStyling: false,
        }).then(() => {
          this.dialogRef.close(response);
        });
      },

      error: () => {
        Swal.fire({
          icon: 'error',
          title: 'Failed',
          text: ' failed!',
          confirmButtonText: 'Close',
        });
      },
    });
  }

  cancel() {
    this.dialogRef.close();
  }

  // loadTruckAndDriver() {
  //   forkJoin({
  //     // trucks: this.truckService.getLTruckDropdownList(),
  //     drivers: this.truckService.getDriverDropdownList(),
  //   }).subscribe({
  //     next: (res: any) => {
  //       // this.truckList = res.trucks;
  //       this.driverList = res;
  //     },
  //     error: (err) => console.error(err),
  //   });
  // }

  loadSites() {
    this.apiService.getSite().subscribe({
      next: (res: any) => {
        this.siteList = res || [];
        console.log('Sites:', this.siteList);
      },
      error: (err) => {
        console.error(err);
        this.siteList = [];
      },
    });
  }

  loadTruckAndDriver() {
    this.truckService.getDriverDropdownList().subscribe({
      next: (res: any) => {
        this.driverList = res;
        console.log('Sites:', this.siteList);
      },
      error: (err) => {
        console.error(err);
        this.siteList = [];
      },
    });
  }

  loadTruckAndDriverr() {
    this.truckService.getLTruckDropdownList().subscribe({
      next: (res: any) => {
        this.truckList = res;
      },
      error: (err) => {
        console.error(err);
      },
    });
  }
}
