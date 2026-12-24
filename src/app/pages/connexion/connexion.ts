import { Component, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Session } from '../../services/session';

@Component({
  selector: 'app-connexion',
  imports: [ReactiveFormsModule],
  templateUrl: './connexion.html',
  styleUrl: './connexion.css',
})
export class Connexion {
  private session = inject(Session);
  private router = inject(Router);
  retour = input<string>();          // ?retour=... dans l'URL
  erreur = signal('');

  form = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    motDePasse: new FormControl('', [Validators.required]),
  });

  envoyer() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();  // affiche toutes les erreurs
      return;
    }
    const { email, motDePasse } = this.form.getRawValue();
    if (this.session.connecter(email ?? '', motDePasse ?? '')) {
      this.router.navigateByUrl(this.retour() || '/evenements');
    } else {
      this.erreur.set('E-mail ou mot de passe incorrect');
    }
  }
}