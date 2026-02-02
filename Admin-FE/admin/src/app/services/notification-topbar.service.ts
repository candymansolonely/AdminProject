import { Injectable } from '@angular/core';
import { BaseService } from './base-service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NotificationTopbarService extends BaseService {
  override url = '/Notification';
  getNotifications(params: any): Observable<any> {
    return this.get(`${this.url}/GetNotifications`, params);
  };
  readNotifications(params: any): Observable<any> {
    return this.post(`${this.url}/Read`, params);
  }
}
