import { Component, Input} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-listing',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './listing.component.html',
  styleUrl: './listing.component.css'
})

export class ListingComponent  {
 @Input() search = '';
  @Input() sortOrder: 'asc' | 'desc' | '' = '';

  rewards = [
    { name: 'Text Reward', points: 0, image: 'https://images.pexels.com/photos/56866/garden-rose-red-pink-56866.jpeg?cs=srgb&dl=pexels-pixabay-56866.jpg&fm=jpg' },
    { name: 'Dairy Farm $20 ', points: 2, image: 'https://motoristprod.s3.amazonaws.com/uploads/reward/image/19/Fairprice_Voucher-new.png' },
    { name: 'Qoo10 $5 (Code + Pin) together', points: 10, image: 'https://tse2.mm.bing.net/th/id/OIP.ybXdxdqt4zYTtvGT4Kx34QHaHa?pid=Api&P=0&h=180' },
    { name: 'Grab $10', points: 160, image: 'https://up.yimg.com/ib/th/id/OIP.H3Op6QXuEXRcnOBvM-EMkwHaHa?pid=Api&rs=1&c=1&qlt=95&w=114&h=114' },
    { name: 'Amazon', points: 10, image: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg' }
  ];

  get filteredRewards() {
    let filtered = this.rewards.filter(r =>
      r.name.toLowerCase().includes(this.search.toLowerCase())
    );
    if (this.sortOrder === 'asc') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else if (this.sortOrder === 'desc') {
      filtered.sort((a, b) => b.name.localeCompare(a.name));
    }
    return filtered;
  }
}