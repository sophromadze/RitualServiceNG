import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CtaComponent } from '../../shared/components/cta/cta.component';
import { LanguageService } from '../../services/language.service';
import { SeoService } from '../../services/seo.service';
import { IMG } from '../../shared/responsive-image';
import { Lang } from '../../shared/site';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterModule, CtaComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent implements OnInit {
  currentLanguage: string = 'ka';
  readonly img = IMG;

  constructor(private languageService: LanguageService, private seoService: SeoService) {
    this.currentLanguage = this.languageService.getCurrentLanguage();
  }

  ngOnInit(): void {
    // Title/description intentionally untouched (site defaults, as before).
    const lang = this.currentLanguage as Lang;
    this.seoService.setJsonLd([
      this.seoService.breadcrumbSchema(lang, [
        { name: this.translate('nav.home'), path: '' },
        { name: this.translate('nav.about'), path: '/about' },
      ]),
    ]);
    this.seoService.setLcpPreload(null, '');
  }

  translate(key: string): string {
    return this.languageService.translate(key);
  }
}
