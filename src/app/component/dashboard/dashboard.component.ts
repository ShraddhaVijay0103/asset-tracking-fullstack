import { Component } from '@angular/core';
import { DashboardService } from 'src/app/services/dashboard.service';
import { EquipmentService } from 'src/app/services/equipment.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent {
  serverity: any;
  high: any;
  summary = {
    todayMissing: 0,
    thisWeekMissing: 0,
    thisMonthMissing: 0,
    longOverdue: 0,
    recentlyClearedToday: 0,
  };
  missingEquipment: any[] = [];
  siteId: any;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.siteId = sessionStorage.getItem('siteId');
    this.loadSummary();
    this.loadMissingEquipment();
    this.quicklalerts();
  }

  loadSummary() {
    this.dashboardService.getMissingEquipmentSummary(this.siteId).subscribe({
      next: (res) => {
        this.summary = res;
      },
      error: (err) => {
        console.error('Summary API error', err);
      },
    });
  }

  loadMissingEquipment() {
    this.dashboardService.getMissingEquipment(this.siteId).subscribe({
      next: (res) => {
        this.missingEquipment = res;
      },
      error: (err) => {
        console.error('Missing equipment API error', err);
      },
    });
  }

  quicklalerts() {
    this.dashboardService.getQuickAlerts(this.siteId).subscribe({
      next: (res) => {
        this.high = res.severityCount ?? 0;
        this.serverity = res.agingCasesCount ?? 0;
      },

      error: (err) => {
        console.error('Missing equipment API error', err);
      },
    });
  }
}
