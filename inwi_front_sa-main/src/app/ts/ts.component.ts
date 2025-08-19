import { Component } from '@angular/core';

@Component({
  selector: 'app-ts',
templateUrl: './ts.component.html',
styleUrls: ['./ts.component.css']
})
export class TsComponent {
  dropdownOpen: boolean = false;
  messagesDropdownOpen: boolean = false;
  notificationsDropdownOpen: boolean = false;

  constructor() {}

  toggleDropdown() {
    this.dropdownOpen = !this.dropdownOpen;
    this.messagesDropdownOpen = false;
    this.notificationsDropdownOpen = false;
  }

  toggleMessagesDropdown(event: Event) {
    event.stopPropagation();
    this.messagesDropdownOpen = !this.messagesDropdownOpen;
    this.dropdownOpen = false;
    this.notificationsDropdownOpen = false;
  }

  toggleNotificationsDropdown(event: Event) {
    event.stopPropagation();
    this.notificationsDropdownOpen = !this.notificationsDropdownOpen;
    this.dropdownOpen = false;
    this.messagesDropdownOpen = false;
  }
}
 
