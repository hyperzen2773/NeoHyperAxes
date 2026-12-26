import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {DeckSlide, HorizontalDeck} from '../components/horizontal-deck';

@Component({
  selector: 'app-github-page',
  imports: [RouterLink, MatIconModule, HorizontalDeck, DeckSlide],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- Minimal B&W Header Band -->
    <section class="bg-hero text-hero-ink border-b border-hairline">
      <div class="max-w-[960px] mx-auto px-5 sm:px-6 py-8 sm:py-10">
        <h1 class="font-display text-3xl sm:text-4xl font-bold text-hero-ink leading-tight">
          GitHub
        </h1>
        <p class="mt-2 text-sm sm:text-base text-hero-muted leading-relaxed max-w-2xl">
          How to host your own copy for free on GitHub Pages and how new questions are structured.
        </p>
        <a
          href="https://github.com/hyperzen2773/NeoHyperAxes"
          target="_blank"
          rel="noopener noreferrer"
          class="mt-5 inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-brand text-brand-ink text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          <span>Open Repository on GitHub</span>
          <mat-icon translate="no" class="notranslate text-[17px]! w-[17px]! h-[17px]! leading-[17px]!">open_in_new</mat-icon>
        </a>
      </div>
    </section>

    <app-horizontal-deck
      [(activeIndex)]="activeSlide"
      [showTabs]="true"
      ariaLabel="GitHub guide slides"
    >
      <!-- Slide 1 -->
      <ng-template appDeckSlide="Hosting">
        <div class="max-w-[960px] mx-auto px-5 sm:px-6 py-8 sm:py-10">
          <section class="nha-card rounded-2xl p-6 sm:p-9">
            <div class="text-xs font-mono text-ink-faint mb-3">01 / 04</div>
            <h2 class="font-display text-2xl sm:text-3xl font-bold text-ink mb-4">
              Zero-Server Static Hosting
            </h2>
            <p class="text-base text-ink-muted leading-relaxed">
              Your active session and saved runs live in <span translate="no" class="notranslate font-mono text-sm">localStorage</span>. When you share a result, your answers are encoded directly in the URL (<span translate="no" class="notranslate font-mono text-sm">?s=...</span>), so no backend database or API key is needed.
            </p>
          </section>
        </div>
      </ng-template>

      <!-- Slide 2 -->
      <ng-template appDeckSlide="Deploy">
        <div class="max-w-[960px] mx-auto px-5 sm:px-6 py-8 sm:py-10">
          <section class="nha-card rounded-2xl p-6 sm:p-9">
            <div class="text-xs font-mono text-ink-faint mb-3">02 / 04</div>
            <h2 class="font-display text-2xl sm:text-3xl font-bold text-ink mb-4">
              Publish to GitHub Pages
            </h2>
            <p class="text-sm text-ink-muted mb-5 leading-relaxed">
              Build with your repository name in <span translate="no" class="notranslate font-mono text-xs">--base-href</span> and publish the browser output directory:
            </p>
            <pre
              translate="no"
              class="notranslate bg-canvas border border-hairline rounded-xl p-5 text-xs font-mono text-ink overflow-x-auto leading-relaxed"
            ><code>npm ci
npx ng build --configuration production --base-href /neohyperaxes/
# Publish output: dist/app/browser/</code></pre>
            <p class="text-sm text-ink-muted mt-5 leading-relaxed">
              Copy <span translate="no" class="notranslate font-mono text-xs">index.html</span> to <span translate="no" class="notranslate font-mono text-xs">404.html</span> so refreshing routes like <span translate="no" class="notranslate font-mono text-xs">/quiz</span> or <span translate="no" class="notranslate font-mono text-xs">/results?s=...</span> resolves cleanly.
            </p>
          </section>
        </div>
      </ng-template>

      <!-- Slide 3 -->
      <ng-template appDeckSlide="Schema">
        <div class="max-w-[960px] mx-auto px-5 sm:px-6 py-8 sm:py-10">
          <section class="nha-card rounded-2xl p-6 sm:p-9">
            <div class="text-xs font-mono text-ink-faint mb-3">03 / 04</div>
            <h2 class="font-display text-2xl sm:text-3xl font-bold text-ink mb-4">
              Add Questions or Options
            </h2>
            <p class="text-sm text-ink-muted mb-5 leading-relaxed">
              You can extend any question with additional choices without changing existing entries. Keep each question mapped to one axis:
            </p>
            <pre
              translate="no"
              class="notranslate bg-canvas border border-hairline rounded-xl p-5 text-xs font-mono text-ink overflow-x-auto leading-relaxed"
            ><code>{{ '{' }}
  "id": "sov-1",
  "axisId": "sovereignty",
  "tier": 1,
  "prompt": "What is sovereignty?",
  "options": [
    {{ '{' }} "id": "a", "label": "...", "axisValue": -100, "note": "..." {{ '}' }},
    {{ '{' }} "id": "b", "label": "...", "axisValue": -30, "note": "..." {{ '}' }},
    {{ '{' }} "id": "c", "label": "...", "axisValue": 40, "note": "..." {{ '}' }},
    {{ '{' }} "id": "d", "label": "...", "axisValue": 100, "note": "..." {{ '}' }}
  ]
{{ '}' }}</code></pre>
          </section>
        </div>
      </ng-template>

      <!-- Slide 4 -->
      <ng-template appDeckSlide="Checklist">
        <div class="max-w-[960px] mx-auto px-5 sm:px-6 py-8 sm:py-10">
          <section class="nha-card rounded-2xl p-6 sm:p-9">
            <div class="text-xs font-mono text-ink-faint mb-3">04 / 04</div>
            <h2 class="font-display text-2xl sm:text-3xl font-bold text-ink mb-5">
              Contribution Checklist
            </h2>
            <ul class="space-y-3 text-sm sm:text-base text-ink-muted leading-relaxed">
              <li class="flex items-start gap-3">
                <span class="mt-2.5 w-1.5 h-1.5 rounded-full bg-ink shrink-0" aria-hidden="true"></span>
                <span>Frame prompts as <em class="text-ink font-medium">“What is…?”</em> questions rather than agree/disagree statements.</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="mt-2.5 w-1.5 h-1.5 rounded-full bg-ink shrink-0" aria-hidden="true"></span>
                <span>Bind each item to one axis (<span translate="no" class="notranslate font-mono text-xs">axisId</span>) scored from <span translate="no" class="notranslate font-mono text-xs">-100</span> to <span translate="no" class="notranslate font-mono text-xs">+100</span>.</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="mt-2.5 w-1.5 h-1.5 rounded-full bg-ink shrink-0" aria-hidden="true"></span>
                <span>Write clear choices without naming the underlying label.</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="mt-2.5 w-1.5 h-1.5 rounded-full bg-ink shrink-0" aria-hidden="true"></span>
                <span>When adding a Value, bind its conditions directly to specific question and option IDs.</span>
              </li>
            </ul>
            <div class="mt-8 flex flex-wrap gap-3">
              <a
                routerLink="/"
                class="inline-flex items-center gap-2 h-10 px-5 rounded-xl bg-brand text-brand-ink text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                <mat-icon translate="no" class="notranslate text-[18px]! w-[18px]! h-[18px]! leading-[18px]!">home</mat-icon>
                <span>Back to Home</span>
              </a>
              <a
                routerLink="/data"
                class="inline-flex items-center gap-2 h-10 px-5 rounded-xl border border-hairline bg-paper text-ink text-sm font-semibold hover:bg-sand transition-colors"
              >
                <mat-icon translate="no" class="notranslate text-[18px]! w-[18px]! h-[18px]! leading-[18px]!">dataset</mat-icon>
                <span>Data</span>
              </a>
            </div>
          </section>
        </div>
      </ng-template>
    </app-horizontal-deck>
  `,
})
export class GithubPage {
  readonly activeSlide = signal(0);
}
