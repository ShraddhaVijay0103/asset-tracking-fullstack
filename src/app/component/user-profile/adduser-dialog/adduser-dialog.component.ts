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

  hidePassword = true;
  hideConfirm = true;
  siteid: any;
  constructor(
    private fb: FormBuilder,
    private router: Router,
    private userService: UserService,
    private dialogRef: MatDialogRef<AdduserDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
    this.mode = this.data?.mode ?? 'add';
    this.siteid = sessionStorage.getItem('siteId');

    console.log('siteid', this.siteid);
    this.form = this.fb.group({
      username: ['', Validators.required],
      firstName: [''],
      lastName: [''],
      email: ['', [Validators.required, Validators.email]],
      mobile: [''],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required],
      role: ['', Validators.required],
      site: ['', Validators.required],
    });

    this.loadRoles();
    this.loadSites();

    if ((this.mode === 'view' || this.mode === 'edit') && this.data?.user) {
      const u = this.data.user as any;

      // derive first/last name from fullName when needed
      let firstName = u.firstName || '';
      let lastName = u.lastName || '';
      if (!firstName && u.fullName) {
        const parts = (u.fullName || '').split(' ');
        firstName = parts.shift() || '';
        lastName = parts.join(' ');
      }

      // map API fields to form controls
      const formData: any = {
        username: u.userName || u.username || '',
        firstName,
        lastName,
        email: u.email || '',
        mobile: u.phoneNo || u.mobile || '',
        role:
          (u.role && (u.role.roleId || u.role.id || u.role.roleId)) ||
          u.roleId ||
          '',
        site:
          (u.site && (u.site.siteId || u.site.id || u.site.siteId)) ||
          u.siteId ||
          '',
        // enabled: typeof u.enabled === 'boolean' ? u.enabled : true,
      };

      this.form.patchValue(formData);

      if (this.mode === 'view') {
        this.form.disable();
        this.editing = false;
      } else {
        // edit mode: keep form enabled and make password optional
        this.editing = true;
        this.form.get('password')?.clearValidators();
        this.form.get('confirmPassword')?.clearValidators();
        this.form.get('password')?.updateValueAndValidity();
        this.form.get('confirmPassword')?.updateValueAndValidity();
      }
    }
  }

  /* ---------------- PASSWORD VALIDATION ---------------- */
  validatePasswords(): boolean {
    const p = this.form.get('password')?.value;
    const cp = this.form.get('confirmPassword')?.value;
    this.passwordError = p !== cp;
    return !this.passwordError;
  }

  /* ---------------- ENABLE EDIT ---------------- */
  enableEdit() {
    this.editing = true;
    this.form.enable();
  }

  /* ---------------- SAVE USER ---------------- */
  save() {
    if (this.form.invalid || !this.validatePasswords()) return;

    const payload: any = {
      fullName: `${this.form.value.firstName} ${this.form.value.lastName}`,
      userName: this.form.value.username,
      email: this.form.value.email,
      phoneNo: this.form.value.mobile,
      // siteId: this.form.value.site,
      roleId: this.form.value.role,
    };

    // include password only when provided (for edit mode)
    if (this.form.value.password) {
      payload.password = this.form.value.password;
      payload.confirmPassword = this.form.value.confirmPassword;
    }

    if (this.mode === 'add') {
      this.userService.saveUser(payload).subscribe({
        next: (res) => {
          Swal.fire({
            icon: 'success',
            title: 'User Saved Successfully',
            confirmButtonText: 'OK',
            allowOutsideClick: false,
          }).then(() => this.dialogRef.close(res));
          this.router.navigate(['/User']);
        },
        error: () => {
          Swal.fire({
            icon: 'error',
            title: 'Failed',
            text: 'Error saving user',
          });
        },
      });
    } else {
      const userId = this.data?.user?.id || this.data?.user?.userId;
      if (!userId) {
        Swal.fire({ icon: 'error', title: 'Failed', text: 'Missing user id' });
        return;
      }

      this.userService.updateUser(userId, payload, this.siteid).subscribe({
        next: (res) => {
          Swal.fire({
            icon: 'success',
            title: 'User Updated Successfully',
            confirmButtonText: 'OK',
            allowOutsideClick: false,
          }).then(() => this.dialogRef.close(res));
          this.router.navigate(['/User']);
        },
        error: () => {
          Swal.fire({
            icon: 'error',
            title: 'Failed',
            text: 'Error updating user',
          });
        },
      });
    }
  }

  /* ---------------- LOAD DROPDOWNS ---------------- */
  loadRoles() {
    this.userService.getRoles().subscribe((res: any) => (this.roles = res));
  }

  loadSites() {
    this.userService.getSite().subscribe((res: any) => (this.sites = res));
  }

  cancel() {
    this.dialogRef.close();
  }
}
