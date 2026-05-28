import { Component, signal, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrls: [],
})
export class HomeComponent implements OnInit, OnDestroy {
  activeSlide = signal(0);
  private intervalId: any;
  
  slides = [
    {
      title: 'THE CONCRETE VILLA',
      subtitle: '01 / FEATURED SPATIAL SYSTEM',
      imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80'
    },
    {
      title: 'CONCRETE HEIGHTS FACADE',
      subtitle: '02 / ARCHITECTURAL MONUMENT',
      imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=80'
    },
    {
      title: 'FOREST OVERHANG CABIN',
      subtitle: '03 / NATURE INTEGRATION',
      imageUrl: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1600&q=80'
    }
  ];

  ngOnInit() {
    this.startAutoScroll();
  }

  ngOnDestroy() {
    this.stopAutoScroll();
  }

  startAutoScroll() {
    this.intervalId = setInterval(() => {
      this.nextSlide(true);
    }, 4000); // Scroll automatically every 4 seconds
  }

  stopAutoScroll() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  prevSlide() {
    this.activeSlide.update(curr => (curr === 0 ? this.slides.length - 1 : curr - 1));
    this.resetAutoScroll();
  }

  nextSlide(isAuto = false) {
    this.activeSlide.update(curr => (curr === this.slides.length - 1 ? 0 : curr + 1));
    if (!isAuto) {
      this.resetAutoScroll();
    }
  }

  resetAutoScroll() {
    this.stopAutoScroll();
    this.startAutoScroll();
  }
}
