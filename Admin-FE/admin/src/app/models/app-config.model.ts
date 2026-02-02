export interface IAppConfig {
  api: {
    baseUrl: string,
    identityBackendUrl: string
  };
  cookie: {
    identity: string,
    msa: string
  };
  projectTitle: string;
  favicon: string;
  supabase: {
    url: string;
    key: string;
  }
}

export const INIT_APP_CONFIG_MODEL: IAppConfig = {
  api: {
    baseUrl: '',
    identityBackendUrl: ''
  },
  cookie: {
    identity: '',
    msa: ''
  },
  projectTitle: '',
  favicon: '',
  supabase: {
    url: '',
    key: ''
  }
};
