import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'discount',
})
export class DiscountPipe implements PipeTransform {
  // transform(value: unknown, ...args: unknown[]): unknown {
  transform(value: number, percentage: number = 10): number {
    return value * (1 - percentage / 100);
  }
}
