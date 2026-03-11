import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CodeBlockComponent } from '../../shared/code-block/code-block.component';
import { CounterService } from './counter.service';

/** Mini counter widget — shares CounterService with its sibling */
@Component({
  selector: 'app-counter-widget',
  standalone: true,
  imports: [],
  template: `
    <div class="widget">
      <div class="widget-header">{{ title }}</div>
      <div class="widget-count" [class.positive]="svc.isPositive()">
        {{ svc.count() }}
      </div>
      <div class="widget-actions">
        <button class="btn btn-danger  btn-sm" (click)="svc.decrement()">−</button>
        <button class="btn btn-outline btn-sm" (click)="svc.reset()">Reset</button>
        <button class="btn btn-success btn-sm" (click)="svc.increment()">+</button>
      </div>
      <div class="widget-doubled">Doubled: {{ svc.doubled() }}</div>
    </div>
  `,
  styles: [`
    .widget {
      background: white;
      border-radius: 10px;
      padding: 20px;
      text-align: center;
      box-shadow: var(--shadow);
    }
    .widget-header { font-size: 13px; font-weight: 600; color: var(--text-secondary); margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.5px; }
    .widget-count { font-size: 52px; font-weight: 800; color: var(--text-primary); line-height: 1; margin-bottom: 14px; transition: color 0.2s; }
    .widget-count.positive { color: var(--success); }
    .widget-actions { display: flex; justify-content: center; gap: 8px; margin-bottom: 10px; }
    .widget-doubled { font-size: 13px; color: var(--text-secondary); }
  `],
})
export class CounterWidgetComponent {
  svc   = inject(CounterService);
  title = 'Counter Widget';
}

@Component({
  selector: 'app-services-lesson',
  standalone: true,
  imports: [RouterLink, CodeBlockComponent, CounterWidgetComponent],
  template: `
    <div class="lesson-container">
      <div class="lesson-header">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
          <span style="font-size:36px">⚙️</span>
          <div>
            <div class="lesson-header-meta">Lesson 4 of 8</div>
            <h1>Services &amp; Dependency Injection</h1>
          </div>
        </div>
        <p class="subtitle">
          Services are TypeScript classes that encapsulate shared logic and state.
          Angular's dependency injection (DI) system instantiates and delivers them
          to the components that need them.
        </p>
      </div>

      <!-- What is a service? -->
      <section class="lesson-section">
        <h2>What is a Service?</h2>
        <p>
          A service is any class decorated with <code>&#64;Injectable()</code>. It typically
          handles things like HTTP requests, state management, or business logic — anything
          that doesn't belong to a single component.
        </p>
        <app-code-block [code]="serviceCode" lang="typescript" label="todo.service.ts" />
      </section>

      <!-- providedIn root -->
      <section class="lesson-section">
        <h2>Providing a Service</h2>
        <p>
          <code>providedIn: 'root'</code> registers the service with the root injector,
          making a single shared instance available to the entire application. This is the
          recommended default.
        </p>
        <app-code-block [code]="providersCode" lang="typescript" label="Providing strategies" />
      </section>

      <!-- inject() -->
      <section class="lesson-section">
        <h2>Injecting with <code>inject()</code></h2>
        <p>
          Angular 14+ introduced the <code>inject()</code> function as a modern,
          ergonomic alternative to constructor injection. It can also be used in
          standalone functions, guards, and interceptors.
        </p>
        <app-code-block [code]="injectCode" lang="typescript" label="Consuming a service" />
      </section>

      <!-- Interactive Demo -->
      <section class="lesson-section demo-section">
        <h2>🔬 Interactive Demo — Shared Service State</h2>
        <p>
          Both widgets below inject the <em>same</em> <code>CounterService</code> instance.
          Clicking +/− in either widget updates <strong>both</strong> — demonstrating
          that a root-provided service is a singleton.
        </p>

        <div class="grid-2" style="margin-top:16px">
          <app-counter-widget />
          <app-counter-widget />
        </div>

        <div class="alert alert-info" style="margin-top:16px">
          💡 Both widgets share one <code>CounterService</code> instance injected via
          <code>inject(CounterService)</code> inside the widget class.
        </div>
      </section>

      <!-- Key takeaways -->
      <section class="lesson-section">
        <h2>Key Takeaways</h2>
        <ul>
          <li><code>&#64;Injectable()</code> marks a class as injectable</li>
          <li><code>providedIn: 'root'</code> creates a singleton for the whole app</li>
          <li>Use <code>inject(MyService)</code> in the class field or constructor</li>
          <li>Services promote <strong>separation of concerns</strong> and reuse</li>
          <li>DI makes services easy to mock in tests</li>
        </ul>
      </section>

      <div class="lesson-nav">
        <a routerLink="/directives">← Directives</a>
        <a routerLink="/forms" class="next">Forms →</a>
      </div>
    </div>
  `,
  styles: [`
    .lesson-header-meta { font-size:12px;font-weight:600;color:var(--primary);text-transform:uppercase;letter-spacing:1px; }
    code { background:#f1f5f9;padding:1px 5px;border-radius:3px;font-family:'JetBrains Mono',monospace;font-size:13px; }
  `],
})
export class ServicesLessonComponent {
  serviceCode = `import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TodoService {
  private items = signal<string[]>([]);
  todos = this.items.asReadonly();

  add(text: string) {
    this.items.update(list => [...list, text]);
  }
  remove(index: number) {
    this.items.update(list => list.filter((_, i) => i !== index));
  }
}`;

  providersCode = `// ① Root singleton (most common) — one instance for the whole app
@Injectable({ providedIn: 'root' })
export class AppWideService {}

// ② Component-level — new instance per component tree
@Component({
  providers: [LocalScopedService],
  ...
})

// ③ Route-level — scoped to a lazy-loaded route
export const routes: Routes = [{
  path: 'dashboard',
  providers: [DashboardService],
  ...
}];`;

  injectCode = `import { Component, inject } from '@angular/core';
import { TodoService } from './todo.service';

@Component({ standalone: true, ... })
export class TodoListComponent {
  // Modern: inject() in field initialiser
  private todoSvc = inject(TodoService);

  todos  = this.todoSvc.todos;   // signal reference
  addTodo(text: string) { this.todoSvc.add(text); }
}`;
}
