// liste-contacts.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Contact } from '../contact.interface';
import { SurvolDirective } from '../survol.directive';
import { InitialesPipe } from '../initiales.pipe';
import { MentionPipe } from '../mention.pipe';

@Component({
  selector: 'app-liste-contacts',
  standalone: true,
  imports: [CommonModule, SurvolDirective, InitialesPipe, MentionPipe],
  templateUrl: './liste-contacts.component.html',
})
export class ListeContactsComponent implements OnInit {
  contacts: Contact[] = [];
  filtreActif: boolean | null = null;

  // Propriété calculée : retourne la liste filtrée
  get contactsFiltres(): Contact[] {
    if (this.filtreActif === null) return this.contacts;
    return this.contacts.filter(c => c.actif === this.filtreActif);
  }

  ngOnInit(): void {
    this.contacts = [
      { nom: 'Ahmed Benali', email: 'ahmed@ma',    actif: true,  score: 16, role: 'admin' },
      { nom: 'Sara Alami',   email: 'sara@ma',     actif: false, score: 8,  role: 'user'  },
      { nom: 'Omar Tazi',    email: 'omar@ma',     actif: true,  score: 18, role: 'admin' },
      { nom: 'Laila Rami',   email: 'laila@ma',    actif: true,  score: 11, role: 'guest' },
      { nom: 'Youssef El',   email: 'youssef@ma',  actif: false, score: 6,  role: 'user'  },
    ];
  }
}
