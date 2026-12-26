import {ChangeDetectionStrategy, Component, computed, input, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {AXES} from '../data/axes';
import {AXIS_ICON_MAP, getAxisColor, getPoleColor} from '../data/palette';
import {AxisId, AxisScore} from '../data/models';
import {getDominantPoleLabel, isBalancedScore} from '../services/scoring';

@Component({
  selector: 'app-distribution-strip',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="nha-card rounded-2xl p-5 sm:p-7">
      <div class="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-hairline">
        <div>
          <h3 class="font-display text-lg sm:text-xl font-bold text-ink flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full bg-cat-axes shrink-0" aria-hidden="true"></span>
            <span>20-Axis Overview</span>
          </h3>
          <p class="text-xs text-ink-muted mt-1">
            0 <span class="text-cat-pole font-medium">Left pole</span> · 43–57 Balanced · 100 <span class="text-cat-pole font-medium">Right pole</span> — tap or hover any marker to see your score.
          </p>
        </div>
        <div class="flex items-center gap-4 text-xs font-mono tabular-nums text-ink-muted">
          <span>
            Avg. lean
            <strong class="text-ink font-semibold ml-1">{{ meanDisplacement().toFixed(1) }}</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Strong leans
            <strong class="text-ink font-semibold ml-1">{{ strongCount() }}/{{ answeredCount() }}</strong>
          </span>
        </div>
      </div>

      <!-- Barcode Rail -->
      <div class="pt-8 pb-5">
        <div class="relative h-20 flex items-center">
          <div class="w-full h-1.5 rounded-full bg-sand"></div>
          <div class="absolute left-[42%] right-[42%] top-1/2 -translate-y-1/2 h-3 rounded-full bg-ink/8" aria-hidden="true"></div>
          <div class="absolute left-1/4 top-1/2 -translate-y-1/2 h-5 w-px bg-hairline"></div>
          <div class="absolute left-3/4 top-1/2 -translate-y-1/2 h-5 w-px bg-hairline"></div>
          <div
            class="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 border-l border-dashed border-ink/35"
          ></div>

          @for (item of plottedAxes(); track item.axis.id) {
            <button
              type="button"
              class="group absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-16 px-1.5 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-brand rounded-md cursor-pointer"
              [style.left.%]="item.score"
              [attr.aria-label]="item.axis.name + ': ' + item.score + ' toward ' + item.dominant"
              (mouseenter)="hoveredId.set(item.axis.id)"
              (mouseleave)="hoveredId.set(null)"
              (focus)="hoveredId.set(item.axis.id)"
              (blur)="hoveredId.set(null)"
              (click)="hoveredId.set(item.axis.id)"
            >
              <span
                class="block w-[4px] rounded-full transition-transform duration-150 group-hover:scale-y-125"
                [class]="item.heightClass"
                [style.background-color]="item.markerColor"
              ></span>
            </button>
          }
        </div>

        <div class="flex items-center justify-between text-xs font-mono tabular-nums text-ink-faint mt-2">
          <span>0</span>
          <span>25</span>
          <span class="text-ink font-semibold">50</span>
          <span>75</span>
          <span>100</span>
        </div>
      </div>

      <!-- Interactive readout row -->
      <div class="pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-4 min-h-8">
        @if (hoveredItem(); as active) {
          <div class="flex flex-wrap items-center gap-2.5 text-sm">
            <span
              class="w-6 h-6 rounded-md flex items-center justify-center text-white shrink-0"
              [style.background-color]="active.axisColor"
            >
              <mat-icon translate="no" class="notranslate text-[14px]! w-3.5! h-3.5! leading-3.5!">{{ active.icon }}</mat-icon>
            </span>
            <span class="font-mono text-xs font-semibold tabular-nums nha-tint-text" [style.--c]="active.axisColor">{{ active.axis.index }}</span>
            <span class="font-display font-bold text-ink">{{ active.axis.name }}</span>
            <span aria-hidden="true" class="text-ink-faint">·</span>
            <span class="font-mono text-xs font-semibold tabular-nums nha-tint-text" [style.--c]="active.poleColor">
              {{ active.score }} / 100
            </span>
            <span aria-hidden="true" class="text-ink-faint">·</span>
            <span class="font-medium nha-tint-text" [style.--c]="active.poleColor">{{ active.dominant }}</span>
          </div>
        } @else {
          <span class="text-xs text-ink-muted">
            Tap or hover any marker to see which axis it belongs to.
          </span>
        }

        <div class="flex items-center gap-4 text-xs font-mono text-ink-muted">
          <span class="inline-flex items-center gap-1.5">
            <span class="inline-block w-2.5 h-2.5 bg-pole-a rounded-full"></span>
            Left ({{ poleACount() }})
          </span>
          <span class="inline-flex items-center gap-1.5">
            <span class="inline-block w-2.5 h-2.5 bg-ink rounded-full"></span>
            Balanced ({{ balancedCount() }})
          </span>
          <span class="inline-flex items-center gap-1.5">
            <span class="inline-block w-2.5 h-2.5 bg-pole-b rounded-full"></span>
            Right ({{ poleBCount() }})
          </span>
        </div>
      </div>
    </div>
  `,
})
export class DistributionStrip {
  readonly scores = input.required<Readonly<Record<AxisId, AxisScore>>>();
  readonly meanDisplacement = input.required<number>();
  readonly strongCount = input.required<number>();

  readonly hoveredId = signal<AxisId | null>(null);

  readonly plottedAxes = computed(() => {
    const scoreMap = this.scores();
    return AXES.filter((axis) => scoreMap[axis.id].sampleCount > 0).map((axis) => {
      const score = scoreMap[axis.id].score;
      const dist = Math.abs(score - 50);
      const balanced = isBalancedScore(score);
      const isHovered = this.hoveredId() === axis.id;
      const axisColor = getAxisColor(axis.id);
      const poleColor = balanced ? '#58585e' : getPoleColor(axis.id, score < 50 ? 'a' : 'b');
      const heightClass = `${dist >= 35 ? 'h-12' : dist >= 23 ? 'h-9' : 'h-6'} ${isHovered ? 'opacity-100' : 'opacity-90'}`;
      return {
        axis,
        score,
        balanced,
        dominant: getDominantPoleLabel(axis.id, score),
        axisColor,
        poleColor,
        markerColor: balanced ? 'var(--nha-ink)' : axisColor,
        icon: AXIS_ICON_MAP[axis.id],
        heightClass,
      };
    });
  });

  readonly answeredCount = computed(() => this.plottedAxes().length);

  readonly hoveredItem = computed(() => {
    const id = this.hoveredId();
    if (!id) return null;
    return this.plottedAxes().find((p) => p.axis.id === id) ?? null;
  });

  readonly poleACount = computed(() =>
    this.plottedAxes().filter((p) => !p.balanced && p.score < 50).length,
  );
  readonly balancedCount = computed(() =>
    this.plottedAxes().filter((p) => p.balanced).length,
  );
  readonly poleBCount = computed(() =>
    this.plottedAxes().filter((p) => !p.balanced && p.score > 50).length,
  );
}
