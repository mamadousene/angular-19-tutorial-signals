import { Component, OnInit, computed, signal, effect } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/**
 * ROOT COMPONENT - Angular 21 Standalone Style
 * Note: File named 'app.ts' instead of 'app.component.ts' for modern brevity.
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  // 1. STATE SIGNALS (The Source of Truth)
  readonly title = signal('Angular 21 Signals Tutorial');
  count = signal(0);
  colors = signal(['Red', 'Green']);

  length = signal(20);
  breadth = signal(40);

  // 2. DERIVED SIGNALS (Computed)
  // Automatically updates only when length() or breadth() changes.
  // Memoized: It won't re-calculate if the values stay the same.
  area = computed(() => this.length() * this.breadth());

  constructor() {
    /**
     * 3. SIDE EFFECTS (Effects)
     * Used for logging, external API calls, or manual DOM sync.
     * It runs at least once and then re-runs whenever its dependencies change.
     */
    effect(() => {
      console.log(`[Reactive Log] Count: ${this.count()} | Area: ${this.area()}`);
    });
  }

  ngOnInit(): void {
    // Accessing a signal always requires calling it as a function: ()
    console.log('Initial count value:', this.count());
  }

  /**
   * 4. STATE MUTATIONS
   * .update() is best when the new state depends on the previous state.
   */
  updateAppState() {
    // Numeric update
    this.count.update((current) => current + 1);

    // Array update (Immutability is key: always return a NEW array)
    this.colors.update((prevColors) => [...prevColors, 'Indigo']);

    // This change will automatically trigger a recalculation of 'area()'
    this.length.update((l) => l + 10);
  }

  /**
   * 5. STATE OVERWRITE
   * .set() is used for direct replacement.
   */
  resetState() {
    this.count.set(0);
    this.length.set(20);
  }
}
