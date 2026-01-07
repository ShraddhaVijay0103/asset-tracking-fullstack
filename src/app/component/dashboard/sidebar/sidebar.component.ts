import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from 'src/app/services/user.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
})
export class SidebarComponent {
  username = sessionStorage.getItem('userName');
  currentYear = new Date().getFullYear();

  constructor(private apiService: UserService, private router: Router) {}
  sites: any = [];
  selectedSite = sessionStorage.getItem('siteId');
  ngOnInit(): void {
    this.loadSites();
  }

  loadSites() {
    this.apiService.getSite().subscribe({
      next: (res: any) => {
        this.sites = res;
        console.log('Sites:', res);
      },
      error: (err) => console.error(err),
    });
  }

  onSiteChange(newSiteId: string) {
    if (newSiteId === this.selectedSite) return;

    Swal.fire({
      title: 'Switch Site?',
      text: 'Data will reload for selected site',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Yes',
    }).then((result) => {
      if (!result.isConfirmed) return;

      this.apiService.changeSite(newSiteId).subscribe({
        next: (res: any) => {
          // ✅ VERY IMPORTANT
          sessionStorage.setItem('token', res.token);
          sessionStorage.setItem('siteId', newSiteId);

          this.selectedSite = newSiteId;

          // reload dashboard data
          this.router.navigateByUrl('/dashboard');
        },
        error: () => {
          Swal.fire('Error', 'Unable to switch site', 'error');
        },
      });
    });
  }
}
