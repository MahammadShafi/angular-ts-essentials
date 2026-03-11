import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface LessonCard {
  path: string;
  icon: string;
  title: string;
  description: string;
  topics: string[];
  color: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="home">
      <!-- Hero -->
      <header class="hero">
        <div class="hero-inner">
          <div class="hero-badge">Angular 19 · TypeScript 5 · Interactive</div>
          <h1 class="hero-title">
            Learn <span class="angular-red">Angular</span> Essentials
          </h1>
          <p class="hero-sub">
            Hands-on, interactive lessons covering the core concepts of modern Angular
            development — from components to signals.
          </p>
          <div class="hero-cta">
            <a routerLink="/components" class="btn-hero-primary">Start Learning →</a>
            <span class="hero-count">9 lessons · 40+ interactive demos</span>
          </div>
        </div>
      </header>

      <!-- Lessons grid -->
      <section class="lessons-section">
        <div class="lessons-grid">
          @for (lesson of lessons; track lesson.path; let i = $index) {
            <a [routerLink]="'/' + lesson.path" class="lesson-card">
              <div class="card-top" [style.background]="lesson.color">
                <span class="card-icon">{{ lesson.icon }}</span>
                <span class="card-num">{{ i + 1 }}</span>
              </div>
              <div class="card-body">
                <h3 class="card-title">{{ lesson.title }}</h3>
                <p class="card-desc">{{ lesson.description }}</p>
                <div class="card-topics">
                  @for (topic of lesson.topics; track topic) {
                    <span class="topic-chip">{{ topic }}</span>
                  }
                </div>
              </div>
            </a>
          }
        </div>
      </section>

      <!-- Feature highlights -->
      <section class="features-section">
        <h2 class="features-title">Why interactive learning?</h2>
        <div class="features-grid">
          @for (f of features; track f.icon) {
            <div class="feature-item">
              <span class="feature-icon">{{ f.icon }}</span>
              <h4>{{ f.title }}</h4>
              <p>{{ f.desc }}</p>
            </div>
          }
        </div>
      </section>
    </div>
  `,
  styles: [`
    .home { max-width: 1100px; margin: 0 auto; padding: 0 24px 60px; }

    /* Hero */
    .hero {
      padding: 60px 0 48px;
      text-align: center;
    }
    .hero-inner { max-width: 680px; margin: 0 auto; }
    .hero-badge {
      display: inline-block;
      padding: 4px 14px;
      background: #fde8e8;
      color: var(--primary);
      border-radius: 20px;
      font-size: 13px;
      font-weight: 600;
      margin-bottom: 20px;
    }
    .hero-title {
      font-size: 48px;
      font-weight: 800;
      line-height: 1.1;
      margin-bottom: 16px;
      color: var(--text-primary);
    }
    .angular-red { color: var(--primary); }
    .hero-sub {
      font-size: 17px;
      color: var(--text-secondary);
      line-height: 1.7;
      margin-bottom: 28px;
    }
    .hero-cta { display: flex; align-items: center; justify-content: center; gap: 20px; }
    .btn-hero-primary {
      padding: 12px 28px;
      background: var(--primary);
      color: white;
      text-decoration: none;
      border-radius: 8px;
      font-weight: 600;
      font-size: 15px;
      transition: background 0.2s, transform 0.2s;
    }
    .btn-hero-primary:hover { background: var(--primary-dark); transform: translateY(-2px); }
    .hero-count { font-size: 13px; color: var(--text-secondary); }

    /* Lessons grid */
    .lessons-section { margin-bottom: 56px; }
    .lessons-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 20px;
    }
    .lesson-card {
      background: white;
      border-radius: 12px;
      overflow: hidden;
      text-decoration: none;
      color: inherit;
      box-shadow: var(--shadow);
      transition: transform 0.2s, box-shadow 0.2s;
      display: flex;
      flex-direction: column;
    }
    .lesson-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); }

    .card-top {
      padding: 24px 20px;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
    }
    .card-icon { font-size: 36px; }
    .card-num {
      font-size: 13px;
      font-weight: 700;
      color: rgba(255,255,255,0.7);
      background: rgba(0,0,0,0.15);
      padding: 2px 8px;
      border-radius: 12px;
    }
    .card-body { padding: 16px 20px 20px; flex: 1; }
    .card-title { font-size: 16px; font-weight: 700; margin-bottom: 6px; color: var(--text-primary); }
    .card-desc { font-size: 13px; color: var(--text-secondary); line-height: 1.6; margin-bottom: 12px; }
    .card-topics { display: flex; flex-wrap: wrap; gap: 4px; }
    .topic-chip {
      padding: 2px 8px;
      background: var(--bg-main);
      border-radius: 10px;
      font-size: 11px;
      color: var(--text-secondary);
      font-weight: 500;
    }

    /* Features */
    .features-section { text-align: center; }
    .features-title { font-size: 22px; font-weight: 700; margin-bottom: 28px; }
    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
    }
    .feature-item {
      background: white;
      border-radius: 10px;
      padding: 24px 20px;
      box-shadow: var(--shadow);
    }
    .feature-icon { font-size: 28px; display: block; margin-bottom: 10px; }
    .feature-item h4 { font-size: 15px; font-weight: 600; margin-bottom: 6px; }
    .feature-item p { font-size: 13px; color: var(--text-secondary); line-height: 1.6; }
  `],
})
export class HomeComponent {
  lessons: LessonCard[] = [
    {
      path: 'components',
      icon: '🧩',
      title: 'Components',
      description: 'The fundamental building blocks of Angular apps — decorators, inputs, outputs, and more.',
      topics: ['@Component', '@Input', '@Output', 'Standalone'],
      color: 'linear-gradient(135deg, #e53e3e, #c53030)',
    },
    {
      path: 'templates',
      icon: '📝',
      title: 'Templates & Data Binding',
      description: 'Connect your component class to the view with powerful template syntax.',
      topics: ['Interpolation', 'Property binding', 'Event binding', 'Two-way'],
      color: 'linear-gradient(135deg, #d69e2e, #b7791f)',
    },
    {
      path: 'directives',
      icon: '🎛️',
      title: 'Directives',
      description: 'Use built-in control flow and attribute directives to manipulate the DOM.',
      topics: ['@if', '@for', 'ngClass', 'ngStyle'],
      color: 'linear-gradient(135deg, #38a169, #276749)',
    },
    {
      path: 'services',
      icon: '⚙️',
      title: 'Services & DI',
      description: 'Share logic and state across components using Angular\'s dependency injection system.',
      topics: ['@Injectable', 'inject()', 'Shared state', 'Providers'],
      color: 'linear-gradient(135deg, #3182ce, #2b6cb0)',
    },
    {
      path: 'forms',
      icon: '📋',
      title: 'Forms',
      description: 'Capture and validate user input with template-driven and reactive forms.',
      topics: ['Template-driven', 'Reactive forms', 'Validators', 'FormControl'],
      color: 'linear-gradient(135deg, #805ad5, #6b46c1)',
    },
    {
      path: 'pipes',
      icon: '🔧',
      title: 'Pipes',
      description: 'Transform data in templates with built-in and custom pipes.',
      topics: ['DatePipe', 'CurrencyPipe', 'Custom pipe', 'Chaining'],
      color: 'linear-gradient(135deg, #dd6b20, #c05621)',
    },
    {
      path: 'lifecycle',
      icon: '🔄',
      title: 'Lifecycle Hooks',
      description: 'Tap into key moments of a component\'s life — creation, changes, and destruction.',
      topics: ['ngOnInit', 'ngOnChanges', 'ngOnDestroy', 'afterRender'],
      color: 'linear-gradient(135deg, #2c7a7b, #285e61)',
    },
    {
      path: 'signals',
      icon: '⚡',
      title: 'Signals',
      description: 'Angular\'s modern reactive primitives — fine-grained reactivity without RxJS.',
      topics: ['signal()', 'computed()', 'effect()', 'input()'],
      color: 'linear-gradient(135deg, #b7791f, #975a16)',
    },
  ];

  features = [
    {
      icon: '🔬',
      title: 'Live Demos',
      desc: 'Every concept comes with an interactive playground where you experiment in real time.',
    },
    {
      icon: '💡',
      title: 'Code Examples',
      desc: 'Copy-ready TypeScript and template snippets following Angular 19 best practices.',
    },
    {
      icon: '📖',
      title: 'Progressive',
      desc: 'Lessons are ordered to build on each other — start from basics, finish with Signals.',
    },
    {
      icon: '🚀',
      title: 'Modern Angular',
      desc: 'Written with standalone components, inject(), and the new control-flow syntax.',
    },
  ];
}
