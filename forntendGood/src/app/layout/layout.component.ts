import { CommonModule } from '@angular/common';
import { Component, HostListener, OnInit } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { filter, Subscription } from 'rxjs';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, ButtonModule],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css',
})
export class LayoutComponent implements OnInit {
  protected readonly title = 'Book Haven';
  protected readonly currentYear = new Date().getFullYear();
  protected isMobile: boolean = false;
  protected sideNavOpen: boolean = false;
  protected isAdmin = false;
  protected currentUserEmail: string | undefined;
  protected isLoggedIn: boolean = false;
  private routerSubscription?: Subscription;

  @HostListener('window:resize')
  onResize() {
    this.checkScreenSize();
  }

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit() {
    this.checkScreenSize();
    this.updateAuthStatus();

    this.routerSubscription = this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        this.updateAuthStatus();
      });
  }

  ngOnDestroy() {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }

  private updateAuthStatus(): void {
    const token = this.authService.getToken();
    this.isLoggedIn = !!token;

    if (this.isLoggedIn) {
      this.checkAdminStatus();
      this.loadCurrentUserEmail();
    } else {
      this.isAdmin = false;
      this.currentUserEmail = undefined;
    }
  }

  private checkAdminStatus(): void {
    const currentUser = this.authService.getCurrentUser();
    this.isAdmin = currentUser?.role === 'admin';
  }

  private loadCurrentUserEmail(): void {
    const currentUser = this.authService.getCurrentUser();
    this.currentUserEmail = currentUser?.email;
  }

  navigateToLogin(): void {
    this.router.navigate(['/login']);
  }

  private checkScreenSize() {
    this.isMobile = window.innerWidth < 800;
    if (!this.isMobile) {
      this.sideNavOpen = false;
    }
  }

  toggleSideNav() {
    this.sideNavOpen = !this.sideNavOpen;
  }

  closeSideNav() {
    this.sideNavOpen = false;
  }

  logout(): void {
    this.authService.logout();
    this.updateAuthStatus();
  }

  navigateToUserDetails(): void {
    this.router.navigate(['/users', this.authService.getCurrentUser()?.id]);
  }
}
