import { Component, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { DashboardService } from 'src/app/services/dashboard.service';
import { EquipmentService } from 'src/app/services/equipment.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-equipment',
  templateUrl: './equipment.component.html',
  styleUrls: ['./equipment.component.css'],
})
export class EquipmentComponent {
  siteId: any;

  displayedColumns: string[] = [
    'equipment',
    'truck',
    'driver',
    'site',
    'status',
    'severity',
  ];
  filters = {
    status: '',
    severity: '',
    site: '',
    fromDate: '',
    toDate: '',
  };

  sites: string[] = ['Dallas', 'Carrollton'];

  originalData: any[] = [];

  dataSource = new MatTableDataSource<any>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  equipmentList: any[] = []; // coming from API
  constructor(
    private dashboardService: DashboardService,
    private equipmentService: EquipmentService,
  ) {}
  ngOnInit(): void {
    this.siteId = sessionStorage.getItem('siteId');

    this.loadMissingEquipment();

    this.originalData = this.dataSource.data;

    this.dataSource.filterPredicate = (data: any) => {
      const statusMatch =
        !this.filters.status || data.status === this.filters.status;

      const severityMatch =
        !this.filters.severity || data.severity === this.filters.severity;

      const siteMatch =
        !this.filters.site || data.site_Name === this.filters.site;

      const dataDate = new Date(data.lastSeen);
      const fromDateMatch =
        !this.filters.fromDate || dataDate >= new Date(this.filters.fromDate);

      const toDateMatch =
        !this.filters.toDate || dataDate <= new Date(this.filters.toDate);

      return (
        statusMatch &&
        severityMatch &&
        siteMatch &&
        fromDateMatch &&
        toDateMatch
      );
    };
  }
  showAdvanced = false;

  selectedRow: any = null;
  showAdvancedFilters = false;
  data: any = [];

  /* ================= DRAWER ================= */
  openDrawer(row: any) {
    this.selectedRow = row;
  }

  closeDrawer() {
    this.selectedRow = null;
  }

  /* ================= MODALS STATE ================= */
  showInvestigationModal = false;
  showRecoverModal = false;
  showCloseCaseModal = false;

  investigationNotes = '';
  recoveryNotes = '';
  closeCaseNotes = '';

  /* ================= INVESTIGATION ================= */
  openInvestigationModal() {
    this.showInvestigationModal = true;
  }

  closeInvestigationModal() {
    this.showInvestigationModal = false;
    this.investigationNotes = '';
  }

  // confirmInvestigation() {
  //   console.log('Investigation notes:', this.investigationNotes);

  //   // close current modal
  //   // this.showInvestigationModal = false;

  //   // open close-case modal
  //   this.showCloseCaseModal = true;
  // }

  /* ================= RECOVER ================= */
  openRecoverModal() {
    this.showRecoverModal = true;
  }

  closeRecoverModal() {
    this.showRecoverModal = false;
    this.recoveryNotes = '';
  }

  confirmRecovered() {
    console.log('Recovery notes:', this.recoveryNotes);
    this.confirmInvestigations();
    // close current modal
    this.showRecoverModal = false;

    this.showCloseCaseModal = true;
  }

  /* ================= CLOSE CASE ================= */
  closeCloseCaseModal() {
    this.showCloseCaseModal = false;
    this.closeCaseNotes = '';
  }

  confirmCloseCase() {
    console.log('Close case notes:', this.closeCaseNotes);

    const siteId = sessionStorage.getItem('siteId');

    if (!siteId || !this.selectedRow) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Site or selected row not found',
      });
      return;
    }

    const data = this.selectedRow;

    const payload = {
      SiteId: siteId, // ✔ correct
      MissingEquipmentCaseId: data.missingEquipmentCaseId,
      EquipmentId: data.equipment_Id,
      StatusId: '4',
      Notes: this.closeCaseNotes,
    };

    this.equipmentService
      .updateMissingEquipmentInvestigation(siteId, payload)
      .subscribe({
        next: () => {
          // ✅ Update UI
          this.selectedRow.status = 'Investigating';
          this.investigationNotes = '';

          // ✅ Close modal
          this.showInvestigationModal = false;

          // ✅ SUCCESS POPUP
          Swal.fire({
            icon: 'success',

            text: 'Saved Successfully',
            timer: 1500,
            showConfirmButton: false,
            confirmButtonColor: '#0f766e',
          });
          this.showInvestigationModal = false;
        },

        error: (err) => {
          console.error('Investigation update failed', err);

          Swal.fire({
            icon: 'error',

            text: 'Failed to Save',
            confirmButtonText: 'OK',
            confirmButtonColor: '#0f766e',
          });
          this.showInvestigationModal = false;
        },
      });
    this.showCloseCaseModal = false;

    // optional: close drawer also
    // this.selectedRow = null;
  }

  simpleFilter = {
    status: '',
    severity: '',
    site: '',
  };

  advancedFilter = {
    fromDate: '',
    toDate: '',
    status: '',
    severity: '',
    site: '',
  };

  toggleAdvanced() {
    this.showAdvancedFilters = !this.showAdvancedFilters;
  }

  applyFilters() {
    // Trigger Angular Material filter
    this.dataSource.filter = JSON.stringify(this.filters);
  }
  resetFilters() {
    this.filters = {
      status: '',
      severity: '',
      site: '',
      fromDate: '',
      toDate: '',
    };
    this.dataSource.filter = '';
  }
  loadMissingEquipment() {
    this.dashboardService.getMissingEquipment(this.siteId).subscribe({
      next: (res: any[]) => {
        this.equipmentList = res; // optional (agar aur jagah use ho)
        this.dataSource.data = res; // 🔥 MATERIAL TABLE
      },
      error: (err) => {
        console.error('Missing equipment API error', err);
      },
    });
  }

  confirmInvestigation() {
    const siteId = sessionStorage.getItem('siteId');

    if (!siteId || !this.selectedRow) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Site or selected row not found',
      });
      return;
    }

    const data = this.selectedRow;

    const payload = {
      SiteId: siteId, // ✔ correct
      MissingEquipmentCaseId: data.missingEquipmentCaseId,
      EquipmentId: data.equipment_Id,
      StatusId: 2,
      Notes: this.investigationNotes,
    };

    this.equipmentService
      .updateMissingEquipmentInvestigation(siteId, payload)
      .subscribe({
        next: () => {
          // ✅ Update UI
          this.selectedRow.status = 'Investigating';
          this.investigationNotes = '';
          this.loadMissingEquipment();
          // ✅ Close modal
          this.showInvestigationModal = false;

          // ✅ SUCCESS POPUP
          Swal.fire({
            icon: 'success',

            text: 'Saved Successfully',
            timer: 1500,
            showConfirmButton: false,
            confirmButtonColor: '#0f766e',
          });
          this.showInvestigationModal = false;
        },

        error: (err) => {
          console.error('Investigation update failed', err);

          Swal.fire({
            icon: 'error',

            text: 'Failed to Save',
            confirmButtonText: 'OK',
            confirmButtonColor: '#0f766e',
          });
          this.showInvestigationModal = false;
        },
      });
  }

  confirmInvestigations() {
    const siteId = sessionStorage.getItem('siteId');

    if (!siteId || !this.selectedRow) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Site or selected row not found',
      });
      return;
    }

    const data = this.selectedRow;

    const payload = {
      SiteId: siteId, // ✔ correct
      MissingEquipmentCaseId: data.missingEquipmentCaseId,
      EquipmentId: data.equipment_Id,
      StatusId: 3,
      Notes: this.recoveryNotes,
    };

    this.equipmentService
      .updateMissingEquipmentInvestigation(siteId, payload)
      .subscribe({
        next: () => {
          // ✅ Update UI
          // this.selectedRow.status = 'Investigating';
          this.investigationNotes = '';

          this.loadMissingEquipment();

          // ✅ Close modal
          this.showInvestigationModal = false;

          // ✅ SUCCESS POPUP

          this.showInvestigationModal = false;
        },
      });
  }

  applyAdvanced() {
    console.log('apply advanced filters');
  }

  clearAdvanced() {
    console.log('clear advanced filters');
  }
}

// {
//   path: 'dashboard',
//   loadComponent: () =>
//     import('./dashboard/dashboard.component').then(
//       (c) => c.DashboardComponent
//     ),
// }
