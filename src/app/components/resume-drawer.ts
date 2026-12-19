import {ChangeDetectionStrategy, Component, input, output} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {PORTFOLIO_CONFIG} from '../data/portfolio.config';

@Component({
  selector: 'app-resume-drawer',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(window:keydown.escape)': 'closed.emit()',
  },
  template: `
    @if (openMode(); as mode) {
      <div
        role="dialog"
        aria-modal="true"
        tabindex="-1"
        [attr.aria-label]="mode === 'resume' ? 'Resume summary' : 'Replaceable asset manifest'"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 sm:p-6"
        (click)="onBackdrop($event)"
        (keydown.escape)="closed.emit()"
      >
        <div
          class="retro-card retro-shadow max-h-[88vh] w-full max-w-2xl overflow-y-auto"
        >
          <div
            class="sys7-titlebar sticky top-0 flex h-9 items-center justify-between border-b-2 border-[#0e1212] px-3"
          >
            <span class="bg-[#eae6dc] px-2 font-pixel text-xs text-[#0e1212]">
              {{ mode === 'resume' ? 'CV_Samer_Rayen_Ncib.pdf' : 'asset_slots.txt' }}
            </span>
            <button
              type="button"
              (click)="closed.emit()"
              aria-label="Close panel"
              class="inline-flex h-6 w-6 items-center justify-center border border-[#0e1212] bg-[#f2efe6] text-[#0e1212] hover:bg-[#0e1212] hover:text-[#f2efe6]"
            >
              <mat-icon class="!h-4 !w-4 !text-[16px]">close</mat-icon>
            </button>
          </div>

          <div class="p-6">
            @if (mode === 'resume') {
              <p class="font-pixel text-lg text-[#0e1212]">{{ config.brand.name }}</p>
              <p class="mt-1 text-xs font-medium text-[#0b7a75]">
                {{ config.brand.availability }}
              </p>
              <p class="mt-2 text-xs text-[#3a3d42]">
                samerrayenncib@gmail.com · +216 24 920 561 · Tunis, Tunisia
              </p>

              <div class="mt-5 flex flex-wrap gap-3">
                <a
                  [href]="config.brand.cvUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="retro-shadow-light inline-flex items-center gap-2 border-2 border-[#0e1212] bg-[#0b7a75] px-4 py-2 font-mono text-xs font-semibold text-[#f4f1e8] hover:bg-[#0e938d]"
                >
                  <mat-icon class="!h-4 !w-4 !text-[16px]">download</mat-icon>
                  <span>Open / Download CV PDF</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/samer-rayen-ncib-984b9b278"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="retro-shadow-light inline-flex items-center gap-2 border-2 border-[#0e1212] bg-[#eae6dc] px-4 py-2 font-mono text-xs font-semibold text-[#0e1212] hover:bg-[#ffffff]"
                >
                  <mat-icon class="!h-4 !w-4 !text-[16px]">open_in_new</mat-icon>
                  <span>LinkedIn</span>
                </a>
              </div>

              <div class="mt-6 border-t border-[#0e1212]/15 pt-5">
                <h3 class="font-pixel text-xs text-[#0e1212]">Experience</h3>
                <div class="mt-2 divide-y divide-[#0e1212]/10">
                  @for (row of config.experience.rows; track row.company) {
                    <div class="py-2.5">
                      <div class="flex flex-wrap items-baseline justify-between gap-2">
                        <span class="text-xs font-semibold text-[#0e1212]">{{ row.company }}</span>
                        <span class="font-mono-tabular text-[11px] text-[#5c5952]">{{ row.dates }}</span>
                      </div>
                      <p class="text-[11px] font-medium text-[#0b7a75]">{{ row.role }} · {{ row.location }}</p>
                      @if (row.description) {
                        <p class="mt-1 text-[11px] leading-relaxed text-[#3a3d42]">{{ row.description }}</p>
                      }
                    </div>
                  }
                </div>
              </div>

              <div class="mt-5 border-t border-[#0e1212]/15 pt-5">
                <h3 class="font-pixel text-xs text-[#0e1212]">Education</h3>
                <div class="mt-2 divide-y divide-[#0e1212]/10">
                  @for (edu of config.about.education; track edu.school + edu.period) {
                    <div class="py-2.5">
                      <div class="flex flex-wrap items-baseline justify-between gap-2">
                        <span class="text-xs font-semibold text-[#0e1212]">{{ edu.school }}</span>
                        <span class="font-mono-tabular text-[11px] text-[#5c5952]">{{ edu.period }}</span>
                      </div>
                      <p class="text-[11px] text-[#252929]">{{ edu.degree }} · {{ edu.detail }}</p>
                    </div>
                  }
                </div>
              </div>

              <div class="mt-5 border-t border-[#0e1212]/15 pt-5">
                <h3 class="font-pixel text-xs text-[#0e1212]">Certifications &amp; Languages</h3>
                <ul class="mt-2 space-y-1.5 text-[11px] leading-relaxed text-[#252929]">
                  @for (cert of config.about.certifications; track cert) {
                    <li>• {{ cert }}</li>
                  }
                </ul>
                <p class="mt-3 text-[11px] font-semibold text-[#0b7a75]">
                  {{ config.about.languages }}
                </p>
              </div>
            } @else {
              <p class="text-sm leading-relaxed text-[#2d3035]">
                Every 3D model family and raster showcase image maps to a stable slot so you can drop in exported GLB files or custom screenshots without rewriting layout code.
              </p>
              <div class="mt-5 divide-y divide-[#0e1212]/10 border-t border-b border-[#0e1212]/10">
                @for (asset of config.assetSlots; track asset.slot) {
                  <div class="py-3">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <span class="font-mono-tabular text-xs font-semibold text-[#0e1212]">
                        {{ asset.slot }}
                      </span>
                      <span class="text-xs text-[#0b7a75]">
                        {{ asset.type }} · {{ asset.status }}
                      </span>
                    </div>
                    <p class="mt-1 text-xs leading-relaxed text-[#45484d]">{{ asset.notes }}</p>
                  </div>
                }
              </div>
            }
          </div>
        </div>
      </div>
    }
  `,
})
export class ResumeDrawer {
  readonly openMode = input<'resume' | 'assets' | null>(null);
  readonly closed = output<void>();
  readonly config = PORTFOLIO_CONFIG;

  onBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closed.emit();
    }
  }
}
