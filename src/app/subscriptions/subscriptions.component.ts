import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GymService } from '../service/gym.service';
import { AuthService } from '../service/auth.service';
import { Member } from '../models/member.model';
import { Plan } from '../models/plan.model';
import { Subscription } from '../models/subscription.model';

@Component({
  selector: 'app-subscriptions',
  templateUrl: './subscriptions.component.html',
  styleUrls: ['./subscriptions.component.css'],
})
export class SubscriptionsComponent implements OnInit {

  subscriptions: Subscription[] = [];
  members: Member[] = [];
  plans: Plan[] = [];

  memberId: number = 0;
  planId: number = 0;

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
    this.loadSubscriptions();
    this.gymService.getMembers().subscribe((data) => {
      this.members = data;
    });
    this.gymService.getPlans().subscribe((data) => {
      this.plans = data;
    });
  }

  loadSubscriptions() {
    this.gymService.getSubscriptions().subscribe((data) => {
      this.subscriptions = data;
    });
  }

  subscribe() {
    if (this.memberId == 0 || this.planId == 0) {
      this.message = 'Please choose a member and a plan.';
      return;
    }

    let body = {
      member: { id: this.memberId },
      plan: { id: this.planId },
    };

    this.gymService.createSubscription(body).subscribe(() => {
      this.memberId = 0;
      this.planId = 0;
      this.message = '';
      this.loadSubscriptions();
    });
  }

}
