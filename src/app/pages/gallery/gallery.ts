import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

interface GalleryItem {
  title: string;
  category: 'architecture' | 'interior';
  location: string;
  year: string;
  imageUrl: string;
  // classes to support asymmetrical editorial sizes in grid layout
  gridClasses: string;
  aspectClass: string;
}

@Component({
  selector: 'app-gallery',
  imports: [CommonModule],
  templateUrl: './gallery.html',
  styleUrls: [],
})
export class GalleryComponent {
  selectedCategory = signal<string>('all');

  galleryItems: GalleryItem[] = [
    {
      title: 'THE CONCRETE VILLA',
      category: 'architecture',
      location: 'GENEVA, SWITZERLAND',
      year: '2024',
      imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      gridClasses: 'md:col-span-8',
      aspectClass: 'aspect-[16/10] md:aspect-[16/9]'
    },
    {
      title: 'SLATE LIVING RESIDENCE',
      category: 'interior',
      location: 'ASPEN, USA',
      year: '2025',
      imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      gridClasses: 'md:col-span-4',
      aspectClass: 'aspect-[4/5] md:aspect-[3/4]'
    },
    {
      title: 'BRUTALIST PAVILION',
      category: 'architecture',
      location: 'MUNICH, GERMANY',
      year: '2023',
      imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      gridClasses: 'md:col-span-4',
      aspectClass: 'aspect-[4/5] md:aspect-[3/4]'
    },
    {
      title: 'RAW KITCHEN SYSTEM',
      category: 'interior',
      location: 'MILAN, ITALY',
      year: '2024',
      imageUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      gridClasses: 'md:col-span-8',
      aspectClass: 'aspect-[16/10] md:aspect-[16/9]'
    },
    {
      title: 'CONCRETE HEIGHTS FACADE',
      category: 'architecture',
      location: 'TOKYO, JAPAN',
      year: '2022',
      imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
      gridClasses: 'md:col-span-6',
      aspectClass: 'aspect-square md:aspect-[4/3]'
    },
    {
      title: 'STONE MATERIAL BATHROOM',
      category: 'interior',
      location: 'LONDON, UK',
      year: '2023',
      imageUrl: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
      gridClasses: 'md:col-span-6',
      aspectClass: 'aspect-square md:aspect-[4/3]'
    },
    {
      title: 'FOREST OVERHANG CABIN',
      category: 'architecture',
      location: 'OSLO, NORWAY',
      year: '2025',
      imageUrl: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
      gridClasses: 'md:col-span-8',
      aspectClass: 'aspect-[16/10] md:aspect-[16/9]'
    },
    {
      title: 'SUNLIT STAIRCASE VOID',
      category: 'interior',
      location: 'MELBOURNE, AUSTRALIA',
      year: '2024',
      imageUrl: 'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1200&q=80',
      gridClasses: 'md:col-span-4',
      aspectClass: 'aspect-[4/5] md:aspect-[3/4]'
    }
  ];

  // Computed signal to filter items efficiently in real-time
  filteredItems = computed(() => {
    const cat = this.selectedCategory();
    if (cat === 'all') {
      return this.galleryItems;
    }
    return this.galleryItems.filter(item => item.category === cat);
  });

  setCategory(category: string) {
    this.selectedCategory.set(category);
  }
}
