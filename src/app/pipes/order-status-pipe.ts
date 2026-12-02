import { Pipe, PipeTransform } from '@angular/core';
import { OrderStatus } from '../models/order.model';

@Pipe({
  name: 'orderStatus',
})
export class OrderStatusPipe implements PipeTransform {
  transform(status: OrderStatus): string {
    switch (status) {
      case OrderStatus.New:
        return 'New';
      case OrderStatus.Accepted:
        return 'Accepted';
      case OrderStatus.InPreparation:
        return 'In preparation';
      case OrderStatus.Ready:
        return 'Ready';
      case OrderStatus.InDelivery:
        return 'In delivery';
      case OrderStatus.Delivered:
        return 'Delivered';
      case OrderStatus.Cancelled:
        return 'Cancelled';
      default:
        return 'Unknown status';
    }
  }
}
