import { Component, OnInit } from '@angular/core';
import { EquipmentService } from 'src/app/services/equipment.service';

@Component({
  selector: 'app-checkinout',
  templateUrl: './checkinout.component.html',
  styleUrls: ['./checkinout.component.css'],
})
export class CheckinoutComponent implements OnInit {
  /** FULL API RESPONSE */
  apiResponse: any;

  /** TRUCK LIST (for selector) */
  trucks: any[] = [];

  /** SELECTED TRUCK */
  selectedTruckId: string | null = null;
  selectedTruck: any = null;

  /** TABLE DATA */
  checkoutTable: any[] = [];
  checkinTable: any[] = [];

  constructor(private service: EquipmentService) {}

  ngOnInit(): void {
    this.loadWorkflowData();
  }

  loadWorkflowData(): void {
    const siteId = sessionStorage.getItem('siteId');
    this.service.getCheckoutInStatus(siteId).subscribe({
      next: (res: any) => {
        this.apiResponse = res;
        this.trucks = res.trucks || [];

        // Auto select first truck
        if (this.trucks.length > 0) {
          this.selectTruck(this.trucks[0].truck.truckId);
        }
      },
      error: (err) => {
        console.error('Failed to load workflow data', err);
      },
    });
  }

  selectTruck(truckId: string): void {
    this.selectedTruckId = truckId;

    this.selectedTruck = this.trucks.find((t) => t.truck.truckId === truckId);

    if (!this.selectedTruck) {
      this.checkoutTable = [];
      this.checkinTable = [];
      return;
    }

    this.checkoutTable = this.selectedTruck.checkOut?.table || [];
    this.checkinTable = this.selectedTruck.checkIn?.table || [];
  }

  getGateStatusClass(status: string): string {
    return status === 'MISSING' ? 'status-missing' : 'status-returned';
  }
}
