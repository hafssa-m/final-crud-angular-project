import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Cat } from '../../models/cat.model';
import { CatService } from '../../services/cat.service';
@Component({
  selector: 'app-cat-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './cat-form.component.html',
  styleUrls: ['./cat-form.component.scss']
})
export class CatFormComponent implements OnInit {
  cat: Cat = { id: 0, name: '', breed: '', age: 0, color: '' };
  isEditMode = false;

  constructor(
    private catService: CatService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      const cat = this.catService.getCat(+id);
      if (cat) {
        this.cat = { ...cat };
      }
    }
  }

  saveCat() {
    if (this.isEditMode) {
      this.catService.updateCat(this.cat);
    } else {
      this.catService.addCat({ ...this.cat, id: Date.now() });
    }
    this.router.navigate(['/cats']);
  }

  cancel() {
    this.router.navigate(['/cats']);
  }
}