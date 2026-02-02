import { Component, computed, ElementRef, inject, model, signal, ViewChild } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { StyleClassModule } from 'primeng/styleclass';
import { LayoutService } from '@/layout/service/layout.service';
import { AppBreadcrumb } from './app.breadcrumb';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { RippleModule } from 'primeng/ripple';
import { BadgeModule } from 'primeng/badge';
import { OverlayBadgeModule } from 'primeng/overlaybadge';
import { AvatarModule } from 'primeng/avatar';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { OAuthCustomService } from 'common-lib/src/lib/services/oauth-custom.service';
import { StorageKeys, Supabase } from 'common-lib/src/lib/constants/constant';
import { SupabaseService } from '@/services/supabase.service';
import { NotificationTopbarService } from '@/services/notification-topbar.service';
import { BellNotificationComponent } from 'common-lib/src/lib/components/bell-notification/bell-notification.component';
@Component({
  selector: '[app-topbar]',
  standalone: true,
  imports: [BellNotificationComponent, ReactiveFormsModule, FormsModule, RouterModule, CommonModule, StyleClassModule, AppBreadcrumb, InputTextModule, ButtonModule, IconFieldModule, InputIconModule, RippleModule, BadgeModule, OverlayBadgeModule, AvatarModule],
  template: `<div class="layout-topbar">
        <div class="topbar-left">
            <a tabindex="0" #menubutton type="button" class="menu-button" (click)="onMenuButtonClick()">
                <i class="pi pi-chevron-left"></i>
            </a>
            <img class="horizontal-logo" src="/layout/images/logo-white.svg" alt="diamond-layout" />
            <span class="topbar-separator"></span>
            <div app-breadcrumb></div>
            <img class="mobile-logo" src="/layout/images/logo-{{ isDarkTheme() ? 'white' : 'dark' }}.svg" alt="diamond-layout" />
        </div>

        <div class="topbar-right">
            <ul class="topbar-menu">
                <li class="right-sidebar-item">
                    <button class="app-config-button" (click)="onConfigButtonClick()"><i class="pi pi-cog"></i></button>
                </li>
                <li *ngIf="this.isLogined" class="right-sidebar-item static sm:relative">
                    <lib-bell-notification [notificationService]="notificationService"></lib-bell-notification>
                </li>
                <!-- @if(this.isLogined) { -->
                @if(true) {
                  <li class="profile-item static sm:relative">
                      <a class="right-sidebar-button relative z-50 border-circle" pStyleClass="@next" enterFromClass="hidden" enterActiveClass="animate-scalein" leaveActiveClass="animate-fadeout" leaveToClass="hidden" [hideOnOutsideClick]="true">
                          <p-avatar styleClass="!w-10 !h-10">
                              <img src="/layout/images/profile.jpg" />
                          </p-avatar>
                      </a>
                      <div
                          class="list-none p-2 m-0 rounded-2xl border border-surface overflow-hidden absolute bg-surface-0 dark:bg-surface-900 hidden origin-top w-52 mt-2 right-0 z-[999] top-auto shadow-[0px_56px_16px_0px_rgba(0,0,0,0.00),0px_36px_14px_0px_rgba(0,0,0,0.01),0px_20px_12px_0px_rgba(0,0,0,0.02),0px_9px_9px_0px_rgba(0,0,0,0.03),0px_2px_5px_0px_rgba(0,0,0,0.04)]"
                      >
                          <div class="p-2 gap-2 flex items-center border-b border-surface">
                            <span class="label-small text-surface-950 dark:text-surface-0">{{userInfor.name}}</span>
                          </div>
                          <ul class="flex flex-col gap-1">
                              <li>
                                  <a (click)="signOut()" class="label-small dark:text-surface-400 flex gap-2 py-2 px-2.5 rounded-lg items-center hover:bg-emphasis transition-colors duration-150 cursor-pointer">
                                      <i class="pi pi-power-off"></i>
                                      <span>Log out</span>
                                  </a>
                              </li>
                          </ul>
                      </div>
                  </li>
                } @else {
                  <li class="right-sidebar-item mr-3">
                    <span (click)="onLogin()" class="cursor-pointer text-primary hover:text-primary-700 transition-colors">Đăng nhập</span>
                  </li>
                }
                <!-- <li class="right-sidebar-item">
                    <a tabindex="0" class="right-sidebar-button">
                        <i class="pi pi-align-right"></i>
                    </a>
                </li> -->
            </ul>
        </div>
    </div>`
})
export class AppTopbar {
  notificationService = inject(NotificationTopbarService);
  private oAuthCustomService = inject(OAuthCustomService);
  layoutService = inject(LayoutService);

  supabaseService = inject(SupabaseService);

  isDarkTheme = computed(() => this.layoutService.isDarkTheme());
  @ViewChild('menubutton') menuButton!: ElementRef;
  userInfor: any;
  isLogined: boolean = false;


  constructor() {
    const userInforLocal = localStorage.getItem(StorageKeys.USER_INFO);
    this.userInfor = userInforLocal ? JSON.parse(userInforLocal) : { id: null, name: '' };
    this.isLogined = this.oAuthCustomService.hasValidateToken();
    this.supabaseService.registerChannel(Supabase.CHANNEL_NAME.NOTIFICATIONS);
  }


  onLogin() {
    this.oAuthCustomService.initFlowLogin();
  }

  signOut() {
    this.oAuthCustomService.initFlowLogout();
  }
  onMenuButtonClick() {
    this.layoutService.onMenuToggle();
  }

  onConfigButtonClick() {
    this.layoutService.showConfigSidebar();
  }
}
