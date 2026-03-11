import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CodeBlockComponent } from '../../shared/code-block/code-block.component';

@Component({
  selector: 'app-templates-lesson',
  standalone: true,
  imports: [RouterLink, FormsModule, CodeBlockComponent],
  template: `
    <div class="lesson-container">
      <div class="lesson-header">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
          <span style="font-size:36px">📝</span>
          <div>
            <div class="lesson-header-meta">Lesson 2 of 8</div>
            <h1>Templates &amp; Data Binding</h1>
          </div>
        </div>
        <p class="subtitle">
          Angular templates are HTML supercharged with special syntax. The four types
          of data binding are the glue between your component class and the view.
        </p>
      </div>

      <!-- 1. Interpolation -->
      <section class="lesson-section">
        <h2>1. Interpolation  <code>{{ '{{ value }}' }}</code></h2>
        <p>
          The double-curly-brace syntax evaluates a TypeScript expression and inserts
          the result as text into the DOM. It's read-only — it renders data but cannot
          update the class.
        </p>
        <app-code-block [code]="interpolationCode" lang="html" label="template" />
      </section>

      <!-- 2. Property binding -->
      <section class="lesson-section">
        <h2>2. Property Binding  <code>[property]="expression"</code></h2>
        <p>
          Square brackets bind a DOM property (not an attribute) to a class expression.
          Use it to set <code>src</code>, <code>disabled</code>, <code>class</code>, etc.
        </p>
        <app-code-block [code]="propertyBindingCode" lang="html" label="template" />
      </section>

      <!-- 3. Event binding -->
      <section class="lesson-section">
        <h2>3. Event Binding  <code>(event)="handler()"</code></h2>
        <p>
          Parentheses listen for a DOM event and call a class method when it fires.
          The <code>$event</code> variable exposes the native event object.
        </p>
        <app-code-block [code]="eventBindingCode" lang="html" label="template" />
      </section>

      <!-- 4. Two-way binding -->
      <section class="lesson-section">
        <h2>4. Two-Way Binding  <code>[(ngModel)]="property"</code></h2>
        <p>
          The "banana-in-a-box" syntax combines property binding and event binding.
          It keeps the view and the class in sync. Requires <code>FormsModule</code>.
        </p>
        <app-code-block [code]="twoWayCode" lang="html" label="template + component" />
      </section>

      <!-- 5. Control flow -->
      <section class="lesson-section">
        <h2>5. Modern Control Flow  <code>&#64;if</code> · <code>&#64;for</code> · <code>&#64;switch</code></h2>
        <p>
          Angular 17 introduced built-in control-flow blocks that replace the old
          <code>*ngIf</code> and <code>*ngFor</code> structural directives.
        </p>
        <app-code-block [code]="controlFlowCode" lang="html" label="template" />
      </section>

      <!-- Interactive Demo -->
      <section class="lesson-section demo-section">
        <h2>🔬 Interactive Demo — Binding Playground</h2>
        <p>Try all four binding types below and see them in action.</p>

        <div class="binding-grid">
          <!-- Interpolation -->
          <div class="binding-box">
            <h3>① Interpolation</h3>
            <div class="form-group">
              <label>greeting (class property)</label>
              <input class="form-control" [(ngModel)]="greeting" placeholder="Hello, World!" />
            </div>
            <div class="output-box">{{ '{{ greeting }}' }} → <strong>{{ greeting }}</strong></div>
          </div>

          <!-- Property binding -->
          <div class="binding-box">
            <h3>② Property Binding</h3>
            <div class="form-group">
              <label>Button disabled?</label>
              <label class="toggle">
                <input type="checkbox" [(ngModel)]="btnDisabled" />
                <span>isDisabled = {{ btnDisabled }}</span>
              </label>
            </div>
            <button class="btn btn-secondary btn-sm" [disabled]="btnDisabled">
              {{ btnDisabled ? '🔒 Disabled button' : '✅ Click me!' }}
            </button>
          </div>

          <!-- Event binding -->
          <div class="binding-box">
            <h3>③ Event Binding</h3>
            <button class="btn btn-primary btn-sm" (click)="incrementClickCount()">
              Click me!
            </button>
            <div class="output-box" style="margin-top:10px">
              Clicked <strong>{{ clickCount() }}</strong> times
            </div>
          </div>

          <!-- Two-way binding -->
          <div class="binding-box">
            <h3>④ Two-Way Binding</h3>
            <div class="form-group">
              <label>Type something:</label>
              <input class="form-control" [(ngModel)]="twoWayValue" placeholder="Hello…" />
            </div>
            <div class="output-box">Mirror: <strong>{{ twoWayValue }}</strong></div>
          </div>
        </div>

        <!-- Control flow demo -->
        <div style="margin-top:20px">
          <h3>&#64;if · &#64;for · &#64;switch</h3>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin:10px 0">
            <button class="btn btn-outline btn-sm" (click)="togglePanel()">
              Toggle &#64;if panel
            </button>
            <button class="btn btn-outline btn-sm" (click)="addFruit()">Add fruit</button>
            <button class="btn btn-outline btn-sm" (click)="removeFruit()" [disabled]="fruits().length === 0">
              Remove last
            </button>
          </div>

          @if (showPanel()) {
            <div class="alert alert-success">✅ This block is rendered by <code>&#64;if</code>!</div>
          } @else {
            <div class="alert alert-warning">🚫 Panel hidden — &#64;else block showing</div>
          }

          <div class="fruit-list">
            @for (fruit of fruits(); track fruit) {
              <span class="fruit-chip">{{ fruit }}</span>
            } @empty {
              <span style="color:var(--text-secondary);font-size:13px">No fruits — &#64;empty block!</span>
            }
          </div>
        </div>
      </section>

      <!-- Key takeaways -->
      <section class="lesson-section">
        <h2>Key Takeaways</h2>
        <ul>
          <li><code>{{ '{{ expr }}' }}</code> — interpolation, read-only, renders text</li>
          <li><code>[prop]="expr"</code> — property binding, one-way class → DOM</li>
          <li><code>(event)="fn()"</code> — event binding, DOM → class</li>
          <li><code>[(ngModel)]="prop"</code> — two-way binding (needs <code>FormsModule</code>)</li>
          <li><code>&#64;if</code> / <code>&#64;for</code> / <code>&#64;switch</code> — modern control flow</li>
          <li><code>&#64;for</code> requires a <code>track</code> expression for efficient diffing</li>
        </ul>
      </section>

      <div class="lesson-nav">
        <a routerLink="/components">← Components</a>
        <a routerLink="/directives" class="next">Directives →</a>
      </div>
    </div>
  `,
  styles: [`
    .lesson-header-meta { font-size:12px;font-weight:600;color:var(--primary);text-transform:uppercase;letter-spacing:1px; }
    code { background:#f1f5f9;padding:1px 5px;border-radius:3px;font-family:'JetBrains Mono',monospace;font-size:13px; }

    .binding-grid { display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:12px; }
    .binding-box {
      background:white;border-radius:8px;padding:16px;
      border:1px solid var(--border);
    }
    .binding-box h3 { font-size:14px;font-weight:600;margin-bottom:10px;color:var(--primary); }

    .toggle { display:flex;align-items:center;gap:8px;cursor:pointer;font-size:14px; }
    .toggle input { width:16px;height:16px;cursor:pointer; }

    .fruit-list { display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;min-height:32px; }
    .fruit-chip {
      padding:4px 12px;background:#fde8e8;color:var(--primary);
      border-radius:16px;font-size:13px;font-weight:500;
    }
  `],
})
export class TemplatesLessonComponent {
  greeting    = 'Hello, Angular!';
  btnDisabled = false;
  clickCount  = signal(0);
  twoWayValue = '';
  showPanel   = signal(true);
  fruits      = signal(['🍎 Apple', '🍋 Lemon', '🍇 Grape']);

  private fruitPool = ['🍊 Orange', '🥝 Kiwi', '🍓 Strawberry', '🍑 Peach', '🍍 Pineapple'];
  private fruitIdx  = 0;

  incrementClickCount() { this.clickCount.set(this.clickCount() + 1); }
  togglePanel()         { this.showPanel.set(!this.showPanel()); }

  addFruit() {
    const next = this.fruitPool[this.fruitIdx % this.fruitPool.length];
    this.fruitIdx++;
    this.fruits.update(f => [...f, next]);
  }
  removeFruit() { this.fruits.update(f => f.slice(0, -1)); }

  interpolationCode = `<!-- Interpolation: class → template (read-only) -->
<h1>{{ title }}</h1>
<p>Today is {{ today | date }}</p>
<p>2 + 2 = {{ 2 + 2 }}</p>`;

  propertyBindingCode = `<!-- Property binding: class → DOM property -->
<img [src]="imageUrl" [alt]="imageAlt" />
<button [disabled]="isLoading">Save</button>
<div [class.active]="isSelected">Item</div>`;

  eventBindingCode = `<!-- Event binding: DOM event → class method -->
<button (click)="save()">Save</button>
<input (input)="onInput($event)" />
<form (submit)="onSubmit($event)">...</form>`;

  twoWayCode = `<!-- Two-way binding: synchronises class and DOM -->
<!-- Requires FormsModule in imports -->
<input [(ngModel)]="username" />
<p>Hello, {{ username }}!</p>`;

  controlFlowCode = `<!-- @if / @else -->
@if (isLoggedIn) {
  <p>Welcome back!</p>
} @else {
  <a routerLink="/login">Sign in</a>
}

<!-- @for with track -->
@for (item of items; track item.id) {
  <li>{{ item.name }}</li>
} @empty {
  <li>No items found.</li>
}

<!-- @switch -->
@switch (status) {
  @case ('active')  { <span class="green">Active</span>  }
  @case ('pending') { <span class="yellow">Pending</span> }
  @default          { <span class="grey">Unknown</span>  }
}`;
}
