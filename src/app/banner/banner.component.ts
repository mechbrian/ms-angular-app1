import { Component, OnInit, Input, ChangeDetectionStrategy } from '@angular/core';

interface BannerContent{
  image:string;
  text:string;
}

@Component({
    selector: 'app-banner',
    imports: [],
    templateUrl: './banner.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './banner.component.css'
})

export class BannerComponent implements OnInit {
  @Input() bannerContent: BannerContent = {image: '', text: ''};
  
  constructor() { }

  ngOnInit(): void {
  }
}
