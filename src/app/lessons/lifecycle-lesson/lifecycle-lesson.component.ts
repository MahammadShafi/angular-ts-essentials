import {
  Component, OnInit, OnChanges, OnDestroy, AfterViewInit,
  Input, SimpleChanges, signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CodeBlockComponent } from '../../shared/code-block/code-block.component';

interface LogEntry {
  hook: string;
  msg: string;
  color: string;
  ts: string;
}

/** Demo child component that logs every lifecycle hook */
@Component({
  selector: 'app-lifecycle-demo-child',
  standalone: true,
  imports: [],
  template: `
    <div class="child-box">
      <div class="child-header">🧸 Child Component</div>
      <p style="font-size:13px;color:var(--text-secondary);margin:8px 0">
        Message from parent: <strong>{{ message }}</strong>
      </p>
      <p style="font-size:13px;color:var(--text-secondary)">
        I am alive! My lifecycle events are being logged →
      </p>
    </div>
  `,
  styles: [`
    .child-box {
      background: #fffbf0;
      border: 2px dashed #f59e0b;
      border-radius: 8px;
      padding: 16px;
    }
    .child-header { font-weight: 700; font-size: 14px; color: #92400e; margin-bottom: 4px; }
  `],
})
export class LifecycleDemoChildComponent implements OnInit, OnChanges, AfterViewInit, OnDestroy {
  @Input() message = '';
  @Input() logger!: (entry: Omit<LogEntry, 'ts'>) => void;

  ngOnChanges(changes: SimpleChanges) {
    const keys = Object.keys(changes).join(', ');
    this.log({ hook: 'ngOnChanges', msg: `Changed: [${keys}]`, color: '#7c3aed' });
  }

  ngOnInit() {
    this.log({ hook: 'ngOnInit', msg: 'Component initialised, inputs ready', color: '#1565c0' });
  }

  ngAfterViewInit() {
    this.log({ hook: 'ngAfterViewInit', msg: 'View & child views fully initialised', color: '#16a34a' });
  }

  ngOnDestroy() {
    this.log({ hook: 'ngOnDestroy', msg: 'Cleanup! Unsubscribe & release resources', color: '#dc2626' });
  }

  private log(entry: Omit<LogEntry, 'ts'>) {
    if (this.logger) {
      this.logger(entry);
    }
  }
}

@Component({
  selector: 'app-lifecycle-lesson',
  standalone: true,
  imports: [RouterLink, FormsModule, CodeBlockComponent, LifecycleDemoChildComponent],
  template: `
    <div class="lesson-container">
      <div class="lesson-header">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
          <span style="font-size:36px">🔄</span>
          <div>
            <div class="lesson-header-meta">Lesson 7 of 8</div>
            <h1>Lifecycle Hooks</h1>
          </div>
        </div>
        <p class="subtitle">
          Angular calls specific methods on your component class at key moments in its
          existence — creation, input changes, view initialisation, and destruction.
          These are called <strong>lifecycle hooks</strong>.
        </p>
      </div>

      <!-- Lifecycle sequence -->
      <section class="lesson-section">
        <h2>Lifecycle Sequence</h2>
        <div class="lifecycle-steps">
          @for (step of steps; track step.hook) {
            <div class="lc-step" [style.border-left-color]="step.color">
              <div class="lc-hook" [style.color]="step.color">{{ step.hook }}</div>
              <div class="lc-desc">{{ step.desc }}</div>
            </div>
          }
        </div>
      </section>

      <!-- Code examples -->
      <section class="lesson-section">
        <h2>Common Hooks in Code</h2>
        <app-code-block [code]="hooksCode" lang="typescript" label="my.component.ts" />
      </section>

      <!-- OnDestroy / cleanup -->
      <section class="lesson-section">
        <h2>Cleanup with <code>ngOnDestroy</code></h2>
        <p>
          Always clean up subscriptions, timers, and event listeners in
          <code>ngOnDestroy</code> to prevent memory leaks.
        </p>
        <app-code-block [code]="destroyCode" lang="typescript" label="ngOnDestroy cleanup" />
      </section>

      <!-- Interactive Demo -->
      <section class="lesson-section demo-section">
        <h2>🔬 Interactive Demo — Live Hook Logger</h2>
        <p>
          Use the controls below to create/destroy the child component and change its
          <code>message</code> input. Every lifecycle event is logged in real time.
        </p>

        <div style="display:flex;gap:10px;flex-wrap:wrap;margin:14px 0">
          <button class="btn btn-success btn-sm" (click)="showChild.set(true)"  [disabled]="showChild()">
            🟢 Create child
          </button>
          <button class="btn btn-danger btn-sm" (click)="showChild.set(false)" [disabled]="!showChild()">
            🔴 Destroy child
          </button>
          <div style="display:flex;align-items:center;gap:8px">
            <label style="font-size:13px">message =</label>
            <input
              class="form-control"
              [(ngModel)]="parentMessage"
              style="width:200px"
              placeholder="Type to trigger ngOnChanges"
            />
          </div>
        </div>

        <div class="demo-grid">
          <!-- Child component or placeholder -->
          <div>
            @if (showChild()) {
              <app-lifecycle-demo-child
                [message]="parentMessage"
                [logger]="addLog"
              />
            } @else {
              <div class="child-placeholder">Component not mounted</div>
            }
          </div>

          <!-- Log output -->
          <div class="log-panel">
            <div class="log-header">
              Hook Event Log
              <button class="btn btn-outline btn-sm" (click)="logs.set([])">Clear</button>
            </div>
            <div class="log-body">
              @if (logs().length === 0) {
                <div class="log-empty">Create the child to see lifecycle events…</div>
              }
              @for (entry of logs(); track $index) {
                <div class="log-entry">
                  <span class="log-ts">{{ entry.ts }}</span>
                  <span class="log-hook" [style.color]="entry.color">{{ entry.hook }}</span>
                  <span class="log-msg">{{ entry.msg }}</span>
                </div>
              }
            </div>
          </div>
        </div>
      </section>

      <!-- Key takeaways -->
      <section class="lesson-section">
        <h2>Key Takeaways</h2>
        <ul>
          <li><code>ngOnChanges</code> — fires first, every time an &#64;Input changes</li>
          <li><code>ngOnInit</code> — fires once after all inputs are set; ideal for init logic</li>
          <li><code>ngAfterViewInit</code> — safe to access <code>&#64;ViewChild</code> references here</li>
          <li><code>ngOnDestroy</code> — always clean up subscriptions and timers here</li>
          <li>Implement the matching interface (<code>OnInit</code>, <code>OnDestroy</code>, etc.) for type safety</li>
          <li>Angular 16+ also has <code>afterRender()</code> and <code>afterNextRender()</code> for SSR-safe DOM access</li>
        </ul>
      </section>

      <div class="lesson-nav">
        <a routerLink="/pipes">← Pipes</a>
        <a routerLink="/signals" class="next">Signals →</a>
      </div>
    </div>
  `,
  styles: [`
    .lesson-header-meta { font-size:12px;font-weight:600;color:var(--primary);text-transform:uppercase;letter-spacing:1px; }
    code { background:#f1f5f9;padding:1px 5px;border-radius:3px;font-family:'JetBrains Mono',monospace;font-size:13px; }

    /* Lifecycle steps */
    .lifecycle-steps { display:flex;flex-direction:column;gap:8px; }
    .lc-step {
      padding: 10px 14px;
      border-left: 4px solid #ccc;
      background: #fafafa;
      border-radius: 0 6px 6px 0;
    }
    .lc-hook { font-size: 14px; font-weight: 700; font-family: 'JetBrains Mono', monospace; }
    .lc-desc { font-size: 13px; color: var(--text-secondary); margin-top: 2px; }

    /* Demo grid */
    .demo-grid { display:grid;grid-template-columns:1fr 1fr;gap:16px; }
    .child-placeholder {
      background: #f8f9fa;
      border: 2px dashed #d1d5db;
      border-radius: 8px;
      padding: 32px;
      text-align: center;
      color: var(--text-secondary);
      font-size: 14px;
    }

    /* Log panel */
    .log-panel { background: #0d1117; border-radius: 8px; overflow: hidden; }
    .log-header {
      display:flex; justify-content:space-between; align-items:center;
      padding: 8px 12px;
      background: #161b22;
      font-size: 13px;
      font-weight: 600;
      color: #8b949e;
    }
    .log-body { padding: 8px; max-height: 240px; overflow-y: auto; }
    .log-empty { padding: 20px; text-align:center; color:#8b949e; font-size:13px; }
    .log-entry {
      display: flex;
      gap: 8px;
      padding: 4px 6px;
      font-size: 12px;
      font-family: 'JetBrains Mono', monospace;
      border-radius: 4px;
      margin-bottom: 2px;
    }
    .log-entry:hover { background: #161b22; }
    .log-ts   { color: #8b949e; flex-shrink: 0; }
    .log-hook { font-weight: 700; flex-shrink: 0; min-width: 120px; }
    .log-msg  { color: #e6edf3; }
  `],
})
export class LifecycleLessonComponent {
  showChild     = signal(false);
  parentMessage = 'Hello from parent!';
  logs          = signal<LogEntry[]>([]);

  addLog = (entry: Omit<LogEntry, 'ts'>) => {
    const ts = new Date().toLocaleTimeString('en', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    this.logs.update(l => [{ ...entry, ts }, ...l].slice(0, 50));
  };

  steps = [
    { hook: 'constructor()',    color: '#9ca3af', desc: 'Class instantiated. DI happens here. Avoid heavy logic.' },
    { hook: 'ngOnChanges()',   color: '#7c3aed', desc: 'Called before ngOnInit and whenever @Input properties change.' },
    { hook: 'ngOnInit()',      color: '#1565c0', desc: 'Called once after the first ngOnChanges. Initialise component logic here.' },
    { hook: 'ngDoCheck()',     color: '#d97706', desc: 'Called on every change detection run. Use carefully — expensive.' },
    { hook: 'ngAfterContentInit()', color: '#0891b2', desc: 'After projected content (ng-content) initialises.' },
    { hook: 'ngAfterViewInit()',    color: '#16a34a', desc: 'After component & child views initialise. @ViewChild is accessible.' },
    { hook: 'ngOnDestroy()',   color: '#dc2626', desc: 'Just before Angular destroys the component. Clean up here.' },
  ];

  hooksCode = `import { Component, OnInit, OnChanges, OnDestroy, Input, SimpleChanges } from '@angular/core';

@Component({ standalone: true, ... })
export class MyComponent implements OnInit, OnChanges, OnDestroy {
  @Input() userId = '';

  ngOnChanges(changes: SimpleChanges) {
    // fires before ngOnInit AND whenever @Input changes
    if (changes['userId']) {
      console.log('userId changed to', this.userId);
    }
  }

  ngOnInit() {
    // best place for initial data fetching or setup
    this.loadUser(this.userId);
  }

  ngOnDestroy() {
    // ALWAYS clean up here
    this.subscription.unsubscribe();
    clearInterval(this.timer);
  }
}`;

  destroyCode = `import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { Subscription } from 'rxjs';
import { UserService } from './user.service';

@Component({ ... })
export class ProfileComponent implements OnInit, OnDestroy {
  private userSvc = inject(UserService);
  private sub!: Subscription;

  ngOnInit() {
    this.sub = this.userSvc.profile$.subscribe(profile => {
      // handle data
    });
  }

  ngOnDestroy() {
    this.sub.unsubscribe(); // 🔑 prevent memory leak
  }
}

// Modern alternative — use takeUntilDestroyed():
// import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
// this.userSvc.profile$.pipe(takeUntilDestroyed()).subscribe(...)`;
}
