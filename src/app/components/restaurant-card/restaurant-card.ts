import { Component, model } from '@angular/core';
import { Restaurant } from '../../models/restaurant.model';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { NgClass } from '@angular/common';
import { ImageFallback } from '../../directives/image-fallback';

@Component({
  imports: [RouterLink, CurrencyPipe, NgClass, ImageFallback],
  selector: 'app-restaurant-card',
  styleUrl: './restaurant-card.scss',
  templateUrl: './restaurant-card.html',
})
export class RestaurantCard {
  restaurant = model<Restaurant>({
    id: null,
    name: "",
    description: "",
    cuisine: "",
    imageUrl: "",
    rating: null,
    deliveryTimeMin: null,
    deliveryTimeMax: null,
    deliveryFee: null,
    minimumOrderValue: null,
    address: '',
    isActive: null
  });


}
