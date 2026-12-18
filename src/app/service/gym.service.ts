import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Member } from '../models/member.model';
import { Plan } from '../models/plan.model';
import { Subscription } from '../models/subscription.model';

@Injectable({
  providedIn: 'root',
})
export class GymService {

  private url = 'http://localhost:8080';

  constructor(private http: HttpClient) {}

  getMembers(): Observable<Member[]> {
    return this.http.get<Member[]>(this.url + '/Member/getMembers');
  }

  createMember(body: any): Observable<Member> {
    return this.http.post<Member>(this.url + '/Member/create', body);
  }

  getPlans(): Observable<Plan[]> {
    return this.http.get<Plan[]>(this.url + '/plan/get-plans');
  }

  createPlan(body: any): Observable<Plan> {
    return this.http.post<Plan>(this.url + '/plan/create', body);
  }

  getSubscriptions(): Observable<Subscription[]> {
    return this.http.get<Subscription[]>(this.url + '/subscription/get-subscriptions');
  }

  createSubscription(body: any): Observable<Subscription> {
    return this.http.post<Subscription>(this.url + '/subscription/create', body);
  }

}
