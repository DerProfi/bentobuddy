import { Component } from '@angular/core';

interface Recipe {
  id: number;
  title: string;
  image: string;
  category: string;
  rating: number;
  ratingCount: number;
  duration: string;
  portions: number;
  date: string;
  tags: string[];
  draft: boolean;
}

@Component({
  selector: 'app-account',
  standalone: true,
  templateUrl: './account.component.html',
  styleUrls: ['./account.component.scss']
})
export class AccountComponent {
  recipes: Recipe[] = [
    {
      id: 1,
      title: "Proteinreiche Bowl mit gegrilltem Hähnchen",
      image: "assets/img/meal-prep-adobestock-261802494.jpg",
      category: "Hauptgericht",
      rating: 4.8,
      ratingCount: 124,
      duration: "25 Min",
      portions: 4,
      date: "15.1.2024",
      tags: ["Protein", "Low Carb", "Glutenfrei"],
      draft: true
    },
    {
      id: 2,
      title: "Bunte Bowl mit Kichererbsen, Süßkartoffeln und Tahini-Dressing",
      image: "assets/img/recipe2.jpg",
      category: "Hauptgericht",
      rating: 4.6,
      ratingCount: 89,
      duration: "35 Min",
      portions: 3,
      date: "12.1.2024",
      tags: ["Vegan", "Ballaststoffreich", "Glutenfrei"],
      draft: false
    }
    // Weitere Rezepte hier nach Bedarf...
  ];
}
