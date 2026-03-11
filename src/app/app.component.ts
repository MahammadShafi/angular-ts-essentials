import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
  path: string;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="app-layout">
      <!-- ── Sidebar ── -->
      <aside class="sidebar" [class.collapsed]="collapsed()">
        <div class="sidebar-header">
          <div class="logo">
            <span class="logo-mark">▲</span>
            @if (!collapsed()) {
              <div class="logo-text">
                <span class="logo-title">Angular</span>
                <span class="logo-sub">Essentials</span>
              </div>
            }
          </div>
          <button class="collapse-btn" (click)="collapsed.set(!collapsed())"
            [title]="collapsed() ? 'Expand' : 'Collapse'">
            {{ collapsed() ? '›' : '‹' }}
          </button>
        </div>

        <nav class="nav-list">
          @for (item of navItems; track item.path) {
            <a
              [routerLink]="'/' + item.path"
              routerLinkActive="active"
              [routerLinkActiveOptions]="{ exact: item.path === '' }"
              class="nav-item"
              [title]="collapsed() ? item.label : ''"
            >
              <span class="nav-icon">{{ item.icon }}</span>
              @if (!collapsed()) {
                <span class="nav-label">{{ item.label }}</span>
              }
            </a>
          }
        </nav>

        @if (!collapsed()) {
          <div class="sidebar-footer">Angular 19 · TypeScript 5</div>
        }
      </aside>

      <!-- ── Main area ── -->
      <main class="main-content">
        <router-outlet />
      </main>
    </div>
  `,
  styles: [`
    .app-layout {
      display: flex;
      height: 100vh;
      overflow: hidden;
    }

    /* ── Sidebar ── */
    .sidebar {
      width: 230px;
      min-width: 230px;
      background: var(--bg-sidebar);
      color: #f1f5f9;
      display: flex;
      flex-direction: column;
      transition: width 0.25s ease, min-width 0.25s ease;
      overflow: hidden;
    }
    .sidebar.collapsed { width: 58px; min-width: 58px; }

    .sidebar-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px 12px;
      border-bottom: 1px solid rgba(255,255,255,0.08);
      min-height: 68px;
    }

    .logo { display: flex; align-items: center; gap: 10px; }
    .logo-mark { font-size: 22px; color: var(--primary); flex-shrink: 0; }
    .logo-text { display: flex; flex-direction: column; line-height: 1.2; }
    .logo-title { font-size: 15px; font-weight: 700; color: var(--primary); }
    .logo-sub { font-size: 10px; color: rgba(255,255,255,0.4); text-transform: uppercase; letter-spacing: 1px; }

    .collapse-btn {
      background: rgba(255,255,255,0.08);
      border: none;
      color: rgba(255,255,255,0.6);
      cursor: pointer;
      width: 26px;
      height: 26px;
      border-radius: 4px;
      font-size: 18px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      transition: background 0.2s;
    }
    .collapse-btn:hover { background: rgba(255,255,255,0.15); color: white; }

    .nav-list { flex: 1; padding: 8px; overflow-y: auto; }

    .nav-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 9px 10px;
      border-radius: 6px;
      text-decoration: none;
      color: rgba(255,255,255,0.6);
      transition: all 0.18s;
      margin-bottom: 2px;
      white-space: nowrap;
      font-size: 14px;
      font-weight: 500;
    }
    .nav-item:hover { background: rgba(255,255,255,0.08); color: white; }
    .nav-item.active { background: var(--primary); color: white; }

    .nav-icon { font-size: 16px; flex-shrink: 0; width: 18px; text-align: center; }

    .sidebar-footer {
      padding: 12px 16px;
      font-size: 11px;
      color: rgba(255,255,255,0.25);
      border-top: 1px solid rgba(255,255,255,0.08);
    }

    /* ── Main ── */
    .main-content { flex: 1; overflow-y: auto; background: var(--bg-main); }
  `],
})
export class AppComponent {
  collapsed = signal(false);

  navItems: NavItem[] = [
    { path: '',          label: 'Home',            icon: '🏠' },
    { path: 'components', label: 'Components',     icon: '🧩' },
    { path: 'templates',  label: 'Templates',      icon: '📝' },
    { path: 'directives', label: 'Directives',     icon: '🎛️' },
    { path: 'services',   label: 'Services & DI',  icon: '⚙️' },
    { path: 'forms',      label: 'Forms',          icon: '📋' },
    { path: 'pipes',      label: 'Pipes',          icon: '🔧' },
    { path: 'lifecycle',  label: 'Lifecycle Hooks',icon: '🔄' },
    { path: 'signals',    label: 'Signals',        icon: '⚡' },
  ];
}
