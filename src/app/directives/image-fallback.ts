import { Directive, ElementRef, inject, input } from '@angular/core';

@Directive({
  selector: 'img[appImageFallback]',
  host: {
    '(error)':'onImageError()'
  }
})
export class ImageFallback {
  private element = inject<ElementRef<HTMLImageElement>>(ElementRef);

  appImageFallback = input.required<string>();

  onImageError(){
    const image = this.element.nativeElement;
    const fallbackUrl = new URL(
      this.appImageFallback(),
      image.ownerDocument.baseURI
    ).href;

    if(image.src !== fallbackUrl){
      image.src = fallbackUrl;
    }
  }
}
