import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-espace-messagerie',
  templateUrl: './espace-messagerie.component.html',
  styleUrls: ['./espace-messagerie.component.css'] 
})
export class EspaceMessagerieComponent implements OnInit {
  searchTerm: string = '';
  currentRecipient: string = '';
  messageContent: string = '';

  usernames: string[] = ['Souhail', 'Salma', 'Reda', 'Kenza'];
  filteredUsernames: string[] = [];

  messages: any[] = [];
  unreadMessagesCount: { [key: string]: number } = {};
any: any;

  ngOnInit(): void {
    this.filteredUsernames = [...this.usernames];
    this.usernames.forEach(username => {
      this.unreadMessagesCount[username] = Math.floor(Math.random() * 5); // aléatoire
    });
  }

  updateFilteredUsernames() {
    this.filteredUsernames = this.usernames.filter(username =>
      username.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  messagesForUser(username: string) {
    this.currentRecipient = username;
    this.messages = [
      { from: username, message: 'Bonjour !', sentAt: new Date(), align: 'left' },
      { from: 'Moi', message: 'Salut !', sentAt: new Date(), align: 'right' }
    ];
    this.unreadMessagesCount[username] = 0;
  }

  handleKeyPress(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      this.sendMessage();
    }
  }

  sendMessage() {
    if (this.messageContent.trim()) {
      this.messages.push({
        message: this.messageContent,
        from: 'Moi',
        sentAt: new Date(),
        align: 'right'
      });
      this.messageContent = '';
    }
  }
}
