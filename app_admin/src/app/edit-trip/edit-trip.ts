import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';

@Component({
  selector: 'app-edit-trip',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-trip.html',
  styleUrl: './edit-trip.css'
})
export class EditTrip implements OnInit {
  tripCode = '';
  trip: Trip = {
    code: '',
    name: '',
    length: '',
    start: '',
    resort: '',
    perPerson: '',
    image: '',
    description: ''
  };
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private tripDataService: TripData
  ) {}

  ngOnInit(): void {
    this.tripCode = this.route.snapshot.paramMap.get('tripCode') || '';
    if (this.tripCode) {
      this.tripDataService.getTrip(this.tripCode).subscribe({
        next: (data) => {
          this.trip = {
            ...data,
            start: data.start ? data.start.slice(0, 10) : ''
          };
        },
        error: (err) => {
          console.error(err);
          this.errorMessage = 'Could not load trip details.';
        }
      });
    }
  }

  onSubmit(): void {
    this.tripDataService.updateTrip(this.tripCode, this.trip).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Could not update trip.';
      }
    });
  }
}