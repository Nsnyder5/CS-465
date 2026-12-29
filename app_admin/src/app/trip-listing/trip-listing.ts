import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { finalize } from 'rxjs';
import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';
import { TripCard } from '../trip-card/trip-card';

@Component({
  selector: 'app-trip-listing',
  standalone: true,
  imports: [CommonModule, TripCard],
  templateUrl: './trip-listing.html',
  styleUrl: './trip-listing.css'
})
export class TripListing implements OnInit {
  trips: Trip[] = [];
  message = '';

  constructor(
    private tripDataService: TripData,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.getTrips();
  }

  private getTrips(): void {
    this.message = 'Searching for trips...';
    this.tripDataService
      .getTrips()
      .pipe(
        finalize(() => {
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (trips) => {
          this.trips = (trips || []).filter((t) => Boolean(t && (t.code || t.name)));
          this.message = this.trips.length > 0 ? '' : 'There are no trips in the database.';
        },
        error: (err) => {
          console.error(err);
          this.message = 'Error retrieving trips from the API.';
        }
      });
  }

  onDeleteTrip(tripCode: string): void {
    this.tripDataService.deleteTrip(tripCode).subscribe({
      next: () => {
        this.trips = this.trips.filter((t) => t.code !== tripCode);
        this.message = this.trips.length > 0 ? '' : 'There are no trips in the database.';
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
        this.message = 'Error deleting trip.';
        this.cdr.detectChanges();
      }
    });
  }
}