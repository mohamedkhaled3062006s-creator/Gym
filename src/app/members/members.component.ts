import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GymService } from '../service/gym.service';
import { AuthService } from '../service/auth.service';
import { Member } from '../models/member.model';

@Component({
  selector: 'app-members',
  templateUrl: './members.component.html',
  styleUrls: ['./members.component.css'],
})
export class MembersComponent implements OnInit {

  members: Member[] = [];

  fullName: string = '';
  phone: string = '';
  email: string = '';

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
    this.loadMembers();
  }

  loadMembers() {
    this.gymService.getMembers().subscribe((data) => {
      this.members = data;
    });
  }

  addMember() {
    if (this.fullName === '' || this.phone === '') {
      this.message = 'Please fill the name and phone.';
      return;
    }

    let body = {
      fullName: this.fullName,
      phone: this.phone,
      email: this.email,
      date: new Date().toISOString().substring(0, 10),
    };

    this.gymService.createMember(body).subscribe(() => {
      this.fullName = '';
      this.phone = '';
      this.email = '';
      this.message = '';
      this.loadMembers();
    });
  }

}
