import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LanguageService } from '../../../services/language.service';
import { PHONE_DISPLAY, PHONE_TEL } from '../../site';

@Component({
  selector: 'app-cta',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cta.component.html',
  styleUrl: './cta.component.scss'
})
export class CtaComponent {
  currentLanguage: string = 'ka';
  readonly phone = { display: PHONE_DISPLAY, tel: PHONE_TEL };

  constructor(
    private languageService: LanguageService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.currentLanguage = this.languageService.getCurrentLanguage();
  }

  translate(key: string): string {
    return this.languageService.translate(key);
  }




  // Component can be extended with input properties if needed
  // @Input() title: string = 'Ready to Learn More?';
  // @Input() description: string = 'Contact us today to discuss how we can help you and your family';
  // @Input() buttonText: string = 'Get in Touch';
  // @Input() buttonLink: string = '/contact';
} 