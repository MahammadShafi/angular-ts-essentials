import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CodeBlockComponent } from '../../shared/code-block/code-block.component';

@Component({
  selector: 'app-components-lesson',
  standalone: true,
  imports: [RouterLink, FormsModule, CodeBlockComponent],
  template: `
    <div class="lesson-container">
      <!-- Header -->
      <div class="lesson-header">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
          <span style="font-size:36px">🧩</span>
          <div>
            <div class="lesson-header-meta">Lesson 1 of 8</div>
            <h1>Components</h1>
          </div>
        </div>
        <p class="subtitle">
          Components are the fundamental building blocks of every Angular application.
          Each component controls a portion of the UI and consists of a TypeScript class,
          an HTML template, and optional styles.
        </p>
      </div>

      <!-- 1. What is a component? -->
      <section class="lesson-section">
        <h2>What is a Component?</h2>
        <p>
          A component is a <strong>TypeScript class</strong> decorated with
          <code>&#64;Component()</code>. The decorator tells Angular how to create and
          display this component by providing metadata like the selector, template, and styles.
        </p>
        <app-code-block [code]="basicComponentCode" lang="typescript" label="my-card.component.ts" />
        <p>
          The <strong>selector</strong> (<code>app-my-card</code>) is the custom HTML tag
          you use to place this component in a parent template.
        </p>
      </section>

      <!-- 2. Inputs and Outputs -->
      <section class="lesson-section">
        <h2>Inputs &amp; Outputs</h2>
        <p>
          Components communicate with each other through <strong>&#64;Input()</strong> properties
          (data flowing <em>into</em> a component) and <strong>&#64;Output()</strong> event emitters
          (events flowing <em>out</em>).
        </p>
        <app-code-block [code]="inputOutputCode" lang="typescript" label="profile-card.component.ts" />
        <div class="alert alert-info">
          In Angular 19 you can also use the newer signal-based <code>input()</code> and
          <code>output()</code> functions from <code>&#64;angular/core</code> for a cleaner
          reactive API.
        </div>
        <app-code-block [code]="signalInputCode" lang="typescript" label="Signal-based inputs (Angular 17+)" />
      </section>

      <!-- 3. Interactive Demo -->
      <section class="lesson-section demo-section">
        <h2>🔬 Interactive Demo — Profile Card Builder</h2>
        <p>Fill in the fields below to see a live Angular component update in real time.</p>

        <div class="grid-2" style="gap:24px;margin-top:16px">
          <!-- Controls -->
          <div>
            <div class="form-group">
              <label>Name (&#64;Input)</label>
              <input class="form-control" [(ngModel)]="cardName" placeholder="Ada Lovelace" />
            </div>
            <div class="form-group">
              <label>Role (&#64;Input)</label>
              <input class="form-control" [(ngModel)]="cardRole" placeholder="Software Engineer" />
            </div>
            <div class="form-group">
              <label>Avatar emoji (&#64;Input)</label>
              <input class="form-control" [(ngModel)]="cardAvatar" placeholder="👩‍💻" maxlength="4" />
            </div>
            <div class="form-group">
              <label>Accent color (&#64;Input)</label>
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                @for (c of colorOptions; track c.value) {
                  <button
                    class="color-swatch"
                    [style.background]="c.value"
                    [class.selected]="cardColor === c.value"
                    (click)="cardColor = c.value"
                    [title]="c.label"
                  ></button>
                }
              </div>
            </div>
          </div>

          <!-- Live Card Preview -->
          <div>
            <p style="font-size:13px;color:var(--text-secondary);margin-bottom:8px">
              Live component output ↓
            </p>
            <div class="profile-card-preview" [style.border-top]="'4px solid ' + cardColor">
              <div class="card-avatar" [style.background]="cardColor + '22'">
                {{ cardAvatar || '👤' }}
              </div>
              <div class="card-info">
                <h3 class="card-name">{{ cardName || 'Your Name' }}</h3>
                <p class="card-role" [style.color]="cardColor">{{ cardRole || 'Your Role' }}</p>
              </div>
              <button
                class="card-btn"
                [style.background]="cardColor"
                (click)="onFollow()"
              >
                {{ following ? '✓ Following' : '+ Follow' }}
              </button>
              @if (followMsg) {
                <p class="follow-msg">📢 &#64;Output emitted: "{{ followMsg }}"</p>
              }
            </div>
          </div>
        </div>
      </section>

      <!-- 4. Key takeaways -->
      <section class="lesson-section">
        <h2>Key Takeaways</h2>
        <ul>
          <li>Every Angular app is a <strong>tree of components</strong></li>
          <li><code>&#64;Component()</code> marks a class as an Angular component</li>
          <li><code>standalone: true</code> removes the need for NgModules</li>
          <li><code>&#64;Input()</code> passes data <em>into</em> a child component</li>
          <li><code>&#64;Output()</code> emits events <em>out</em> to a parent component</li>
          <li>Angular 17+ offers signal-based <code>input()</code> / <code>output()</code></li>
        </ul>
      </section>

      <!-- Lesson nav -->
      <div class="lesson-nav">
        <a routerLink="/">← Home</a>
        <a routerLink="/templates" class="next">Templates →</a>
      </div>
    </div>
  `,
  styles: [`
    .lesson-header-meta {
      font-size: 12px;
      font-weight: 600;
      color: var(--primary);
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    code {
      background: #f1f5f9;
      padding: 1px 5px;
      border-radius: 3px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 13px;
    }
    .color-swatch {
      width: 28px; height: 28px;
      border-radius: 50%;
      border: 2px solid transparent;
      cursor: pointer;
      transition: transform 0.15s;
    }
    .color-swatch:hover, .color-swatch.selected { transform: scale(1.25); border-color: #333; }

    /* Profile card preview */
    .profile-card-preview {
      background: white;
      border-radius: 10px;
      padding: 20px;
      box-shadow: var(--shadow-md);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      text-align: center;
    }
    .card-avatar {
      width: 64px; height: 64px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 32px;
    }
    .card-name { font-size: 18px; font-weight: 700; margin: 0; color: var(--text-primary); }
    .card-role { font-size: 14px; margin: 0; font-weight: 500; }
    .card-btn {
      margin-top: 8px;
      padding: 7px 20px;
      border: none;
      border-radius: 20px;
      color: white;
      font-weight: 600;
      cursor: pointer;
      font-size: 14px;
      transition: opacity 0.2s;
    }
    .card-btn:hover { opacity: 0.85; }
    .follow-msg {
      font-size: 12px;
      color: var(--success);
      background: #f0fdf4;
      padding: 6px 12px;
      border-radius: 6px;
      width: 100%;
    }
  `],
})
export class ComponentsLessonComponent {
  // Demo state
  cardName   = 'Ada Lovelace';
  cardRole   = 'Software Engineer';
  cardAvatar = '👩‍💻';
  cardColor  = '#dd0031';
  following  = false;
  followMsg  = '';

  colorOptions = [
    { label: 'Angular Red', value: '#dd0031' },
    { label: 'Royal Blue',  value: '#1565c0' },
    { label: 'Emerald',     value: '#16a34a' },
    { label: 'Violet',      value: '#7c3aed' },
    { label: 'Amber',       value: '#d97706' },
  ];

  onFollow() {
    this.following = !this.following;
    this.followMsg = this.following
      ? `followed ${this.cardName}`
      : `unfollowed ${this.cardName}`;
    setTimeout(() => (this.followMsg = ''), 3000);
  }

  basicComponentCode = `import { Component } from '@angular/core';

@Component({
  selector: 'app-my-card',   // custom HTML tag
  standalone: true,           // no NgModule needed
  template: \`
    <div class="card">
      <h2>Hello, Angular!</h2>
    </div>
  \`,
  styles: [\`
    .card { padding: 16px; border-radius: 8px; }
  \`],
})
export class MyCardComponent {}`;

  inputOutputCode = `import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-profile-card',
  standalone: true,
  template: \`
    <div>
      <h3>{{ name }}</h3>
      <p>{{ role }}</p>
      <button (click)="follow.emit(name)">Follow</button>
    </div>
  \`,
})
export class ProfileCardComponent {
  @Input() name = '';        // data flows IN
  @Input() role = '';
  @Output() follow = new EventEmitter<string>(); // events flow OUT
}`;

  signalInputCode = `import { Component, input, output } from '@angular/core';

@Component({ selector: 'app-profile-card', standalone: true, ... })
export class ProfileCardComponent {
  // Signal-based inputs (Angular 17+)
  name = input.required<string>();
  role = input('');           // optional with default

  // Signal-based output
  follow = output<string>();

  onFollow() {
    this.follow.emit(this.name()); // read signal with ()
  }
}`;
}
