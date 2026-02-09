import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { DashboardComponent } from './component/dashboard/dashboard.component';
import { SidebarComponent } from './component/dashboard/sidebar/sidebar.component';
import { LoginComponent } from './component/auth/login/login.component';
import { EquipmentComponent } from './component/equipment/equipment.component';

import { CheckinoutComponent } from './component/checkinout/checkinout.component';

import { AlertsComponent } from './component/alerts/alerts.component';
import { GateComponent } from './component/gate/gate.component';
import { UserProfileComponent } from './component/user-profile/user-profile.component';
import { TrucksdriverComponent } from './component/trucksdriver/trucksdriver.component';
import { AuthGuard } from './auth/auth.guard';
import { MissingReportComponent } from './component/Reports/missing-report/missing-report.component';
//import { TruckDriverComponent } from './component/truck-driver/truck-driver.component';

const routes: Routes = [
  // ✅ DEFAULT → LOGIN
  { path: '', redirectTo: 'auth/login', pathMatch: 'full' },

  // 🔐 AUTH (NO SIDEBAR)
  { path: 'auth/login', component: LoginComponent },

  // 🧭 APP (WITH SIDEBAR + GUARDED)
  {
    path: '',
    component: SidebarComponent,
    canActivate: [AuthGuard],
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'equipment', component: EquipmentComponent },

      { path: 'check', component: CheckinoutComponent },
      // { path: 'checkinout', component: CheckinoutComponent },
      { path: 'alert', component: AlertsComponent },
      { path: 'gate', component: GateComponent },
      { path: 'User', component: UserProfileComponent },
      { path: 'truck', component: TrucksdriverComponent },
      { path: 'report', component: MissingReportComponent },
    ],
  },

  // 🔁 FALLBACK
  { path: '**', redirectTo: 'auth/login' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
