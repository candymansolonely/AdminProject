export class StorageKeys {
  public static readonly CASESTUDY = 'targetCaseStudy';
  public static readonly CASESTUDY_LOG = 'targetCaseStudyLog';
}
export enum Action {
  CREATE,
  UPDATE,
  DELETE,
  SEARCH,
  IMPORT,
  VIEW,
  MSA,
  DISABLE,
  BLOCK,
  LOCK,
  EXPORT
}

export enum StudyStatus {
  Normal = 0,
  Receiving = 1,
  Uploading = 2,
  Cloning = 3
}

export class Constants {
  public static readonly MESSAGE_ERROR = 'Lỗi';
  public static readonly MESSAGE_SUCCESS = 'Thành công';

  public static readonly RESPONSE_CODE = {
    UNKNOWN: -1,
    SUCCESS: 0,
    SERVER_ERROR: 500,
  };

  public static readonly STUDY_STATUS_ICON: Record<StudyStatus, { label: any; icon?: any }> = {
    [StudyStatus.Normal]: { label: '' },
    [StudyStatus.Receiving]: { label: '', icon: 'pi pi-download' },
    [StudyStatus.Uploading]: { label: '', icon: 'pi pi-spinner-dotted' },
    [StudyStatus.Cloning]: { label: '', icon: 'pi pi-spinner-dotted' }
  };
}
