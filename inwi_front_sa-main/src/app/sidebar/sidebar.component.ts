import { Component,Renderer2  } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
  componentsDropdownOpen: boolean = false;

  constructor(private renderer: Renderer2) { }

  toggleComponentsDropdown() {
    this.componentsDropdownOpen = !this.componentsDropdownOpen;
    const componentsNav = document.getElementById('components-nav');
    if (componentsNav) {
      if (this.componentsDropdownOpen) {
        this.renderer.addClass(componentsNav, 'show');
      } else {
        this.renderer.removeClass(componentsNav, 'show');
      }
    }
  }
}
