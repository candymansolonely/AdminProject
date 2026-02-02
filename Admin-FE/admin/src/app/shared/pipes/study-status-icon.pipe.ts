import { Pipe, PipeTransform } from '@angular/core';
import {StudyStatus, Constants} from '@/shared/constants/constants';

@Pipe({
  name: 'studyStatusIcon',
})

export class StudyStatusPipe implements PipeTransform {
  transform(
    rowData: {
      status: number;
      isClone?: boolean | null;
      isUpload?: boolean | null;
      isMatched?: boolean | null;
      worklistCount?: number | null;
    }
  ): any[] {
    if (!rowData) return [];
    const result: any[] = [];
    const meta = Constants.STUDY_STATUS_ICON[rowData.status as StudyStatus];
    if (meta?.icon) {
      result.push({
        type: 'pi',
        value: meta.icon,
        tooltip: meta.label || ''
      });
    }
    if (rowData.isMatched) {
      result.push({
        type: 'svg',
        svg: 'assets/images/icon/matched.svg',
        count: rowData.worklistCount ?? 0,
        tooltip: rowData.worklistCount
          ? `Matched (${rowData.worklistCount})`
          : 'Matched'
      });
    }
    if (rowData.isClone) {
      result.push({
        type: 'pi',
        value: 'pi pi-clone',
        tooltip: 'Cloning'
      });
    }
    if (rowData.isUpload) {
      result.push({
        type: 'pi',
        value: 'pi pi-upload',
        tooltip: 'Uploading'
      });
    }
    return result;
  }
}
