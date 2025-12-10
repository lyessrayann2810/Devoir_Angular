import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'filterByName', standalone: true })
export class FilterByNamePipe implements PipeTransform {
  transform(items: any[], query: string): any[] {
    if (!items) return [];
    if (!query) return items;
    const q = (query || '').toLowerCase();
    return items.filter(p => (p.name || '').toLowerCase().includes(q));
  }
}
