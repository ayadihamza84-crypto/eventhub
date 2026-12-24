import { AbstractControl, ValidatorFn } from '@angular/forms';

export function placesDisponibles(restantes: number): ValidatorFn { // reçoit un paramètre
  return (control: AbstractControl) =>
    Number(control.value) > restantes ? { placesDisponibles: true } : null;
}