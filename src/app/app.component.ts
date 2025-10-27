import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ListingComponent } from './listing/listing.component';
import { FooterComponent } from './footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, FormsModule,ListingComponent,FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'rewardz';
  searchTerm = '';
  sortOrder: 'asc' | 'desc' | '' = '';
  isSortPanelOpen = false;

  toggleSortPanel() {
    this.isSortPanelOpen = !this.isSortPanelOpen;
  }

  closeSortPanel() {
    this.isSortPanelOpen = false;
  }

  setSort(order: 'asc' | 'desc') {
    this.sortOrder = order;
  }

  applySort() {
    this.closeSortPanel();
  }
}
