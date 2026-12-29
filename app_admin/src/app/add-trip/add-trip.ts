import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';

@Component({
  selector: 'app-add-trip',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-trip.html',
  styleUrl: './add-trip.css'
})
export class AddTrip {
  trip: Trip = {
    code: '',
    name: '',
    length: '',
    start: '2027-07-01',
    resort: '',
    perPerson: '$999.00',
    image: 'reef1.jpg',
    description: ''
  };
  errorMessage = '';

  constructor(private tripDataService: TripData, private router: Router) {}

  onSubmit(): void {
    this.tripDataService.addTrip(this.trip).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Could not add trip. Check all fields and unique code.';
      }
    });
  }
}