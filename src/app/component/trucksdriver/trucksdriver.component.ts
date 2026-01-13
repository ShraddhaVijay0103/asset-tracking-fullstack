import { Component, OnInit, AfterViewInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

import { TruchDialogComponent } from './truch-dialog/truch-dialog.component';
import { AssignDriverComponent } from './assign-driver/assign-driver.component';
import { TruckService } from 'src/app/services/truck.service';

@Component({
  selector: 'app-trucksdriver',
  templateUrl: './trucksdriver.component.html',
  styleUrls: ['./trucksdriver.component.css'],
})
export class TrucksdriverComponent implements OnInit, AfterViewInit {
  /** TABLE COLUMNS (MUST MATCH HTML) */
  displayedColumns: string[] = [
    'truckNumber',
    'driverName',
    'siteName',
    'RFID',
  ];

  /** MATERIAL DATA SOURCE */
  dataSource = new MatTableDataSource<any>([]);

  /** MATERIAL REFERENCES */
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private dialog: MatDialog, private truckService: TruckService) {}

  ngOnInit(): void {
    this.loadTrucks();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;

    /** GLOBAL SEARCH */
    this.dataSource.filterPredicate = (data: any, filter: string) => {
      const term = filter.trim().toLowerCase();
      return (
        (data.truckNumber ?? '').toLowerCase().includes(term) ||
        (data.driverName ?? '').toLowerCase().includes(term) ||
        (data.siteName ?? '').toLowerCase().includes(term)
      );
    };
  }

  /** LOAD DATA */
  loadTrucks(): void {
    var siteId = sessionStorage.getItem('siteId');
    this.truckService.getTruckList(siteId).subscribe({
      next: (res: any) => {
        console.log('Truck API response:', res);
        this.dataSource.data = res || [];
      },
      error: (err) => {
        console.error(err);
        this.dataSource.data = [];
      },
    });
  }

  /** SEARCH */
  applyFilter(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.dataSource.filter = value.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  /** ADD TRUCK */
  openAddTruck(): void {
    const ref = this.dialog.open(TruchDialogComponent, {
      width: '500px',
    });

    ref.afterClosed().subscribe((res) => {
      if (res) {
        this.loadTrucks();
      }
    });
  }

  /** ASSIGN DRIVER */
  openAssignDDriver(): void {
    const ref = this.dialog.open(AssignDriverComponent, {
      width: '500px',
    });

    ref.afterClosed().subscribe((res) => {
      if (res) {
        this.loadTrucks();
      }
    });
  }
}
