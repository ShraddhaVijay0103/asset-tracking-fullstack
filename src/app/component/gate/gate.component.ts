import { Component, OnInit, AfterViewInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { AlertService } from '../alerts/alert.service';

type Severity = 'LOW' | 'MEDIUM' | 'HIGH';

interface AlertItem {
  time: string;
  type: string;
  severity: Severity;
  truckDriver: string;
  message: string;
  timestamp?: string;
}

interface AlertItem {
  time: string;
  type: string;
  severity: Severity;
  truckDriver: string;
  message: string;
  timestamp?: string;
}
@Component({
  selector: 'app-gate',
  templateUrl: './gate.component.html',
  styleUrls: ['./gate.component.css'],
})
export class GateComponent implements OnInit, AfterViewInit {
  constructor(private service: AlertService) {}

  displayedColumns: string[] = [
    'time',
    'type',
    'severity',
    'truckDriver',
    'message',
  ];

  dataSource = new MatTableDataSource<AlertItem>([]);
  private allAlerts: AlertItem[] = [];

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit(): void {
    this.getAlerts();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;

    this.dataSource.filterPredicate = (data, filter) => {
      const f = filter.trim().toLowerCase();
      return (
        data.type.toLowerCase().includes(f) ||
        data.message.toLowerCase().includes(f) ||
        data.truckDriver.toLowerCase().includes(f)
      );
    };
  }

  applyFilter(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.dataSource.filter = value.trim().toLowerCase();
    this.dataSource.paginator?.firstPage();
  }

  getAlerts() {
    const siteId = sessionStorage.getItem('siteId');
    this.service.getItem(siteId).subscribe({
      next: (res: any) => {
        let list: any[] = [];

        if (Array.isArray(res)) {
          list = res;
        } else if (res?.data && Array.isArray(res.data)) {
          list = res.data;
        } else if (res) {
          list = [res];
        }

        this.allAlerts = this.mapApi(list);
        this.dataSource.data = this.allAlerts;
      },
      error: (err) => {
        console.error('Alert API error', err);
        this.allAlerts = [];
        this.dataSource.data = [];
      },
    });
  }

  /* ========================= HELPERS ================= */

  private mapApi(api: any[]): AlertItem[] {
    return api.map((x) => {
      const ts = x?.timestamp;
      const msg = x?.message ?? '';
      return {
        time: this.formatTime(ts),
        type: x?.source ?? 'Unknown',
        severity: this.normalizeSeverity(x?.severity),
        truckDriver: this.extractTruck(msg),
        message: msg,
        timestamp: ts,
      };
    });
  }

  private normalizeSeverity(raw?: string): Severity {
    const s = String(raw || '').toLowerCase();
    if (s === 'high') return 'HIGH';
    if (s === 'medium') return 'MEDIUM';
    return 'LOW';
  }

  private formatTime(iso?: string): string {
    if (!iso) return '-';
    const d = new Date(iso);
    return isNaN(d.getTime())
      ? '-'
      : d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  private extractTruck(msg: string): string {
    const m = msg.match(/\b([A-Z]{1,3}-\d{1,4})\b/);
    return m ? m[1] : '-';
  }
}
