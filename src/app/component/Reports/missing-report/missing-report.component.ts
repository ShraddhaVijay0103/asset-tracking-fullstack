import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';
import { MissingReportService } from 'src/app/services/missing-report.service';

@Component({
  selector: 'app-missing-report',
  templateUrl: './missing-report.component.html',
  styleUrls: ['./missing-report.component.css'],
})
export class MissingReportComponent implements OnInit, AfterViewInit {
  siteId = 'a3f1c1e2-5b89-4c9e-9c23-12a4f7b67890';

  loading = false;
  error = '';

  showAdvanced = false;
  selectedDate: Date | null = null;

  displayedColumns = [
    'truck',
    'driver',
    'equipment',
    'type',
    'time',
    'missing',
    'recovered',
  ];

  dataSource = new MatTableDataSource<any>([]);

  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private service: MissingReportService) {}

  ngOnInit() {
    this.load();
  }

  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
  }

  // =========================
  // LOAD ALL DATA
  // =========================
  load() {
    this.loading = true;

    this.service.getMissingReport(this.siteId).subscribe({
      next: (res) => {
        this.dataSource.data = res.rows || [];
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load report';
        this.loading = false;
      },
    });
  }

  // =========================
  // QUICK SEARCH
  // =========================
  applyFilter(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.dataSource.filter = value.trim().toLowerCase();
  }

  // =========================
  // ADVANCED TOGGLE
  // =========================
  toggleAdvanced() {
    this.showAdvanced = !this.showAdvanced;
    this.selectedDate = null;
  }

  // =========================
  // DATE FILTER API CALL
  // =========================
  applyDateFilter() {
    if (!this.selectedDate) return;

    const d = new Date(this.selectedDate);
    const dateStr =
      d.getFullYear() +
      '-' +
      String(d.getMonth() + 1).padStart(2, '0') +
      '-' +
      String(d.getDate()).padStart(2, '0');

    this.service.getMissingCaseByDate(this.siteId, dateStr).subscribe((res) => {
      this.dataSource.data = res.rows || [];
    });
  }

  clearDateFilter() {
    this.selectedDate = null;
    this.load();
  }

  // =========================
  // CSV DOWNLOAD
  // =========================
  downloadCSV() {
    const rows = this.dataSource.filteredData;

    if (!rows.length) {
      alert('No data to export');
      return;
    }

    const header = [
      'Truck',
      'Driver',
      'Equipment',
      'Type',
      'Time',
      'Missing',
      'Recovered',
    ];

    const csvRows = rows.map((r: any) => [
      r.truckNumber,
      r.driver,
      r.equipment,
      r.equipmentType,
      r.missingDetectedTime,
      r.missingStatus,
      r.recoveredStatus,
    ]);

    const csv = [header, ...csvRows].map((e) => e.join(',')).join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'missing-equipment-report.csv';
    a.click();

    window.URL.revokeObjectURL(url);
  }
}
