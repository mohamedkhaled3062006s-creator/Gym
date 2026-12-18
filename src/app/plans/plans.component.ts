import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GymService } from '../service/gym.service';
import { AuthService } from '../service/auth.service';
import { Plan } from '../models/plan.model';

@Component({
  selector: 'app-plans',
  templateUrl: './plans.component.html',
  styleUrls: ['./plans.component.css'],
})
export class PlansComponent implements OnInit {

  plans: Plan[] = [];

  name: string = '';
  price: number = 0;
  durationMonths: number = 1;

  message: string = '';

  constructor(
    private gymService: GymService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['login']);
      return;
    }
    this.loadPlans();
  }

  isAdmin() {
    return this.authService.isAdmin();
  }

  loadPlans() {
    this.gymService.getPlans().subscribe((data) => {
      this.plans = data;
    });
  }

  addPlan() {
    if (this.name === '' || this.price <= 0 || this.durationMonths <= 0) {
      this.message = 'Please fill the name, price and months.';
      return;
    }

    let body = {
      name: this.name,
      price: this.price,
      durationMonths: this.durationMonths,
    };

    this.gymService.createPlan(body).subscribe(() => {
      this.name = '';
      this.price = 0;
      this.durationMonths = 1;
      this.message = '';
      this.loadPlans();
    });
  }

}
