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
    // const truckId = this.form.value.truck;

    // const selectedTruck = this.truckList.find(
    //   (t: any) => t.truckId === truckId
    // );
    const payload: any = {
      truckId: this.form.value.truck,
      driverId: this.form.value.driver,
      // siteId: this.form.value.site,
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
    var siteid = sessionStorage.getItem('siteId');
    this.truckService.getDriverDropdownList(siteid).subscribe({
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
    var siteid = sessionStorage.getItem('siteId');
    this.truckService.getLTruckDropdownList(siteid).subscribe({
      next: (res: any) => {
        this.truckList = res;
      },
      error: (err) => {
        console.error(err);
      },
    });
  }
}

// A stored procedure is a prepared SQL code that you can save,
// so the code can be reused over and over again.So, whenever you need to execute the query,
// instead of calling it you can just call the stored procedure. You can also pass parameters to
//  a stored procedure,A stored procedures can accept input and output
// parameters. Stored procedures can return multiple values using output parameters.

// Types of Stored Procedure

// 1)System Defined Stored Procedure
// These stored procedures are already defined in SQL Server. These are physically stored in hidden SQL Server Resource Database. This procedure starts with the
// sp_ prefix. Hence we don't use this prefix when naming user-defined procedures. Here is a list of some useful system defined procedure.

// 1)sp_rename=>  It is used to rename a database object like stored procedure, views, table etc.

// 2)sp_help=>  It provides details on any database object.

// 2)User-Defined Stored Procedure
// These procedures are created by the user for own actions.
//  These can be created in all system databases except the Resource database or in a user-defined database.

// 3)CLR Stored Procedure
// CLR stored procedure is a special type of procedure that is based on the CLR (Common Language Runtime) in .net framework. CLR integration of procedure was
// introduced with SQL Server 2008 and allow for the procedure to be coded in one of .NET languages like C#, Visual Basic and F#. I will discuss the CLR stored
// procedure later.

// 18)Differences between Stored Procedure and User Defined Function in SQL Server

// User Defined Function                                                          Stored Procedure

// 1)Function must return a value.	                                      1) Stored Procedure may or not return values.

// 2)Will allow only Select statements, it will not allow                  2)Can have select statements as well as DML statements such as insert, update,
// us to use DML statements.                                               delete and so on

// 3)It will allow only input parameters, doesn't support output parameters.	3)   It can have both input and output parameters.

// 4)It will not allow us to use try-catch blocks.	                              4) For exception handling we can use try catch blocks.

// 5)Transactions are not allowed within functions.	                    5)Can use transactions within Stored Procedures.

// 6)We can use only table variables, it will not allow using temporary tables.	6)Can use both table variables as well as temporary table in it.

// 7)Functions can be called from a select statement.	7)Procedures can't be called from Select/Where/Having and so on statements. Execute/Exec statement can be used to call/execute Stored Procedure.

// UNION	                                                                    UNION ALL
// 1)It combines the result set from multiple tables and returns      1) It combines the result set from multiple tables and returns all records into a single result set.
// distinct records into a single result set.

// 2)Following is the basic syntax of UNION ALL operator:                       2)Following is the basic syntax of UNION operator:
//  SELECT column_list FROM table1                                                                  SELECT column_list FROM table1
// UNION ALL                                                                                             UNION
//  SELECT column_list FROM table2;                                                                 SELECT column_list FROM table2;

// 3)It has a default feature to eliminate the duplicate rows from the output.	3)It has no feature to eliminate the duplicate rows from the output.

// 4)Its performance is slow because it takes time to find and then
// remove duplicate records.	                                               4)Its performance is fast because it does not eliminate the duplicate rows.

// 5)Most database users prefer to use this operator.	                     5)Most database users do not prefer to use this operator.
