import { Component } from '@angular/core';
import { RouterLink } from '@angular/router'; // 1. Import RouterLink

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink], // 2. Add RouterLink here
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

}
