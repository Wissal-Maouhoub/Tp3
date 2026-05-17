// formulaire-contact.component.ts
import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Contact } from '../contact.interface';

@Component({
  selector: 'app-formulaire-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './formulaire-contact.component.html',
})
export class FormulaireContactComponent {

  nouveauContact: Contact = {
    nom:   '',
    email: '',
    actif: true,
    score: 10,
    role:  'user'
  };

  @Output() contactAjoute = new EventEmitter<Contact>();

  ajouter(): void {
    this.contactAjoute.emit({ ...this.nouveauContact });
    this.nouveauContact = { nom: '', email: '', actif: true, score: 10, role: 'user' };
  }
}
