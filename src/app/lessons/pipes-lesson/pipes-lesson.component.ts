import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DatePipe, CurrencyPipe, UpperCasePipe, LowerCasePipe,
         TitleCasePipe, DecimalPipe, PercentPipe, SlicePipe } from '@angular/common';
import { CodeBlockComponent } from '../../shared/code-block/code-block.component';

@Component({
  selector: 'app-pipes-lesson',
  standalone: true,
  imports: [
    RouterLink, FormsModule, CodeBlockComponent,
    DatePipe, CurrencyPipe, UpperCasePipe, LowerCasePipe,
    TitleCasePipe, DecimalPipe, PercentPipe, SlicePipe,
  ],
  template: `
    <div class="lesson-container">
      <div class="lesson-header">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
          <span style="font-size:36px">🔧</span>
          <div>
            <div class="lesson-header-meta">Lesson 6 of 8</div>
            <h1>Pipes</h1>
          </div>
        </div>
        <p class="subtitle">
          Pipes transform data for display in templates without mutating the original value.
          Angular ships with many useful built-in pipes, and you can create custom ones.
        </p>
      </div>

      <!-- Built-in pipes overview -->
      <section class="lesson-section">
        <h2>Built-in Pipes</h2>
        <p>Import pipes individually from <code>&#64;angular/common</code> in standalone components.</p>

        <div class="pipes-table">
          @for (p of builtinPipes; track p.name) {
            <div class="pipe-row">
              <code class="pipe-name">{{ p.name }}</code>
              <span class="pipe-example">{{ p.example }}</span>
              <span class="pipe-desc">{{ p.desc }}</span>
            </div>
          }
        </div>
      </section>

      <!-- Syntax -->
      <section class="lesson-section">
        <h2>Pipe Syntax &amp; Chaining</h2>
        <app-code-block [code]="pipesSyntaxCode" lang="html" label="template" />
      </section>

      <!-- Custom pipe -->
      <section class="lesson-section">
        <h2>Custom Pipes</h2>
        <p>
          Create a custom pipe by decorating a class with <code>&#64;Pipe()</code> and
          implementing the <code>PipeTransform</code> interface.
        </p>
        <app-code-block [code]="customPipeCode" lang="typescript" label="truncate.pipe.ts" />
      </section>

      <!-- Interactive Demo -->
      <section class="lesson-section demo-section">
        <h2>🔬 Interactive Demo — Pipe Playground</h2>

        <!-- Text pipes -->
        <div class="demo-panel">
          <h3>Text Pipes</h3>
          <div class="form-group">
            <label>Input text</label>
            <input class="form-control" [(ngModel)]="textInput" />
          </div>
          <div class="pipe-results">
            <div class="pipe-result-row">
              <code>uppercase</code>
              <span>{{ textInput | uppercase }}</span>
            </div>
            <div class="pipe-result-row">
              <code>lowercase</code>
              <span>{{ textInput | lowercase }}</span>
            </div>
            <div class="pipe-result-row">
              <code>titlecase</code>
              <span>{{ textInput | titlecase }}</span>
            </div>
            <div class="pipe-result-row">
              <code>slice:0:10</code>
              <span>{{ textInput | slice:0:10 }}{{ textInput.length > 10 ? '…' : '' }}</span>
            </div>
          </div>
        </div>

        <!-- Number pipes -->
        <div class="demo-panel">
          <h3>Number &amp; Currency Pipes</h3>
          <div class="grid-2">
            <div class="form-group">
              <label>Number input</label>
              <input class="form-control" type="number" [(ngModel)]="numInput" />
            </div>
            <div class="form-group">
              <label>Currency code</label>
              <select class="form-control" [(ngModel)]="currencyCode">
                <option>USD</option><option>EUR</option>
                <option>GBP</option><option>JPY</option>
              </select>
            </div>
          </div>
          <div class="pipe-results">
            <div class="pipe-result-row">
              <code>number:'1.2-2'</code>
              <span>{{ numInput | number:'1.2-2' }}</span>
            </div>
            <div class="pipe-result-row">
              <code>currency:currencyCode</code>
              <span>{{ numInput | currency:currencyCode }}</span>
            </div>
            <div class="pipe-result-row">
              <code>percent:'1.1-2'</code>
              <span>{{ numInput / 100 | percent:'1.1-2' }}</span>
            </div>
          </div>
        </div>

        <!-- Date pipe -->
        <div class="demo-panel">
          <h3>Date Pipe</h3>
          <div class="form-group">
            <label>Date format string</label>
            <select class="form-control" [(ngModel)]="dateFormat">
              @for (fmt of dateFormats; track fmt.value) {
                <option [value]="fmt.value">{{ fmt.label }}</option>
              }
            </select>
          </div>
          <div class="pipe-results">
            <div class="pipe-result-row">
              <code>date:'{{ dateFormat }}'</code>
              <span>{{ today | date:dateFormat }}</span>
            </div>
          </div>
        </div>

        <!-- Custom truncate pipe simulation -->
        <div class="demo-panel">
          <h3>Custom Truncate Pipe (simulated)</h3>
          <div class="grid-2">
            <div class="form-group">
              <label>Long text</label>
              <textarea class="form-control" [(ngModel)]="truncateInput" rows="3"></textarea>
            </div>
            <div class="form-group">
              <label>Max length: {{ truncateLen }}</label>
              <input type="range" min="10" max="100" [(ngModel)]="truncateLen" class="form-control" />
            </div>
          </div>
          <div class="pipe-results">
            <div class="pipe-result-row">
              <code>truncate:{{ truncateLen }}</code>
              <span>{{ truncate(truncateInput, truncateLen) }}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Key takeaways -->
      <section class="lesson-section">
        <h2>Key Takeaways</h2>
        <ul>
          <li>Use the <code>|</code> operator in templates: <code>value | pipeName:arg</code></li>
          <li>Pipes can be chained: <code>name | uppercase | slice:0:5</code></li>
          <li>Import each built-in pipe individually in standalone components</li>
          <li>Custom pipes implement <code>PipeTransform</code> with a <code>transform()</code> method</li>
          <li><code>pure: false</code> makes a pipe re-run on every change detection cycle</li>
        </ul>
      </section>

      <div class="lesson-nav">
        <a routerLink="/forms">← Forms</a>
        <a routerLink="/lifecycle" class="next">Lifecycle Hooks →</a>
      </div>
    </div>
  `,
  styles: [`
    .lesson-header-meta { font-size:12px;font-weight:600;color:var(--primary);text-transform:uppercase;letter-spacing:1px; }
    code { background:#f1f5f9;padding:1px 5px;border-radius:3px;font-family:'JetBrains Mono',monospace;font-size:13px; }

    .pipes-table { display:flex;flex-direction:column;gap:1px;border-radius:8px;overflow:hidden;border:1px solid var(--border); }
    .pipe-row { display:grid;grid-template-columns:160px 1fr 1fr;gap:12px;padding:10px 14px;background:white;align-items:center; }
    .pipe-row:nth-child(even) { background:#fafafa; }
    .pipe-name { font-size:13px; }
    .pipe-example { font-size:13px;color:var(--text-secondary); }
    .pipe-desc { font-size:12px;color:var(--text-secondary); }

    .demo-panel { background:white;border:1px solid var(--border);border-radius:8px;padding:16px;margin-bottom:16px; }
    .demo-panel h3 { font-size:15px;font-weight:600;margin-bottom:12px; }

    .pipe-results { display:flex;flex-direction:column;gap:8px;margin-top:10px; }
    .pipe-result-row {
      display:flex;align-items:center;gap:12px;
      padding:8px 12px;
      background:#f8f9fa;
      border-radius:6px;
    }
    .pipe-result-row code { min-width:160px; }
    .pipe-result-row span { font-weight:500;color:var(--text-primary); }
  `],
})
export class PipesLessonComponent {
  textInput    = 'hello angular world';
  numInput     = 1234.567;
  currencyCode = 'USD';
  dateFormat   = 'mediumDate';
  today        = new Date();
  truncateInput = 'Angular pipes are pure functions that transform data in templates without side effects.';
  truncateLen  = 40;

  dateFormats = [
    { label: 'mediumDate (default)', value: 'mediumDate' },
    { label: 'short',     value: 'short' },
    { label: 'full',      value: 'full' },
    { label: 'yyyy-MM-dd',value: 'yyyy-MM-dd' },
    { label: 'MMMM d, y', value: 'MMMM d, y' },
    { label: 'h:mm a',    value: 'h:mm a' },
  ];

  truncate(text: string, maxLen: number): string {
    return text.length > maxLen ? text.slice(0, maxLen) + '…' : text;
  }

  builtinPipes = [
    { name: 'uppercase',  example: "'hello' → 'HELLO'",        desc: 'Transforms text to upper case' },
    { name: 'lowercase',  example: "'HELLO' → 'hello'",        desc: 'Transforms text to lower case' },
    { name: 'titlecase',  example: "'hello world' → 'Hello World'", desc: 'Capitalises each word' },
    { name: 'date',       example: "date:'mediumDate'",          desc: 'Formats a Date object' },
    { name: 'currency',   example: "1234 | currency:'USD'",      desc: 'Formats a number as currency' },
    { name: 'number',     example: "3.14159 | number:'1.2-3'",   desc: 'Formats a number with decimals' },
    { name: 'percent',    example: "0.75 | percent",             desc: 'Formats a number as percentage' },
    { name: 'slice',      example: "'hello' | slice:0:3 → 'hel'",desc: 'Slices array or string' },
    { name: 'json',       example: "obj | json",                 desc: 'Serialises to JSON (debug)' },
    { name: 'async',      example: "obs$ | async",               desc: 'Unwraps Observable/Promise' },
  ];

  pipesSyntaxCode = `<!-- Basic pipe -->
{{ birthday | date }}

<!-- Pipe with argument -->
{{ birthday | date:'yyyy-MM-dd' }}

<!-- Chaining pipes -->
{{ title | uppercase | slice:0:20 }}

<!-- Pipe in property binding -->
<img [src]="imageUrl | safeUrl" />

<!-- async pipe (auto-subscribes and unsubscribes) -->
<p>{{ user$ | async | json }}</p>`;

  customPipeCode = `import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'truncate',
  standalone: true,  // standalone pipe
  pure: true,        // only re-run when input reference changes
})
export class TruncatePipe implements PipeTransform {
  transform(value: string, maxLength = 50): string {
    if (value.length <= maxLength) return value;
    return value.slice(0, maxLength) + '…';
  }
}

// Usage:
// {{ longText | truncate:100 }}`;
}
