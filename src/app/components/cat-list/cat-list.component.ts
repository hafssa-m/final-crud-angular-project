import { Component, OnInit } from '@angular/core';
import { CatService } from '../../services/cat.service';
import { Cat } from '../../models/cat.model';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; 
@Component({
  selector: 'app-cat-list',
  templateUrl: './cat-list.component.html',
  styleUrls: ['./cat-list.component.scss'],
    standalone: true,
  imports: [CommonModule,RouterModule],


})
export class CatListComponent implements OnInit {
  cats: Cat[] = [];

  constructor(private catService: CatService) {}

  ngOnInit(): void {
    this.getCats();
  }

  getCats(): void {
    this.cats = this.catService.getCats();
  }

  deleteCat(id: number): void {
    this.catService.deleteCat(id);
    this.getCats();
  }
}
