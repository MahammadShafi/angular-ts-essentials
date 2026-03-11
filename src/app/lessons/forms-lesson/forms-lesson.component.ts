import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule, ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { CodeBlockComponent } from '../../shared/code-block/code-block.component';

@Component({
  selector: 'app-forms-lesson',
  standalone: true,
  imports: [RouterLink, FormsModule, ReactiveFormsModule, CodeBlockComponent],
  template: `
    <div class="lesson-container">
      <div class="lesson-header">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
          <span style="font-size:36px">📋</span>
          <div>
            <div class="lesson-header-meta">Lesson 5 of 8</div>
            <h1>Forms</h1>
          </div>
        </div>
        <p class="subtitle">
          Angular offers two approaches to forms: <strong>template-driven</strong> (simple,
          uses <code>ngModel</code>) and <strong>reactive</strong> (powerful, TypeScript-first
          with <code>FormGroup</code> and <code>FormControl</code>).
        </p>
      </div>

      <!-- Overview -->
      <section class="lesson-section">
        <h2>Two Approaches</h2>
        <div class="grid-2">
          <div class="approach-card template-card">
            <h3>📋 Template-Driven</h3>
            <ul>
              <li>Logic in the template via <code>ngModel</code></li>
              <li>Simple to set up, less boilerplate</li>
              <li>Requires <code>FormsModule</code></li>
              <li>Best for simple forms</li>
            </ul>
          </div>
          <div class="approach-card reactive-card">
            <h3>⚡ Reactive Forms</h3>
            <ul>
              <li>Logic in the TypeScript class</li>
              <li>Strongly typed, easy to test</li>
              <li>Requires <code>ReactiveFormsModule</code></li>
              <li>Best for complex / dynamic forms</li>
            </ul>
          </div>
        </div>
      </section>

      <!-- Template-driven code -->
      <section class="lesson-section">
        <h2>Template-Driven Forms</h2>
        <app-code-block [code]="templateDrivenCode" lang="html" label="login-form.component.html" />
      </section>

      <!-- Reactive forms code -->
      <section class="lesson-section">
        <h2>Reactive Forms</h2>
        <app-code-block [code]="reactiveCode" lang="typescript" label="register-form.component.ts" />
      </section>

      <!-- Interactive Demo -->
      <section class="lesson-section demo-section">
        <h2>🔬 Interactive Demo</h2>

        <!-- Tab switcher -->
        <div class="tab-bar">
          <button class="tab-btn" [class.active]="activeTab() === 'template'" (click)="activeTab.set('template')">
            📋 Template-Driven
          </button>
          <button class="tab-btn" [class.active]="activeTab() === 'reactive'" (click)="activeTab.set('reactive')">
            ⚡ Reactive Form
          </button>
        </div>

        <!-- Template-driven demo -->
        @if (activeTab() === 'template') {
          <div class="form-demo">
            <h3>Login Form (template-driven)</h3>
            <form #loginForm="ngForm" (ngSubmit)="onLoginSubmit(loginForm.value)">
              <div class="form-group">
                <label>Email</label>
                <input
                  class="form-control"
                  type="email"
                  name="email"
                  [(ngModel)]="loginEmail"
                  required
                  email
                  #emailRef="ngModel"
                  [class.invalid]="emailRef.invalid && emailRef.touched"
                />
                @if (emailRef.invalid && emailRef.touched) {
                  <div class="error-msg">
                    @if (emailRef.errors?.['required']) { Email is required }
                    @if (emailRef.errors?.['email']) { Must be a valid email }
                  </div>
                }
              </div>

              <div class="form-group">
                <label>Password</label>
                <input
                  class="form-control"
                  type="password"
                  name="password"
                  [(ngModel)]="loginPassword"
                  required
                  minlength="6"
                  #pwRef="ngModel"
                  [class.invalid]="pwRef.invalid && pwRef.touched"
                />
                @if (pwRef.invalid && pwRef.touched) {
                  <div class="error-msg">
                    @if (pwRef.errors?.['required']) { Password is required }
                    @if (pwRef.errors?.['minlength']) { Minimum 6 characters }
                  </div>
                }
              </div>

              <button class="btn btn-primary" type="submit" [disabled]="loginForm.invalid">
                Sign In
              </button>
            </form>

            @if (loginResult()) {
              <div class="alert alert-success" style="margin-top:12px">{{ loginResult() }}</div>
            }
          </div>
        }

        <!-- Reactive form demo -->
        @if (activeTab() === 'reactive') {
          <div class="form-demo">
            <h3>Registration Form (reactive)</h3>
            <form [formGroup]="registerForm" (ngSubmit)="onRegisterSubmit()">
              <div class="form-group">
                <label>Username</label>
                <input
                  class="form-control"
                  formControlName="username"
                  [class.invalid]="fc('username').invalid && fc('username').touched"
                />
                @if (fc('username').invalid && fc('username').touched) {
                  <div class="error-msg">
                    @if (fc('username').errors?.['required']) { Username is required }
                    @if (fc('username').errors?.['minlength']) { Minimum 3 characters }
                  </div>
                }
              </div>

              <div class="form-group">
                <label>Email</label>
                <input
                  class="form-control"
                  type="email"
                  formControlName="email"
                  [class.invalid]="fc('email').invalid && fc('email').touched"
                />
                @if (fc('email').invalid && fc('email').touched) {
                  <div class="error-msg">
                    @if (fc('email').errors?.['required']) { Email is required }
                    @if (fc('email').errors?.['email']) { Must be a valid email }
                  </div>
                }
              </div>

              <div class="form-group">
                <label>Age</label>
                <input
                  class="form-control"
                  type="number"
                  formControlName="age"
                  [class.invalid]="fc('age').invalid && fc('age').touched"
                />
                @if (fc('age').invalid && fc('age').touched) {
                  <div class="error-msg">
                    @if (fc('age').errors?.['required']) { Age is required }
                    @if (fc('age').errors?.['min']) { Must be at least 13 }
                  </div>
                }
              </div>

              <div style="display:flex;gap:10px">
                <button class="btn btn-primary" type="submit" [disabled]="registerForm.invalid">
                  Register
                </button>
                <button class="btn btn-outline" type="button" (click)="registerForm.reset()">
                  Reset
                </button>
              </div>

              <!-- Form status -->
              <div class="form-status">
                Status: <span [class]="registerForm.status.toLowerCase()">{{ registerForm.status }}</span>
                · Dirty: {{ registerForm.dirty }}
                · Touched: {{ registerForm.touched }}
              </div>
            </form>

            @if (registerResult()) {
              <div class="alert alert-success" style="margin-top:12px">{{ registerResult() }}</div>
            }
          </div>
        }
      </section>

      <!-- Key takeaways -->
      <section class="lesson-section">
        <h2>Key Takeaways</h2>
        <ul>
          <li>Template-driven — quick, uses <code>ngModel</code> and <code>FormsModule</code></li>
          <li>Reactive — TypeScript-first, uses <code>FormGroup</code> / <code>FormControl</code></li>
          <li><code>Validators.required</code>, <code>Validators.email</code>, <code>Validators.minLength()</code> etc.</li>
          <li>Access control state: <code>.invalid</code>, <code>.touched</code>, <code>.dirty</code></li>
          <li>Reactive forms are easier to unit test and handle dynamic fields</li>
        </ul>
      </section>

      <div class="lesson-nav">
        <a routerLink="/services">← Services & DI</a>
        <a routerLink="/pipes" class="next">Pipes →</a>
      </div>
    </div>
  `,
  styles: [`
    .lesson-header-meta { font-size:12px;font-weight:600;color:var(--primary);text-transform:uppercase;letter-spacing:1px; }
    code { background:#f1f5f9;padding:1px 5px;border-radius:3px;font-family:'JetBrains Mono',monospace;font-size:13px; }

    .approach-card { background: white; border-radius: 8px; padding: 16px; border: 1px solid var(--border); }
    .approach-card h3 { font-size: 15px; margin-bottom: 10px; }
    .approach-card ul { padding-left: 18px; }
    .approach-card li { font-size: 13px; color: var(--text-secondary); margin-bottom: 4px; }
    .template-card { border-top: 3px solid var(--secondary); }
    .reactive-card  { border-top: 3px solid var(--primary); }

    .tab-bar { display:flex;gap:4px;margin-bottom:20px; }
    .tab-btn {
      padding: 8px 20px;
      background: var(--bg-main);
      border: 1px solid var(--border);
      border-radius: 6px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 500;
      color: var(--text-secondary);
      transition: all 0.18s;
    }
    .tab-btn.active { background: var(--primary); color: white; border-color: var(--primary); }

    .form-demo { background: white; border-radius: 8px; padding: 20px; border: 1px solid var(--border); }
    .form-demo h3 { font-size: 16px; font-weight: 600; margin-bottom: 16px; }

    .form-status { margin-top: 12px; font-size: 12px; color: var(--text-secondary); }
    .form-status .valid   { color: var(--success); font-weight: 600; }
    .form-status .invalid { color: var(--danger); font-weight: 600; }
  `],
})
export class FormsLessonComponent {
  activeTab = signal<'template' | 'reactive'>('template');

  // Template-driven
  loginEmail    = '';
  loginPassword = '';
  loginResult   = signal('');

  onLoginSubmit(value: { email: string; password: string }) {
    this.loginResult.set(`✅ Signed in as ${value.email}`);
    setTimeout(() => this.loginResult.set(''), 3000);
  }

  // Reactive form
  registerForm = new FormGroup({
    username: new FormControl('', [Validators.required, Validators.minLength(3)]),
    email:    new FormControl('', [Validators.required, Validators.email]),
    age:      new FormControl<number | null>(null, [Validators.required, Validators.min(13)]),
  });
  registerResult = signal('');

  fc(name: string) {
    return this.registerForm.get(name)!;
  }

  onRegisterSubmit() {
    if (this.registerForm.valid) {
      const v = this.registerForm.value;
      this.registerResult.set(`✅ Welcome, ${v.username}! (${v.email})`);
      setTimeout(() => this.registerResult.set(''), 3000);
    }
  }

  templateDrivenCode = `<!-- Requires FormsModule in component imports -->
<form #myForm="ngForm" (ngSubmit)="onSubmit(myForm.value)">
  <input
    name="email"
    [(ngModel)]="email"
    required
    email
    #emailField="ngModel"
  />
  @if (emailField.invalid && emailField.touched) {
    <p class="error">Valid email required</p>
  }

  <button type="submit" [disabled]="myForm.invalid">Submit</button>
</form>`;

  reactiveCode = `import { FormGroup, FormControl, Validators } from '@angular/forms';

// In component class:
form = new FormGroup({
  username: new FormControl('', [
    Validators.required,
    Validators.minLength(3),
  ]),
  email: new FormControl('', [Validators.required, Validators.email]),
});

onSubmit() {
  if (this.form.valid) {
    console.log(this.form.value); // { username: '...', email: '...' }
  }
}

// Template:
// <form [formGroup]="form" (ngSubmit)="onSubmit()">
//   <input formControlName="username" />
//   <input formControlName="email" />
// </form>`;
}
