import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'sortByPrice', standalone: true, pure: true })
export class SortByPricePipe implements PipeTransform {
  transform(items: any[], direction: 'asc' | 'desc' = 'asc'): any[] {
    if (!items) return [];
    return [...items].sort((a,b)=> direction==='asc' ? a.price - b.price : b.price - a.price);
  }
}
