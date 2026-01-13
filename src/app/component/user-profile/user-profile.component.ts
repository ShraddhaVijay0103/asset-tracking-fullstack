import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import Swal from 'sweetalert2';
import { UserService } from 'src/app/services/user.service';
import { AdduserDialogComponent } from './adduser-dialog/adduser-dialog.component';

/* =========================
   INTERFACES
========================= */
interface SiteRole {
  siteId: string;
  siteName: string;
  roleId: string;
  roleName: string;
  isActive: boolean;
}

interface ApiUser {
  userId: string;
  userName: string;
  email: string;
  phoneNo: string;
  siteRoles: SiteRole[];
}

@Component({
  selector: 'app-user-profile',
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.scss'],
})
export class UserProfileComponent implements OnInit, AfterViewInit {
  displayedColumns: string[] = [
    'fullName',
    'email',
    'phoneNo',
    'role',
    'site',
    'actions',
  ];

  dataSource = new MatTableDataSource<any>([]);

  searchTerm = '';
  showAdvanced = false;

  filters: {
    name?: string | null;
    role?: string | null;
    site?: string | null;
  } = { name: null, role: null, site: null };

  users: any[] = [];
  roles: any[] = [];
  sites: any[] = [];

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private apiService: UserService, private dialog: MatDialog) {}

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

    this.dataSource.filterPredicate = (data: any, filter: string) => {
      let f: any = {};
      try {
        f = JSON.parse(filter || '{}');
      } catch {
        f = { term: (filter || '').toLowerCase() };
      }

      const term = (f.term || '').toLowerCase();
      const nameFilter = (f.name || '').toLowerCase();
      const roleFilter = (f.role || '').toLowerCase();
      const siteFilter = (f.site || '').toLowerCase();

      const fullName = (data.fullName || '').toLowerCase();
      const email = (data.email || '').toLowerCase();
      const phone = (data.phoneNo || '').toLowerCase();
      const role = (data.roleName || '').toLowerCase(); // "admin, viewer"
      const site = (data.name || '').toLowerCase(); // "dallas, carrollton"

      const termMatch =
        !term ||
        fullName.includes(term) ||
        email.includes(term) ||
        phone.includes(term) ||
        role.includes(term) ||
        site.includes(term);

      const nameMatch = !nameFilter || fullName.includes(nameFilter);

      // 🔥 IMPORTANT FIX HERE
      const roleMatch = !roleFilter || role.includes(roleFilter);
      const siteMatch = !siteFilter || site.includes(siteFilter);

      return termMatch && nameMatch && roleMatch && siteMatch;
    };
  }

  /* =========================
     DATA LOAD
  ========================== */
  loadSites(): void {
    this.apiService.getSite().subscribe({
      next: (res: any) => (this.sites = res),
      error: (err) => console.error(err),
    });
  }

  loadRoles(): void {
    this.apiService.getRoles().subscribe({
      next: (res: any) => (this.roles = res),
      error: (err) => console.error(err),
    });
  }

  getusers(): void {
    this.apiService.getUsers().subscribe({
      next: (res: any) => {
        const transformed = res.map((user: ApiUser) => {
          const siteNames =
            user.siteRoles?.map((sr) => sr.siteName).join(', ') || '-';
          const roleNames =
            user.siteRoles?.map((sr) => sr.roleName).join(', ') || '-';

          return {
            ...user,
            fullName: user.userName,
            name: siteNames, // 👈 for SITE column
            roleName: roleNames, // 👈 for ROLE column
          };
        });

        this.users = transformed;
        this.dataSource.data = transformed;
      },
      error: (err) => console.error(err),
    });
  }

  /* =========================
     SEARCH & FILTER
  ========================== */
  applySearch(): void {
    this.dataSource.filter = JSON.stringify({
      term: this.searchTerm?.trim().toLowerCase() || '',
      name: this.filters.name?.toLowerCase() || null,
      role: this.filters.role || null,
      site: this.filters.site || null,
    });

    this.dataSource.paginator?.firstPage();
  }

  clearFilters(): void {
    this.filters = { name: null, role: null, site: null };
    this.applySearch();
  }

  /* =========================
     ACTIONS
  ========================== */
  openAddModal(): void {
    const dialogRef = this.dialog.open(AdduserDialogComponent, {
      width: '800px',
      data: { mode: 'add' },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) this.getusers();
    });
  }

  openFormForEdit(user: any): void {
    const dialogRef = this.dialog.open(AdduserDialogComponent, {
      width: '800px',
      data: { mode: 'edit', user },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) this.getusers();
    });
  }

  remove(user: any): void {
    Swal.fire({
      title: 'Are you sure?',
      text: 'This action will permanently delete the user.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#0f3f7f',
    }).then((res) => {
      if (res.isConfirmed) {
        this.apiService.deleteUser(user.userId).subscribe({
          next: () => {
            Swal.fire('Deleted!', '', 'success');
            this.getusers();
          },
        });
      }
    });
  }
}
