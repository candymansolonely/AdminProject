import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'patientDate'
})
export class PatientDatePipe implements PipeTransform {
  transform(dob?: string, yob?: string): string {
    if (dob) {
      // Nếu là dạng "yyyyMMdd" → định dạng lại
      const y = dob.substring(0, 4);
      const m = dob.substring(4, 6);
      const d = dob.substring(6, 8);
      return `${d}/${m}/${y}`;
    } else if (yob) {
      // Chỉ có năm sinh
      return yob;
    }
    return '';
  }
}
