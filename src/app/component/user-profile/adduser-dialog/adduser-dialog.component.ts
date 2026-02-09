import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import Swal from 'sweetalert2';
import { UserService } from 'src/app/services/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-adduser-dialog',
  templateUrl: './adduser-dialog.component.html',
  styleUrls: ['./adduser-dialog.component.scss'],
})
export class AdduserDialogComponent implements OnInit {
  form!: FormGroup;

  sites: any[] = [];
  roles: any[] = [];

  mode: 'add' | 'view' | 'edit' = 'add';
  editing = true;
  passwordError = false;

  siteid: any;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private userService: UserService,
    private dialogRef: MatDialogRef<AdduserDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {}

  ngOnInit(): void {
    this.mode = this.data?.mode ?? 'add';
    this.siteid = sessionStorage.getItem('siteId');

    this.form = this.fb.group({
      username: ['', Validators.required],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],

      // ✅ phone validation added
      mobile: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],

      password: ['', Validators.required],
      confirmPassword: ['', Validators.required],

      roles: [[], Validators.required],
      sites: [[], Validators.required],
    });

    this.loadRoles();
    this.loadSites();

    if ((this.mode === 'view' || this.mode === 'edit') && this.data?.user) {
      const u = this.data.user;

      this.form.patchValue({
        username: u.userName || '',
        firstName: u.fullName || '',
        lastName: u.lastName || '',
        email: u.email || '',
        mobile: u.phoneNo || '',
        roles: u.siteRoles?.map((sr: any) => sr.roleId) || [],
        sites: u.siteRoles?.map((sr: any) => sr.siteId) || [],
      });

      if (this.mode === 'view') {
        this.form.disable();
        this.editing = false;
      }
    }
  }

  /* ================= PASSWORD CHECK ================= */
  validatePasswords(): boolean {
    const p = this.form.get('password')?.value;
    const cp = this.form.get('confirmPassword')?.value;

    this.passwordError = p && cp && p !== cp;
    return !this.passwordError;
  }

  /* ================= SAVE ================= */
  save(): void {
    if (this.form.invalid || !this.validatePasswords()) {
      return;
    }

    const payload: any = {
      userName: this.form.value.username,
      firstName: this.form.value.firstName,
      lastName: this.form.value.lastName,
      email: this.form.value.email,
      phoneNo: this.form.value.mobile,
      site: this.form.value.sites,
      role: this.form.value.roles,
    };

    if (this.form.value.password) {
      payload.password = this.form.value.password;
      payload.confirmPassword = this.form.value.confirmPassword;
    }

    if (this.mode === 'add') {
      this.userService.saveUser(payload).subscribe({
        next: (res) => {
          Swal.fire('User Saved Successfully', '', 'success').then(() =>
            this.dialogRef.close(res),
          );
        },
        error: () => Swal.fire('Error', 'Error saving user', 'error'),
      });
    } else {
      const userId = this.data?.user?.userId;
      this.userService.updateUser(userId, payload, this.siteid).subscribe({
        next: (res) => {
          Swal.fire('User Updated Successfully', '', 'success').then(() =>
            this.dialogRef.close(res),
          );
        },
        error: () => Swal.fire('Error', 'Error updating user', 'error'),
      });
    }
  }

  loadRoles(): void {
    this.userService.getRoles().subscribe((res: any) => (this.roles = res));
  }

  loadSites(): void {
    this.userService.getSite().subscribe((res: any) => (this.sites = res));
  }

  cancel(): void {
    this.dialogRef.close();
  }
}
