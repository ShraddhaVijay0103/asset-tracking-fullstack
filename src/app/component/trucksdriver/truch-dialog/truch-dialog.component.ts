import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { forkJoin } from 'rxjs';
import { TruckService } from 'src/app/services/truck.service';
import { UserService } from 'src/app/services/user.service';

import Swal from 'sweetalert2';

export interface TruckPayload {
  truck: string;
  driver: string;
  site: string;
}

@Component({
  selector: 'app-truch-dialog',
  templateUrl: './truch-dialog.component.html',
  styleUrls: ['./truch-dialog.component.scss'],
})
export class TruchDialogComponent implements OnInit {
  form!: FormGroup;
  rfidList: any[] = [];

  sites = ['Dallas North', 'Dallas South', 'Carrollton', 'Plano'];
  statuses = ['IN YARD', 'ON ROUTE', 'LATE'];
  siteList: any[] = [];
  driverList: any[] = [];
  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<TruchDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private apiService: UserService,
    private truckService: TruckService
  ) {}

  ngOnInit(): void {
    this.loadTruckAndDriver();
    this.loadSites();
    this.loadRfid();
    this.form = this.fb.group({
      truck: ['', Validators.required],
      driver: [''],
      site: ['', Validators.required],
      RfidTagId: ['', Validators.required],
    });
  }

  save() {
    const payload: any = {
      truckNumber: this.form.value.truck,
      // driverName: this.form.value.driver,
      siteId: this.form.value.site,
      RfidTagId: this.form.value.RfidTagId,
    };

    this.truckService.post(payload).subscribe({
      next: (response) => {
        console.log('User saved successfully:', response);

        Swal.fire({
          icon: 'success',
          title: 'Truck Added Successfully.',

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
          text: 'User save failed!',
          confirmButtonText: 'Close',
        });
      },
    });
  }

  cancel() {
    this.dialogRef.close();
  }

  loadTruckAndDriver() {
    forkJoin({
      // trucks: this.truckService.getLTruckDropdownList(),
      drivers: this.truckService.getDriverDropdownList(
        sessionStorage.getItem('siteId')
      ),
    }).subscribe({
      next: (res: any) => {
        this.driverList = res.drivers;
      },
      error: (err) => console.error(err),
    });
  }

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

  loadRfid() {
    var siteid = sessionStorage.getItem('siteId');
    this.apiService.getRfid(siteid).subscribe({
      next: (res: any) => {
        this.rfidList = res || [];
        console.log('RFIDs:', this.rfidList);
      },
      error: (err: any) => {
        console.error(err);
        this.rfidList = [];
      },
    });
  }
}

// 2 views are used for security purposes because they provide encapsulation of the name of the table.
//   Data is in the virtual table, not stored permanently. Views display only selected data.

// 3 To control access to rows and columns of data.
