import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-code-block',
  standalone: true,
  template: `
    <div class="code-wrapper">
      <div class="code-toolbar">
        <span class="lang-badge">{{ lang() }}</span>
        @if (label()) {
          <span class="code-label">{{ label() }}</span>
        }
        <button class="copy-btn" (click)="copy()">
          {{ copied() ? '✓ Copied!' : '📋 Copy' }}
        </button>
      </div>
      <pre class="code-pre"><code>{{ code() }}</code></pre>
    </div>
  `,
  styles: [`
    .code-wrapper {
      border-radius: 8px;
      overflow: hidden;
      margin: 10px 0;
      border: 1px solid #30363d;
    }
    .code-toolbar {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 7px 14px;
      background: #161b22;
      border-bottom: 1px solid #30363d;
    }
    .lang-badge {
      font-size: 11px;
      color: #8b949e;
      font-family: 'JetBrains Mono', monospace;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .code-label {
      flex: 1;
      font-size: 12px;
      color: #8b949e;
      font-style: italic;
    }
    .copy-btn {
      margin-left: auto;
      padding: 3px 10px;
      background: #21262d;
      border: 1px solid #30363d;
      border-radius: 4px;
      color: #8b949e;
      cursor: pointer;
      font-size: 12px;
      transition: all 0.18s;
    }
    .copy-btn:hover { background: #30363d; color: #c9d1d9; }
    .code-pre {
      margin: 0;
      padding: 16px;
      background: #0d1117;
      overflow-x: auto;
      font-family: 'JetBrains Mono', 'Fira Code', 'Consolas', monospace;
      font-size: 13px;
      line-height: 1.65;
      color: #e6edf3;
      white-space: pre;
    }
    code { font-family: inherit; }
  `],
})
export class CodeBlockComponent {
  code  = input.required<string>();
  lang  = input('typescript');
  label = input('');
  copied = signal(false);

  copy() {
    navigator.clipboard.writeText(this.code()).then(() => {
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    });
  }
}
