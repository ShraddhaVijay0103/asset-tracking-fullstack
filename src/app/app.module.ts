import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './component/auth/login/login.component';
import { DashboardComponent } from './component/dashboard/dashboard.component';
import { SidebarComponent } from './component/dashboard/sidebar/sidebar.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { EquipmentComponent } from './component/equipment/equipment.component';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { AuthInterceptor } from './auth/auth.interceptor';
import { CheckinoutComponent } from './component/checkinout/checkinout.component';

import { AlertsComponent } from './component/alerts/alerts.component';
import { GateComponent } from './component/gate/gate.component';
import { AdduserDialogComponent } from './component/user-profile/adduser-dialog/adduser-dialog.component';
import { UserProfileComponent } from './component/user-profile/user-profile.component';
import { TruchDialogComponent } from './component/trucksdriver/truch-dialog/truch-dialog.component';
import { MatDialogModule } from '@angular/material/dialog';
import { TrucksdriverComponent } from './component/trucksdriver/trucksdriver.component';
import { AssignDriverComponent } from './component/trucksdriver/assign-driver/assign-driver.component';
import { LocationStrategy, HashLocationStrategy } from '@angular/common';
import { MatNativeDateModule } from '@angular/material/core';

import { MatSortModule } from '@angular/material/sort';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MissingReportComponent } from './component/Reports/missing-report/missing-report.component';
import { FilterPipe } from './pipes/filter.pipe';
@NgModule({
  declarations: [
    AppComponent,
    TrucksdriverComponent,
    TruchDialogComponent,
    DashboardComponent,
    SidebarComponent,
    LoginComponent,
    EquipmentComponent,
    CheckinoutComponent,

    AlertsComponent,
    GateComponent,
    AdduserDialogComponent,
    UserProfileComponent,
    AssignDriverComponent,
    MissingReportComponent,
    FilterPipe,
  ],
  imports: [
    MatCardModule,
    MatIconModule,
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    CommonModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule,
    MatInputModule,
    MatInputModule,
    MatSelectModule,
    MatDialogModule,
    MatSortModule,
    MatDatepickerModule,
    MatNativeDateModule,
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true, // ✅ VERY IMPORTANT
    },
    { provide: LocationStrategy, useClass: HashLocationStrategy },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
