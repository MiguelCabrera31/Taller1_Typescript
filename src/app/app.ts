import { Component } from '@angular/core';
import { Serie } from './serie';
import { SERIES } from './data';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  title = 'Listado de Series';
  series: Serie[] = SERIES;

  trackById = (_index: number, s: Serie) => s.id;

  get avgSeasons(): number {
    if (this.series.length === 0) return 0;
    const total = this.series.reduce((acc, s) => acc + s.seasons, 0);
    return +((total / this.series.length).toFixed(2));
  }
}
