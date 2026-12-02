import { Component, inject, input } from '@angular/core';
import { RestaurantsService } from '../../../services/restaurants-service';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [RouterLink, CurrencyPipe],
  selector: 'app-restaurant-details-admin',
  styleUrl: './restaurant-details-admin.scss',
  templateUrl: './restaurant-details-admin.html',
})
export class RestaurantDetailsAdmin {
  restaurantsService = inject(RestaurantsService);
  readonly id = input.required<string>();

  restaurant = this.restaurantsService.selectedRestaurant;

  ngOnInit(){
    this.restaurantsService.GetById(Number(this.id()));
  }
}
