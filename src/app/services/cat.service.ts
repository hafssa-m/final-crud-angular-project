import { Injectable } from '@angular/core';
import { Cat } from '../models/cat.model';

@Injectable({
  providedIn: 'root'
})
export class CatService {
  private cats: Cat[] = [
    { id: 1, name: 'biso', breed: 'Persian', age: 3, color: 'White' },
    { id: 2, name: 'kishu', breed: 'Maine Coon', age: 5, color: 'Black,white,orange' },
    { id: 3, name: 'sunny', breed: 'Tabby', age: 2, color: 'Orange' }
  ];

  getCats(): Cat[] {
    return this.cats;
  }

  getCat(id: number): Cat | undefined {
    return this.cats.find(cat => cat.id === id);
  }

  addCat(cat: Cat) {
    this.cats.push(cat);
  }

  updateCat(updatedCat: Cat) {
    const index = this.cats.findIndex(cat => cat.id === updatedCat.id);
    if (index !== -1) {
      this.cats[index] = updatedCat;
    }
  }

  deleteCat(id: number) {
    this.cats = this.cats.filter(cat => cat.id !== id);
  }
}