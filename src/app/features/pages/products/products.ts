import { Component, HostListener } from '@angular/core';
import { Product } from "../product/product";

interface SortOption {
  value: string;
  label: string;
}

@Component({
  selector: 'app-products',
  imports: [Product],
  standalone: true,
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  isDropdownOpen = false;
  selectedSort = 'Popularity';
  focusedOptionIndex = -1;

  sortOptions: SortOption[] = [
    { value: 'popularity', label: 'Popularity' },
    { value: 'rating', label: 'Rating' },
    { value: 'latest', label: 'Latest' },
    { value: 'price-low-high', label: 'Price: Low to High' },
    { value: 'price-high-low', label: 'Price: High to Low' }
  ];

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event) {
    const target = event.target as HTMLElement;
    if (!target.closest('.sort-dropdown-container')) {
      this.isDropdownOpen = false;
    }
  }

  toggleDropdown() {
    this.isDropdownOpen = !this.isDropdownOpen;
    if (this.isDropdownOpen) {
      this.focusedOptionIndex = this.sortOptions.findIndex(o => o.label === this.selectedSort);
    }
  }

  selectSort(option: SortOption) {
    this.selectedSort = option.label;
    this.isDropdownOpen = false;
    this.focusedOptionIndex = -1;
  }

  onKeydown(event: KeyboardEvent) {
    if (!this.isDropdownOpen) {
      if (event.key === 'Enter' || event.key === ' ' || event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        this.toggleDropdown();
      }
      return;
    }

    switch (event.key) {
      case 'Escape':
        event.preventDefault();
        this.isDropdownOpen = false;
        break;
      case 'ArrowDown':
        event.preventDefault();
        this.focusedOptionIndex = (this.focusedOptionIndex + 1) % this.sortOptions.length;
        break;
      case 'ArrowUp':
        event.preventDefault();
        this.focusedOptionIndex = (this.focusedOptionIndex - 1 + this.sortOptions.length) % this.sortOptions.length;
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        if (this.focusedOptionIndex >= 0) {
          this.selectSort(this.sortOptions[this.focusedOptionIndex]);
        }
        break;
      case 'Tab':
        this.isDropdownOpen = false;
        break;
    }
  }
}
