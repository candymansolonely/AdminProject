import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { environment } from "admin-fe/src/environments/environment";
import { IAppConfig, INIT_APP_CONFIG_MODEL } from "@/models/app-config.model";
import { OAuthCustomService } from "common-lib/src/lib/services/oauth-custom.service";
import { CustomTranslateService } from "common-lib/src/lib/services/custom-translate.service";
import {AccessTypeService} from '../../../../common-lib/src/lib/services/access-type.service';
@Injectable({
  providedIn: 'root'
})
export class AppConfigService {
  private config: IAppConfig = INIT_APP_CONFIG_MODEL;
  private oAuthCustomService = inject(OAuthCustomService);
  private customTranslateService = inject(CustomTranslateService);
  private accessTypeService = inject(AccessTypeService);

  private options = {
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      DataType: 'application/json',
    },
  };

  private http = inject(HttpClient);
  load(): Promise<boolean> {
    return new Promise((resolve, reject) => {
      this.http
        .get(
          `../../assets/config/${environment.env}.json`,
          this.options
        )
        .subscribe({
          next: (data: any) => {
            this.setConfig(data).then(() => resolve(true));
          },
          error: (error) => {
            console.error('Error loading config:', error || 'Server Error');
            reject(false);
          },
        });
    });
  }
  private setConfig = async (data: any): Promise<void> => {
    Object.assign(this.config, data);
    // load oauth2
    await this.oAuthCustomService.initOAuth2(data.oauth, this.config);
    // await this.customTranslateService.getDictionary(data.api.baseUrl + "/CommonData/get-dictionary");
  };

  // getPacsViewerConfig() {
  //   const pacs = this.config.pacsviewer;
  //   const isIp = this.accessTypeService.isIp();

  //   return {
  //     viewerUrl: isIp ? pacs.viewerIP : pacs.viewerDomain,
  //     previewUrl: isIp ? pacs.previewMinioIP : pacs.previewMinioDomain
  //   };
  // }

  getConfig = () => this.config;
}
