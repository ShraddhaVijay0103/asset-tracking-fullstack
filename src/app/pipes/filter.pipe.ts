import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'filter' })
export class FilterPipe implements PipeTransform {
  transform(list: any[], text: string) {
    if (!text) return list;

    text = text.toLowerCase();

    return list.filter((x) => JSON.stringify(x).toLowerCase().includes(text));
  }
}
