import { Component, ElementRef, HostListener, ViewChild } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {

  showDropdown = false;

  @ViewChild('userMenu') userMenu!: ElementRef;

  toggleDropdown(event: Event) {
    event.stopPropagation(); // Prevent immediate close
    this.showDropdown = !this.showDropdown;
  }

  // Listen for outside clicks
  @HostListener('document:click', ['$event'])
  clickOutside(event: Event) {
    if (this.showDropdown && !this.userMenu.nativeElement.contains(event.target)) {
      this.showDropdown = false;
    }
  }
}
