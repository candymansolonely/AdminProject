import { Component, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AppMenuitem } from './app.menuitem';
import { PermissionService } from 'common-lib/src/public-api';
import { PERMISSIONS_PACS } from 'common-lib/src/lib/constants/permissions';

@Component({
  selector: '[app-menu]',
  standalone: true,
  imports: [CommonModule, AppMenuitem, RouterModule],
  template: `<ul class="layout-menu">
        <ng-container *ngFor="let item of model; let i = index">
            <li app-menuitem *ngIf="!item.separator" [item]="item" [index]="i" [root]="true"></li>
            <li *ngIf="item.separator" class="menu-separator"></li>
        </ng-container>
    </ul> `
})
export class AppMenu {
  model: any[] = [];

  constructor(
    private permissionService: PermissionService
  ) {
    effect(() => {
      console.log('Permissions changed:', this.permissionService.storedPermissions());
      this.gererateTreeMenu();
    })
  }

  gererateTreeMenu() {
    this.model = [
      {
        icon: 'pi pi-bars',
        visible: this.permissionService.containsAnyPermission([
              PERMISSIONS_PACS.PACS_CASESTUDY_LOG_VIEW,
              PERMISSIONS_PACS.PACS_CASESTUDY_VIEW,
            ]),
        items: [
          {
            label: 'Danh sách ca chụp',
            icon: 'pi pi-fw pi-camera',
            routerLink: ['/casestudy'],
            visible: this.permissionService.containPermissions([PERMISSIONS_PACS.PACS_CASESTUDY_VIEW]),
          },
          {
            label: 'Danh sách log ca chụp',
            icon: 'pi pi-fw pi-history',
            routerLink: ['/casestudy-log'],
            visible: this.permissionService.containPermissions([PERMISSIONS_PACS.PACS_CASESTUDY_LOG_VIEW]),
          },
        ]
      },
    ];
  }
}
