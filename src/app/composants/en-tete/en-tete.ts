import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Session } from '../../services/session';
import { Reservations } from '../../services/reservations';

@Component({
  selector: 'app-en-tete',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './en-tete.html',
  styleUrl: './en-tete.css',
})
export class EnTete {
  protected session = inject(Session);
  private router = inject(Router);
  protected reservations = inject(Reservations);

  deconnecter() {
    this.session.deconnecter();
    this.router.navigateByUrl('/evenements');
  }
}