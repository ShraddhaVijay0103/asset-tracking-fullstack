import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { EquipmentService } from 'src/app/services/equipment.service';
import Swal from 'sweetalert2';

import { MatDialog } from '@angular/material/dialog';
import { UserService } from 'src/app/services/user.service';
import { MatSort } from '@angular/material/sort';
import { AdduserDialogComponent } from './adduser-dialog/adduser-dialog.component';
interface User {
  id: string;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  role: string;
  site: string;
}

@Component({
  selector: 'app-user-profile',
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.scss'],
})
export class UserProfileComponent implements OnInit, AfterViewInit {
  /** Material table setup */
  displayedColumns: string[] = [
    'fullName',
    'email',
    'phoneNo',
    'role',
    'site',
    'actions',
  ];
  dataSource = new MatTableDataSource<any>([]);

  /** Pagination */
  totalItems = 0;
  pageSize = 7;
  pageSizeOptions = [5, 10, 20, 50];

  /** Search */
  searchTerm = '';
  users: any[] = [];
  /** Advanced filters */
  showAdvanced = false;
  equipmentTypes: string[] = [];
  filters: {
    name?: string | null;
    role?: string | null;
    site?: string | null;
  } = { name: null, role: null, site: null };

  /** ViewChild */
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  roles: any[] = [];
  sites: any[] = [];
  constructor(
    private service: EquipmentService,
    private dialog: MatDialog,
    private apiService: UserService
  ) {}

  /* =========================
     LIFECYCLE
  ========================== */

  ngOnInit(): void {
    this.getusers();

    this.loadSites();
    this.loadRoles();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;

    /** Custom filter predicate (search name / rfid / truck) */
    this.dataSource.filterPredicate = (data: any, filter: string) => {
      // filter is a JSON string containing term + optional advanced filters
      let f: any = {};
      try {
        f = JSON.parse(filter || '{}');
      } catch (e) {
        f = { term: (filter || '').toLowerCase() };
      }

      const term = (f.term || '').toLowerCase();
      const nameFilter = (f.name || '').toLowerCase();
      const roleFilter = (f.role || null) as string | null;
      const siteFilter = (f.site || null) as string | null;

      const fullName = (data.fullName ?? '').toLowerCase();
      const email = (data.email ?? '').toLowerCase();
      const phone = (data.phoneNo ?? '').toLowerCase();
      const role = (data.role?.name ?? '').toLowerCase();
      const site = (data.site?.name ?? '').toLowerCase();

      // Basic quick-term matching
      const termMatch =
        !term ||
        fullName.includes(term) ||
        email.includes(term) ||
        phone.includes(term) ||
        role.includes(term) ||
        site.includes(term);

      // Advanced filters
      const nameMatch = !nameFilter || fullName.includes(nameFilter);
      const roleMatch = !roleFilter || role === roleFilter.toLowerCase();
      const siteMatch = !siteFilter || site === siteFilter.toLowerCase();

      return termMatch && nameMatch && roleMatch && siteMatch;
    };
  }

  /* =========================
     DATA LOAD
  ========================== */

  loadEquipmentTypes(): void {
    this.equipmentTypes = [
      'Backpack blower',
      'String trimmer',
      'Hedge trimmer',
      'Walk-behind mower',
      'Ride-on mower',
    ];
  }

  /* =========================
     SEARCH
  ========================== */

  applySearch(): void {
    const filterObj = {
      term: this.searchTerm?.trim().toLowerCase() || '',
      name: this.filters.name ? this.filters.name.trim().toLowerCase() : null,
      role: this.filters.role || null,
      site: this.filters.site || null,
    };

    this.dataSource.filter = JSON.stringify(filterObj);

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.applySearch();
  }

  clearFilters(): void {
    this.filters = { name: null, role: null, site: null };
    this.applySearch();
  }

  openAddModal(): void {
    const dialogRef = this.dialog.open(AdduserDialogComponent, {
      width: '800px',

      data: { mode: 'add' },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.getusers();
      }
    });
  }

  openFormForEdit(user: any): void {
    const dialogRef = this.dialog.open(AdduserDialogComponent, {
      width: '800px',
      data: { mode: 'edit', user },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.getusers();
      }
    });
  }

  remove(user: any): void {
    const id = user?.id || user?.userId || user?.userID;
    if (!id) {
      Swal.fire({ icon: 'error', title: 'Failed', text: 'User id missing' });
      return;
    }

    Swal.fire({
      title: 'Are you sure?',
      text: 'This action will permanently delete the user.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
      confirmButtonColor: '#0f3f7f',
    }).then((res) => {
      if (res.isConfirmed) {
        this.apiService.deleteUser(id).subscribe({
          next: () => {
            Swal.fire({ icon: 'success', title: 'Deleted' });
            this.getusers();
          },
          error: () => {
            Swal.fire({
              icon: 'error',
              title: 'Failed',
              text: 'Error deleting user',
            });
          },
        });
      }
    });
  }

  // openForm(): void {
  //   const dialogRef = this.dialog.open(EquipmentAddDialogComponent, {
  //     width: "600px",
  //     data: { mode: "view" },
  //   });

  //   dialogRef.afterClosed().subscribe((result) => {
  //     if (result?.updated) {
  //       this.getusers();
  //     }
  //   });
  // }

  loadSites() {
    this.apiService.getSite().subscribe({
      next: (res: any) => {
        this.sites = res;
        console.log('Sites:', res);
      },
      error: (err) => console.error(err),
    });
  }

  loadRoles() {
    this.apiService.getRoles().subscribe({
      next: (res: any) => {
        this.roles = res;
        console.log('Roles:', res);
      },
      error: (err) => console.error(err),
    });
  }

  getusers() {
    this.apiService.getUsers().subscribe({
      next: (res: any) => {
        this.users = res;
        this.dataSource.data = res;
        console.log('Users:', res);
      },
      error: (err) => console.error(err),
    });
  }
}
