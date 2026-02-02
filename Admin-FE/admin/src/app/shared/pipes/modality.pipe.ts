import { Pipe, PipeTransform } from '@angular/core';
import { CommonValue } from 'common-lib/src/lib/constants/constant';

@Pipe({
  name: 'modality'
})
export class ModalityPipe implements PipeTransform {

  transform(value: any): string {
    const parsed = parseInt(value);
    let type =CommonValue.MODALITY_TYPES_LABEL.find(en => en.value == parsed);
    return type?.main + ' - ' + type?.value;
  }

}
