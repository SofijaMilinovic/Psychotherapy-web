import { Component } from '@angular/core';
import { SITE_INFO } from '../../data/site-info';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  readonly year = new Date().getFullYear();
  readonly info =SITE_INFO;
  readonly phoneHref = 'tel:' + SITE_INFO.phone.replace(/\s/g, '');
}
