import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
})
export class SidebarComponent implements OnInit {
  username = sessionStorage.getItem('userName');
  currentYear = new Date().getFullYear();

  sites: any[] = [];
  selectedSite: string | null = null;
  userId: string | null = null;
  siiiteId: any;
  constructor(private apiService: UserService, private router: Router) {}

  ngOnInit(): void {
    this.userId = sessionStorage.getItem('userId');
    this.siiiteId = sessionStorage.getItem('siteId');

    console.log('👉 sessionStorage siteId =', sessionStorage.getItem('siteId'));

    this.loadSites();
  }

  loadSites(): void {
    this.apiService.getSite().subscribe({
      next: (res: any) => {
        console.log('👉 Sites API response =', res);

        this.sites = res;

        const storedSiteId = sessionStorage.getItem('siteId');
        console.log('👉 Matching siteId =', storedSiteId);

        const matchedSite = this.sites.find(
          (site) => site.siteId === storedSiteId
        );

        console.log('👉 matchedSite =', matchedSite);

        if (matchedSite) {
          this.selectedSite = matchedSite.siteId;
        } else {
          console.warn('❌ No match found, fallback used');
          this.selectedSite = this.sites[0]?.siteId || null;
        }

        console.log('👉 selectedSite finally =', this.selectedSite);
      },
      error: (err) => console.error(err),
    });
  }

  onSiteSelect(newSiteId: string): void {
    // 🔥 VERY IMPORTANT GUARD
    if (newSiteId === this.siiiteId) {
      return;
    }

    if (!this.userId) return;

    this.apiService.changeSite(this.userId, newSiteId).subscribe({
      next: (res: any) => {
        sessionStorage.setItem('token', res.token);
        sessionStorage.setItem('siteId', newSiteId);
        this.selectedSite = newSiteId;
        this.router
          .navigateByUrl('/', { skipLocationChange: true })
          .then(() => {
            this.router.navigate(['/dashboard']);
          });
      },
      error: () => {
        // revert
        this.selectedSite = sessionStorage.getItem('siteId');
      },
    });
  }
}
