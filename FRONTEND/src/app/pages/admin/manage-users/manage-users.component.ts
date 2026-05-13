import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { User } from '@core/models/user.model';
import { ToastService } from '@core/services/toast.service';
import { UsersService } from '@core/services/users.service';

@Component({
  selector: 'app-manage-users',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-12 animate-fade-in">
      
      <!-- Page Title -->
      <div class="space-y-2">
        <span class="text-[10px] font-black uppercase tracking-[0.4em] text-luxury-gold">Member Directory</span>
        <h1 class="text-5xl font-serif tracking-tight">Privileged <span class="italic text-luxury-gold">Members</span></h1>
      </div>

      <!-- Users Table -->
      <div class="bg-white rounded-[3.5rem] shadow-premium border border-slate-100 overflow-hidden">
        <div class="p-10 border-b border-slate-50 flex justify-between items-center bg-slate-50/30">
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
              <span class="material-icons text-luxury-gold">groups</span>
            </div>
            <div>
              <p class="text-sm font-black text-luxury-blue">{{ users.length }} Total Members</p>
              <p class="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Active Database</p>
            </div>
          </div>
          <button class="btn-premium px-8 py-3 text-[10px] uppercase tracking-widest shadow-lg">Manual Onboarding</button>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left">
            <thead>
              <tr class="bg-slate-50/50 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
                <th class="px-10 py-6">Member Identity</th>
                <th class="px-10 py-6">Contact Channels</th>
                <th class="px-10 py-6">Security Role</th>
                <th class="px-10 py-6 text-right">Access Operations</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-50">
              @for (user of users; track user.id) {
                <tr class="hover:bg-luxury-cream/30 transition-colors group">
                  <td class="px-10 py-8">
                    <div class="flex items-center gap-6">
                      <div class="w-14 h-14 rounded-2xl bg-luxury-blue text-white flex items-center justify-center font-black text-lg shadow-xl group-hover:rotate-6 transition-transform duration-500">
                        {{ user.name.charAt(0) }}
                      </div>
                      <div class="flex flex-col">
                        <span class="text-sm font-black text-luxury-blue italic font-serif text-lg">{{ user.name }}</span>
                        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Member ID: #{{ user.id }}</span>
                      </div>
                    </div>
                  </td>
                  <td class="px-10 py-8">
                    <div class="space-y-1">
                      <div class="flex items-center gap-2 text-sm font-bold text-slate-600">
                        <span class="material-icons text-xs opacity-30">mail</span>
                        {{ user.email }}
                      </div>
                      <div class="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        <span class="material-icons text-xs opacity-30">phone</span>
                        {{ user.phone }}
                      </div>
                    </div>
                  </td>
                  <td class="px-10 py-8">
                    <span class="px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest flex items-center gap-2 w-fit"
                          [ngClass]="user.role === 'admin' ? 'bg-luxury-blue text-white' : 'bg-luxury-gold/10 text-luxury-gold border border-luxury-gold/20'">
                      <span class="material-icons text-[10px]">{{ user.role === 'admin' ? 'shield' : 'person' }}</span>
                      {{ user.role }} Access
                    </span>
                  </td>
                  <td class="px-10 py-8 text-right">
                    <div class="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button (click)="promoteUser(user.id!)" *ngIf="user.role !== 'admin'" 
                              class="w-12 h-12 rounded-2xl bg-white shadow-premium flex items-center justify-center text-slate-400 hover:text-luxury-blue hover:scale-110 transition-all"
                              title="Grant Admin Access">
                        <span class="material-icons text-xl">admin_panel_settings</span>
                      </button>
                      <button (click)="removeUser(user.id!)" [disabled]="user.email === 'admin@luxestay.com'"
                              class="w-12 h-12 rounded-2xl bg-white shadow-premium flex items-center justify-center text-slate-400 hover:text-red-500 hover:scale-110 transition-all disabled:opacity-30 disabled:cursor-not-allowed">
                        <span class="material-icons text-xl">person_remove</span>
                      </button>
                    </div>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>

    </div>
  `
})
export class ManageUsersComponent implements OnInit {
  private usersService = inject(UsersService);
  private toastService = inject(ToastService);

  users: User[] = [];

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.usersService.listUsers().subscribe(users => {
      this.users = users;
    });
  }

  promoteUser(id: string) {
    if (confirm('Are you sure you want to grant administrator access to this member?')) {
      this.usersService.updateRole(id, 'admin').subscribe(() => {
        this.toastService.success('Member access level elevated');
        this.loadUsers();
      });
    }
  }

  removeUser(id: string) {
    if (confirm('Are you sure you want to revoke membership and purge this account?')) {
      this.usersService.deleteUser(id).subscribe(() => {
        this.toastService.success('Membership revoked successfully');
        this.loadUsers();
      });
    }
  }
}
