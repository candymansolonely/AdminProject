import { Injectable } from '@angular/core';
import { createClient, REALTIME_LISTEN_TYPES, SupabaseClient } from '@supabase/supabase-js';
import { AppConfigService } from './app-config.service';

@Injectable({
    providedIn: 'root'
})
export class SupabaseService {
  supabase: SupabaseClient;
  constructor(
      private appConfigService: AppConfigService,
  ) {
    this.supabase = createClient(
      this.appConfigService.getConfig().supabase.url,
      this.appConfigService.getConfig().supabase.key
    );
  }
  registerChannel(channelName: string) {
    const eventsToSubscribe: string[] = [];
    const channel = this.supabase.channel(channelName);
    eventsToSubscribe.forEach((eventName) => {
      channel.on(
        REALTIME_LISTEN_TYPES.BROADCAST,
        { event: eventName },
        (payload: any) => {
          console.log(`CHANNEL EVENT: ${eventName}`);
          console.log(payload);
        }
      );
    });
    channel.subscribe();
  }
}
