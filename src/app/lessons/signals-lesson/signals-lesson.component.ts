import { Component, signal, computed, effect } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CodeBlockComponent } from '../../shared/code-block/code-block.component';

interface Product {
  id: number;
  name: string;
  price: number;
  emoji: string;
}

interface CartItem extends Product {
  qty: number;
}

@Component({
  selector: 'app-signals-lesson',
  standalone: true,
  imports: [RouterLink, FormsModule, CodeBlockComponent],
  template: `
    <div class="lesson-container">
      <div class="lesson-header">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
          <span style="font-size:36px">⚡</span>
          <div>
            <div class="lesson-header-meta">Lesson 8 of 8</div>
            <h1>Signals</h1>
          </div>
        </div>
        <p class="subtitle">
          Signals are Angular's modern reactive primitives — fine-grained, synchronous
          state containers. They replaced the need for many RxJS patterns in component
          state management and enable a faster change-detection model.
        </p>
      </div>

      <!-- signal() -->
      <section class="lesson-section">
        <h2><code>signal()</code> — Writable reactive state</h2>
        <p>
          A signal holds a value and notifies consumers when it changes. Read it by
          calling it like a function: <code>count()</code>. Write to it with
          <code>.set()</code> or <code>.update()</code>.
        </p>
        <app-code-block [code]="signalCode" lang="typescript" />
      </section>

      <!-- computed() -->
      <section class="lesson-section">
        <h2><code>computed()</code> — Derived state</h2>
        <p>
          A computed signal derives its value from other signals. It is
          <strong>lazy</strong> (only recalculates when read) and
          <strong>memoised</strong> (caches the result until a dependency changes).
        </p>
        <app-code-block [code]="computedCode" lang="typescript" />
      </section>

      <!-- effect() -->
      <section class="lesson-section">
        <h2><code>effect()</code> — Reactive side effects</h2>
        <p>
          An effect automatically runs a callback when any signal it reads changes.
          Use it for logging, syncing to localStorage, calling non-Angular APIs, etc.
          <strong>Do not</strong> use effects to mutate other signals.
        </p>
        <app-code-block [code]="effectCode" lang="typescript" />
      </section>

      <!-- Signal inputs -->
      <section class="lesson-section">
        <h2>Signal-based Inputs &amp; Outputs</h2>
        <p>
          Angular 17+ lets you declare component inputs and outputs as signals, giving
          you reactivity without needing <code>ngOnChanges</code>.
        </p>
        <app-code-block [code]="signalInputCode" lang="typescript" />
      </section>

      <!-- Interactive Demo -->
      <section class="lesson-section demo-section">
        <h2>🔬 Interactive Demo — Reactive Shopping Cart</h2>
        <p>
          This entire cart is driven by <code>signal()</code> and <code>computed()</code> —
          no RxJS, no manual subscription management.
        </p>

        <div class="shop-layout">
          <!-- Products -->
          <div class="products-panel">
            <h3>Products</h3>
            <div class="product-list">
              @for (product of products; track product.id) {
                <div class="product-card">
                  <span class="product-emoji">{{ product.emoji }}</span>
                  <div class="product-info">
                    <div class="product-name">{{ product.name }}</div>
                    <div class="product-price">\${{ product.price.toFixed(2) }}</div>
                  </div>
                  <button class="btn btn-primary btn-sm" (click)="addToCart(product)">
                    + Add
                  </button>
                </div>
              }
            </div>
          </div>

          <!-- Cart -->
          <div class="cart-panel">
            <h3>
              🛒 Cart
              @if (itemCount() > 0) {
                <span class="cart-badge">{{ itemCount() }}</span>
              }
            </h3>

            @if (cartItems().length === 0) {
              <div class="cart-empty">Your cart is empty</div>
            }

            <div class="cart-items">
              @for (item of cartItems(); track item.id) {
                <div class="cart-item">
                  <span>{{ item.emoji }} {{ item.name }}</span>
                  <div class="cart-item-controls">
                    <button class="qty-btn" (click)="decrement(item.id)">−</button>
                    <span class="qty">{{ item.qty }}</span>
                    <button class="qty-btn" (click)="increment(item.id)">+</button>
                    <span class="item-subtotal">\${{ (item.price * item.qty).toFixed(2) }}</span>
                    <button class="remove-btn" (click)="removeFromCart(item.id)">✕</button>
                  </div>
                </div>
              }
            </div>

            @if (cartItems().length > 0) {
              <div class="cart-summary">
                <div class="summary-row">
                  <span>Subtotal ({{ itemCount() }} items)</span>
                  <span>\${{ subtotal().toFixed(2) }}</span>
                </div>
                <div class="summary-row">
                  <span>Tax (10%)</span>
                  <span>\${{ tax().toFixed(2) }}</span>
                </div>
                <div class="summary-row total">
                  <span>Total</span>
                  <span>\${{ total().toFixed(2) }}</span>
                </div>
                <button class="btn btn-primary" style="width:100%;margin-top:12px" (click)="checkout()">
                  Checkout
                </button>
              </div>
            }

            @if (checkoutMsg()) {
              <div class="alert alert-success" style="margin-top:10px">{{ checkoutMsg() }}</div>
            }
          </div>
        </div>

        <!-- Signal state visualiser -->
        <div class="signal-vis">
          <h3>Signal State Visualiser</h3>
          <div class="signal-grid">
            <div class="signal-chip">
              <span class="sig-label">cartItems (signal)</span>
              <span class="sig-value">{{ cartItems().length }} items</span>
            </div>
            <div class="signal-chip">
              <span class="sig-label">itemCount (computed)</span>
              <span class="sig-value">{{ itemCount() }}</span>
            </div>
            <div class="signal-chip">
              <span class="sig-label">subtotal (computed)</span>
              <span class="sig-value">\${{ subtotal().toFixed(2) }}</span>
            </div>
            <div class="signal-chip">
              <span class="sig-label">tax (computed)</span>
              <span class="sig-value">\${{ tax().toFixed(2) }}</span>
            </div>
            <div class="signal-chip highlight">
              <span class="sig-label">total (computed)</span>
              <span class="sig-value">\${{ total().toFixed(2) }}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Signals vs RxJS -->
      <section class="lesson-section">
        <h2>Signals vs RxJS</h2>
        <div class="grid-2">
          <div class="compare-card">
            <h3>⚡ Signals</h3>
            <ul>
              <li>Synchronous, simple mental model</li>
              <li>Always have a current value</li>
              <li>Fine-grained change detection</li>
              <li>Great for component state</li>
              <li>No subscription management</li>
            </ul>
          </div>
          <div class="compare-card">
            <h3>🌊 RxJS Observables</h3>
            <ul>
              <li>Asynchronous, push-based streams</li>
              <li>May not have a current value</li>
              <li>Rich operator library</li>
              <li>Great for events, HTTP, WebSockets</li>
              <li>Requires subscription management</li>
            </ul>
          </div>
        </div>
      </section>

      <!-- Key takeaways -->
      <section class="lesson-section">
        <h2>Key Takeaways</h2>
        <ul>
          <li><code>signal(value)</code> — creates a writable reactive value</li>
          <li>Read: <code>mySignal()</code> — call it like a function</li>
          <li>Write: <code>.set(newVal)</code> or <code>.update(fn)</code></li>
          <li><code>computed(() => ...)</code> — lazy, memoised derived state</li>
          <li><code>effect(() => ...)</code> — auto-runs when dependencies change</li>
          <li><code>input()</code> / <code>output()</code> — signal-based component API</li>
          <li>Signals enable future <strong>zoneless</strong> Angular apps (no zone.js)</li>
        </ul>
      </section>

      <div class="lesson-nav">
        <a routerLink="/lifecycle">← Lifecycle Hooks</a>
        <a routerLink="/" class="next">🏠 Back to Home</a>
      </div>
    </div>
  `,
  styles: [`
    .lesson-header-meta { font-size:12px;font-weight:600;color:var(--primary);text-transform:uppercase;letter-spacing:1px; }
    code { background:#f1f5f9;padding:1px 5px;border-radius:3px;font-family:'JetBrains Mono',monospace;font-size:13px; }

    /* Shop layout */
    .shop-layout { display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:12px; }

    /* Products */
    .products-panel h3, .cart-panel h3 { font-size:16px;font-weight:700;margin-bottom:12px; }
    .product-list { display:flex;flex-direction:column;gap:8px; }
    .product-card {
      display:flex;align-items:center;gap:10px;
      background:white;border:1px solid var(--border);
      border-radius:8px;padding:10px 12px;
    }
    .product-emoji { font-size:24px; }
    .product-info { flex:1; }
    .product-name { font-size:14px;font-weight:500; }
    .product-price { font-size:13px;color:var(--success);font-weight:600; }

    /* Cart */
    .cart-panel { display:flex;flex-direction:column; }
    .cart-badge {
      display:inline-flex;align-items:center;justify-content:center;
      width:20px;height:20px;background:var(--primary);color:white;
      border-radius:50%;font-size:11px;font-weight:700;margin-left:6px;
    }
    .cart-empty { padding:24px;text-align:center;color:var(--text-secondary);font-size:14px; }
    .cart-items { display:flex;flex-direction:column;gap:6px;margin-bottom:10px; }
    .cart-item {
      display:flex;justify-content:space-between;align-items:center;
      background:white;border:1px solid var(--border);
      border-radius:6px;padding:8px 10px;font-size:13px;
    }
    .cart-item-controls { display:flex;align-items:center;gap:6px; }
    .qty-btn {
      width:24px;height:24px;border:1px solid var(--border);
      background:white;border-radius:4px;cursor:pointer;font-size:14px;
      display:flex;align-items:center;justify-content:center;
    }
    .qty-btn:hover { background:var(--bg-main); }
    .qty { font-weight:600;min-width:20px;text-align:center; }
    .item-subtotal { font-weight:600;color:var(--success);min-width:48px;text-align:right; }
    .remove-btn { background:none;border:none;cursor:pointer;color:var(--text-secondary);font-size:14px; }
    .remove-btn:hover { color:var(--danger); }

    .cart-summary {
      background:#f8f9fa;border:1px solid var(--border);
      border-radius:8px;padding:12px;margin-top:auto;
    }
    .summary-row { display:flex;justify-content:space-between;font-size:14px;padding:4px 0; }
    .summary-row.total { font-size:16px;font-weight:700;border-top:1px solid var(--border);margin-top:6px;padding-top:10px; }

    /* Signal visualiser */
    .signal-vis { background:white;border:1px solid var(--border);border-radius:8px;padding:16px;margin-top:16px; }
    .signal-vis h3 { font-size:14px;font-weight:600;margin-bottom:10px;color:var(--text-secondary); }
    .signal-grid { display:flex;flex-wrap:wrap;gap:8px; }
    .signal-chip {
      display:flex;flex-direction:column;
      background:#f8f9fa;border:1px solid var(--border);
      border-radius:6px;padding:8px 12px;min-width:140px;
    }
    .signal-chip.highlight { background:#fde8e8;border-color:var(--primary); }
    .sig-label { font-size:11px;color:var(--text-secondary);font-family:'JetBrains Mono',monospace;margin-bottom:4px; }
    .sig-value { font-size:18px;font-weight:700; }
    .signal-chip.highlight .sig-value { color:var(--primary); }

    /* Compare cards */
    .compare-card { background:white;border:1px solid var(--border);border-radius:8px;padding:16px; }
    .compare-card h3 { font-size:15px;font-weight:600;margin-bottom:10px; }
    .compare-card li { font-size:13px;color:var(--text-secondary);margin-bottom:4px; }
  `],
})
export class SignalsLessonComponent {
  products: Product[] = [
    { id: 1, name: 'Angular Mug',    price: 12.99, emoji: '☕' },
    { id: 2, name: 'TypeScript Tee', price: 24.99, emoji: '👕' },
    { id: 3, name: 'RxJS Sticker',   price:  3.99, emoji: '🏷️' },
    { id: 4, name: 'Signal Cap',     price: 19.99, emoji: '🧢' },
  ];

  // ── Signals ──────────────────────────────────────────────
  cartItems = signal<CartItem[]>([]);

  // ── Computed ─────────────────────────────────────────────
  itemCount = computed(() => this.cartItems().reduce((s, i) => s + i.qty, 0));
  subtotal  = computed(() => this.cartItems().reduce((s, i) => s + i.price * i.qty, 0));
  tax       = computed(() => this.subtotal() * 0.1);
  total     = computed(() => this.subtotal() + this.tax());

  checkoutMsg = signal('');

  constructor() {
    // ── Effect ──────────────────────────────────────────────
    effect(() => {
      // Runs whenever cartItems changes — sync to console (demo)
      console.log('[Signal effect] Cart updated, total items:', this.itemCount());
    });
  }

  addToCart(product: Product) {
    this.cartItems.update(items => {
      const existing = items.find(i => i.id === product.id);
      if (existing) {
        return items.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...items, { ...product, qty: 1 }];
    });
  }

  increment(id: number) {
    this.cartItems.update(items =>
      items.map(i => i.id === id ? { ...i, qty: i.qty + 1 } : i)
    );
  }

  decrement(id: number) {
    this.cartItems.update(items =>
      items
        .map(i => i.id === id ? { ...i, qty: i.qty - 1 } : i)
        .filter(i => i.qty > 0)
    );
  }

  removeFromCart(id: number) {
    this.cartItems.update(items => items.filter(i => i.id !== id));
  }

  checkout() {
    const count = this.itemCount();
    const tot   = this.total().toFixed(2);
    this.cartItems.set([]);
    this.checkoutMsg.set(`✅ Order placed! ${count} items for $${tot}. Thank you!`);
    setTimeout(() => this.checkoutMsg.set(''), 4000);
  }

  signalCode = `import { signal } from '@angular/core';

// Create a signal
const count = signal(0);

// Read it — always call as a function
console.log(count()); // 0

// Write to it
count.set(5);          // set absolute value
count.update(n => n + 1); // transform current value

// Make it read-only for consumers
const readOnly = count.asReadonly();`;

  computedCode = `import { signal, computed } from '@angular/core';

const price    = signal(100);
const quantity = signal(3);

// computed — lazy & memoised derived state
const subtotal = computed(() => price() * quantity());
const tax      = computed(() => subtotal() * 0.1);
const total    = computed(() => subtotal() + tax());

console.log(total()); // 330 (100*3 + 30)

price.set(200);
console.log(total()); // 660 — automatically up-to-date!`;

  effectCode = `import { signal, effect } from '@angular/core';

const theme = signal<'light' | 'dark'>('light');

// effect runs once immediately, then re-runs when theme changes
effect(() => {
  document.body.classList.toggle('dark', theme() === 'dark');
  localStorage.setItem('theme', theme());
});

// Change the signal — effect auto-runs
theme.set('dark'); // 👆 effect fires`;

  signalInputCode = `import { Component, input, output, computed } from '@angular/core';

@Component({ standalone: true, ... })
export class PriceCardComponent {
  // Signal-based input — reactive, no ngOnChanges needed
  price    = input.required<number>();
  currency = input('USD');

  // Derived from input — recalculates when price changes
  withTax  = computed(() => this.price() * 1.1);

  // Signal-based output
  purchase = output<number>();

  buy() { this.purchase.emit(this.price()); }
}`;
}
