import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgClass, NgStyle } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CodeBlockComponent } from '../../shared/code-block/code-block.component';

interface Task {
  id: number;
  text: string;
  done: boolean;
}

@Component({
  selector: 'app-directives-lesson',
  standalone: true,
  imports: [RouterLink, NgClass, NgStyle, FormsModule, CodeBlockComponent],
  template: `
    <div class="lesson-container">
      <div class="lesson-header">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
          <span style="font-size:36px">🎛️</span>
          <div>
            <div class="lesson-header-meta">Lesson 3 of 8</div>
            <h1>Directives</h1>
          </div>
        </div>
        <p class="subtitle">
          Directives extend HTML with new behaviour. Angular has two main categories:
          <strong>attribute directives</strong> that change the appearance or behaviour of an
          existing element, and <strong>structural directives</strong> (replaced by the new
          built-in control flow in Angular 17+).
        </p>
      </div>

      <!-- Attribute directives -->
      <section class="lesson-section">
        <h2>Attribute Directives</h2>
        <p>
          Attribute directives modify the <em>appearance</em> or <em>behaviour</em> of an
          element without changing the DOM structure. The two most common built-ins are
          <code>NgClass</code> and <code>NgStyle</code>.
        </p>
        <app-code-block [code]="ngClassCode" lang="html" label="NgClass examples" />
        <app-code-block [code]="ngStyleCode" lang="html" label="NgStyle example" />
      </section>

      <!-- Custom directive -->
      <section class="lesson-section">
        <h2>Custom Attribute Directive</h2>
        <p>
          Create your own directives by decorating a class with <code>&#64;Directive()</code>.
          Use <code>HostListener</code> to react to DOM events and <code>HostBinding</code>
          to bind to host element properties.
        </p>
        <app-code-block [code]="customDirectiveCode" lang="typescript" label="highlight.directive.ts" />
      </section>

      <!-- Interactive Demo -->
      <section class="lesson-section demo-section">
        <h2>🔬 Interactive Demo</h2>

        <!-- NgClass demo -->
        <div class="demo-sub">
          <h3>NgClass — Apply classes conditionally</h3>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">
            <button class="btn btn-outline btn-sm" (click)="isActive = !isActive">
              isActive = {{ isActive }}
            </button>
            <button class="btn btn-outline btn-sm" (click)="isLarge = !isLarge">
              isLarge = {{ isLarge }}
            </button>
            <button class="btn btn-outline btn-sm" (click)="isWarning = !isWarning">
              isWarning = {{ isWarning }}
            </button>
          </div>
          <div
            class="demo-box"
            [ngClass]="{
              'box-active':  isActive,
              'box-large':   isLarge,
              'box-warning': isWarning
            }"
          >
            NgClass target element
          </div>
          <p class="hint">Applied classes: <code>{{ activeClasses }}</code></p>
        </div>

        <hr class="divider" />

        <!-- NgStyle demo -->
        <div class="demo-sub">
          <h3>NgStyle — Apply inline styles dynamically</h3>
          <div class="style-controls">
            <div class="form-group">
              <label>Background color</label>
              <input class="form-control" type="color" [(ngModel)]="boxBg" style="height:38px" />
            </div>
            <div class="form-group">
              <label>Font size: {{ fontSize }}px</label>
              <input type="range" min="12" max="32" [(ngModel)]="fontSize" class="form-control" />
            </div>
            <div class="form-group">
              <label>Border radius: {{ borderRadius }}px</label>
              <input type="range" min="0" max="40" [(ngModel)]="borderRadius" class="form-control" />
            </div>
          </div>
          <div
            class="style-box"
            [ngStyle]="{
              'background-color': boxBg,
              'font-size.px':     fontSize,
              'border-radius.px': borderRadius
            }"
          >
            NgStyle target element
          </div>
        </div>

        <hr class="divider" />

        <!-- @for task list demo -->
        <div class="demo-sub">
          <h3>&#64;if + &#64;for — Interactive Task List</h3>
          <div style="display:flex;gap:8px;margin-bottom:12px">
            <input
              class="form-control"
              [(ngModel)]="newTask"
              placeholder="New task…"
              style="max-width:260px"
              (keyup.enter)="addTask()"
            />
            <button class="btn btn-primary btn-sm" (click)="addTask()" [disabled]="!newTask.trim()">
              Add
            </button>
          </div>

          @if (tasks().length === 0) {
            <div class="alert alert-info">No tasks yet! Add one above.</div>
          }

          <div class="task-list">
            @for (task of tasks(); track task.id) {
              <div class="task-item" [class.done]="task.done">
                <input type="checkbox" [(ngModel)]="task.done" />
                <span class="task-text">{{ task.text }}</span>
                <button class="btn btn-danger btn-sm" (click)="removeTask(task.id)">✕</button>
              </div>
            }
          </div>

          @if (doneCount > 0) {
            <p class="task-stats">
              ✅ {{ doneCount }} / {{ tasks().length }} completed
            </p>
          }
        </div>
      </section>

      <!-- Key takeaways -->
      <section class="lesson-section">
        <h2>Key Takeaways</h2>
        <ul>
          <li><code>NgClass</code> — bind CSS classes conditionally via an object map</li>
          <li><code>NgStyle</code> — bind inline styles with <code>[ngStyle]</code></li>
          <li>Angular 17+ control flow (<code>&#64;if</code>, <code>&#64;for</code>) replaces <code>*ngIf</code> / <code>*ngFor</code></li>
          <li>Custom directives use <code>&#64;Directive()</code> + <code>HostListener</code> / <code>HostBinding</code></li>
          <li>Import only what you need — <code>NgClass</code> and <code>NgStyle</code> are tree-shakeable</li>
        </ul>
      </section>

      <div class="lesson-nav">
        <a routerLink="/templates">← Templates</a>
        <a routerLink="/services" class="next">Services & DI →</a>
      </div>
    </div>
  `,
  styles: [`
    .lesson-header-meta { font-size:12px;font-weight:600;color:var(--primary);text-transform:uppercase;letter-spacing:1px; }
    code { background:#f1f5f9;padding:1px 5px;border-radius:3px;font-family:'JetBrains Mono',monospace;font-size:13px; }
    .divider { border:none;border-top:1px solid var(--border);margin:20px 0; }

    .demo-sub { margin-bottom:4px; }
    .demo-sub h3 { font-size:15px;font-weight:600;margin-bottom:12px; }
    .hint { font-size:13px;color:var(--text-secondary);margin-top:8px; }

    /* NgClass demo box */
    .demo-box {
      padding: 16px 20px;
      background: #f1f5f9;
      border: 2px solid var(--border);
      border-radius: 6px;
      font-weight: 500;
      transition: all 0.3s;
    }
    .demo-box.box-active { background: #dcfce7; border-color: var(--success); color: var(--success); }
    .demo-box.box-large  { font-size: 20px; padding: 24px; }
    .demo-box.box-warning { background: #fef9c3; border-color: var(--warning); color: var(--warning); }

    /* NgStyle demo */
    .style-controls { display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:12px; }
    .style-box {
      padding: 20px;
      font-weight: 600;
      text-align: center;
      transition: all 0.2s;
      border: 2px solid rgba(0,0,0,0.1);
    }

    /* Task list */
    .task-list { display:flex;flex-direction:column;gap:6px; }
    .task-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 12px;
      background: white;
      border: 1px solid var(--border);
      border-radius: 6px;
    }
    .task-item.done .task-text { text-decoration: line-through; color: var(--text-secondary); }
    .task-text { flex: 1; font-size: 14px; }
    .task-stats { margin-top:10px;font-size:13px;color:var(--success);font-weight:500; }
  `],
})
export class DirectivesLessonComponent {
  // NgClass demo
  isActive  = false;
  isLarge   = false;
  isWarning = false;

  get activeClasses(): string {
    const cls: string[] = [];
    if (this.isActive)  cls.push('box-active');
    if (this.isLarge)   cls.push('box-large');
    if (this.isWarning) cls.push('box-warning');
    return cls.length ? cls.join(', ') : '(none)';
  }

  // NgStyle demo
  boxBg        = '#e0f2fe';
  fontSize     = 16;
  borderRadius = 8;

  // Task list demo
  newTask  = '';
  tasks    = signal<Task[]>([
    { id: 1, text: 'Learn Angular components', done: true },
    { id: 2, text: 'Master data binding',      done: false },
    { id: 3, text: 'Understand directives',    done: false },
  ]);
  private nextId = 4;

  get doneCount() { return this.tasks().filter(t => t.done).length; }

  addTask() {
    const text = this.newTask.trim();
    if (!text) return;
    this.tasks.update(ts => [...ts, { id: this.nextId++, text, done: false }]);
    this.newTask = '';
  }

  removeTask(id: number) {
    this.tasks.update(ts => ts.filter(t => t.id !== id));
  }

  ngClassCode = `<!-- Object syntax -->
<div [ngClass]="{ 'active': isActive, 'disabled': !canEdit }">...</div>

<!-- Array syntax -->
<div [ngClass]="[isActive ? 'active' : '', 'base-class']">...</div>

<!-- String syntax -->
<div [ngClass]="dynamicClass">...</div>`;

  ngStyleCode = `<!-- Object with CSS property names -->
<div [ngStyle]="{ 'color': textColor, 'font-size.px': fontSize }">...</div>

<!-- Using a style method -->
<div [ngStyle]="getStyles()">...</div>`;

  customDirectiveCode = `import { Directive, HostListener, HostBinding, input } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true,
})
export class HighlightDirective {
  color = input('yellow');          // configurable colour

  @HostBinding('style.backgroundColor')
  bg = '';

  @HostListener('mouseenter') onEnter() { this.bg = this.color(); }
  @HostListener('mouseleave') onLeave() { this.bg = ''; }
}

// Usage in template:
// <p appHighlight color="lightblue">Hover over me!</p>`;
}
