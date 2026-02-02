import { Injectable } from '@angular/core';
import { BaseService } from './base-service';

@Injectable({
  providedIn: 'root'
})
export class CommonDataService extends BaseService {
  override url = '/CommonData';
  getGetConfigByCode(params: any){
    return this.get(`${this.url}/GetConfigByCode`, params);
  }
}
