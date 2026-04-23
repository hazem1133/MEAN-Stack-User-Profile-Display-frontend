import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent implements OnInit {
  users: any[] = [];
  error: string = '';
  loading: boolean = true;

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef  // 👈 add this
  ) {}

  ngOnInit(): void {
    this.http.get<any[]>('http://localhost:3000/api/users').subscribe({
      next: (data) => {
        this.users = data;
        this.loading = false;
        this.cdr.detectChanges();  // 👈 force update
      },
      error: (err) => {
        this.error = 'Could not load users.';
        this.loading = false;
        this.cdr.detectChanges();  // 👈 force update
      }
    });
  }
}
