import { Component, computed, inject, input } from '@angular/core';
import { MenuService } from '../../services/menu-service';
import { CartService } from '../../services/cart-service';
import { CurrencyPipe } from '@angular/common';
import { ImageFallback } from '../../directives/image-fallback';

@Component({
  imports: [CurrencyPipe, ImageFallback],
  selector: 'app-product-details',
  styleUrl: './product-details.scss',
  templateUrl: './product-details.html',
})
export class ProductDetails {
  private menuService = inject(MenuService);
  cartService = inject(CartService);

  restaurantId = input<string>();
  productId  = input<string>();

  product = this.menuService.selectedProduct;

   AddToCart(productId: number){
    this.cartService.AddToCart(Number(this.restaurantId()), productId);
  }

  ngOnInit(){
    const restaurantId = this.restaurantId();
    const productId = this.productId();

    if (restaurantId === undefined || productId === undefined)
      return undefined;

    this.menuService.GetProductDetails(Number(this.restaurantId()), Number(this.productId()))
  }
}
