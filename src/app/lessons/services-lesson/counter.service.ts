import { Injectable, signal, computed } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CounterService {
  private _count = signal(0);

  // Public read-only view of the signal
  count    = this._count.asReadonly();
  doubled  = computed(() => this._count() * 2);
  isPositive = computed(() => this._count() > 0);

  increment() { this._count.update(n => n + 1); }
  decrement() { this._count.update(n => n - 1); }
  reset()     { this._count.set(0); }
}
