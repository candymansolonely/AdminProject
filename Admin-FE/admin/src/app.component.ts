import { AppConfigService } from '@/services/app-config.service';
import { registerLocaleData } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NotificationComponent, PermissionService } from 'common-lib/src/public-api';
import localeVi from '@angular/common/locales/vi';
import { OAuthCustomService } from 'common-lib/src/lib/services/oauth-custom.service';
import { AccountService } from '@/services/account.service';
import { StorageKeys } from 'common-lib/src/lib/constants/constant';

registerLocaleData(localeVi);

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule, NotificationComponent],
  template: `
    <lib-notification></lib-notification>
    <router-outlet></router-outlet>`
})
export class AppComponent {
  configService = inject(AppConfigService);
  accountService = inject(AccountService);
  oAuthCustomService = inject(OAuthCustomService);
  permissionService = inject(PermissionService);

  constructor(){
    document.title = this.configService.getConfig().projectTitle;
    let favicon = document.querySelector("link[rel='icon']");
    favicon?.setAttribute("href",this.configService.getConfig().favicon);

    if(!this.oAuthCustomService.getEnableOAuth2() || this.oAuthCustomService.isValidAuthenticated()){
      this.accountService.getUserInfo().subscribe({
        next: (res) => {
          console.log(res);
          const permissions = (res.roles as any[]).map(en => en.permission);
          localStorage.setItem(StorageKeys.USER_PERMISSIONS, JSON.stringify(permissions));
          localStorage.setItem(StorageKeys.USER_INFO, JSON.stringify({id: res.id, name: res.name}));
          this.permissionService.setUserPermissions(permissions);
        },
        error: (err) => {
          console.error("Tải thông tin người dùng thất bại");
        }
      });
    }

  }
}
