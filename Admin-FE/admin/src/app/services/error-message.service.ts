import { Injectable } from '@angular/core';
import { NotificationService } from 'common-lib/src/public-api';
import { Constants } from '@/shared/constants/constants';

@Injectable({
  providedIn: 'root'
})
export class ErrorMessageService {
  constructor(private notifyService: NotificationService) { }

  handleErrorMessage(error: any) {
    if (error?.length > 0) {
      error.forEach((e: any) => {
        if (e.message) {
          if(e.code === Constants.RESPONSE_CODE.SUCCESS){
            this.notifyService.success(Constants.MESSAGE_SUCCESS, e.message);
          }
          this.notifyService.error(Constants.MESSAGE_ERROR, e.message);
        } else {
          const notificationMsg =
            'Vui lòng liên hệ với admin để được hỗ trợ. Mã lỗi: ' +
            (e.code || 'unknown') +
            '. Chi tiết lỗi: ' +
            (e.message || 'unknown') +
            '.';
          this.notifyService.error(Constants.MESSAGE_ERROR, notificationMsg);
        }
      });
    } else {
      this.notifyService.error(Constants.MESSAGE_ERROR, 'Unknown error. Vui lòng liên hệ với admin để được hỗ trợ.');
    }
  }
}