import {ChangeDetectionStrategy, Component, input, output} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {ProjectItem} from '../data/portfolio.config';
import {ProjectPreview} from './project-preview';

@Component({
  selector: 'app-case-study-modal',
  imports: [MatIconModule, ProjectPreview],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(window:keydown.escape)': 'closed.emit()',
  },
  template: `
    @if (project(); as item) {
      <div
        role="dialog"
        aria-modal="true"
        tabindex="-1"
        [attr.aria-labelledby]="'case-study-title-' + item.id"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 sm:p-6"
        (click)="onBackdrop($event)"
        (keydown.escape)="closed.emit()"
      >
        <div
          class="retro-card retro-shadow relative max-h-[90vh] w-full max-w-3xl overflow-y-auto bg-[#f2efe6] text-[#111515]"
        >
          <div
            class="sticky top-0 z-10 flex items-center justify-between border-b-2 border-[#0e1212] bg-[#eae6dc] px-6 py-4"
          >
            <div class="flex min-w-0 items-center gap-2 text-xs font-medium text-[#3a3d42]">
              <span>{{ item.category }}</span>
              <span aria-hidden="true">·</span>
              <span class="truncate">{{ item.role }}</span>
            </div>
            <button
              type="button"
              (click)="closed.emit()"
              aria-label="Close case study"
              class="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#0e1212] bg-[#f2efe6] text-[#0e1212] transition-colors hover:bg-[#0e1212] hover:text-[#f2efe6]"
            >
              <mat-icon class="!h-5 !w-5 !text-[20px]">close</mat-icon>
            </button>
          </div>

          <div class="bg-[#f2efe6] p-6 sm:p-8">
            <div class="mb-6 overflow-hidden border border-[#0e1212] bg-[#0c1213]">
              <app-project-preview
                [projectId]="item.id"
                [alt]="item.title + ' architecture diagram'"
              />
            </div>

            <h2
              [id]="'case-study-title-' + item.id"
              class="font-pixel text-2xl leading-tight text-[#1a1d21] sm:text-3xl"
            >
              {{ item.title }}
            </h2>
            <p class="mt-2 text-base font-medium text-[#2a6f6a]">
              {{ item.tagline }}
            </p>
            <p class="mt-4 max-w-[65ch] text-[15px] leading-relaxed text-[#2d3035]">
              {{ item.summary }}
            </p>

            <div class="mt-6 border-t border-[#1a1d21]/12 pt-6">
              <h3 class="text-sm font-semibold text-[#1a1d21]">Key Details</h3>
              <ul class="mt-3 space-y-2.5 text-[15px] leading-relaxed text-[#2d3035]">
                @for (point of item.highlights; track point) {
                  <li class="flex items-start gap-2.5">
                    <mat-icon class="!mt-1 !h-4 !w-4 shrink-0 !text-[16px] text-[#d96f32]">
                      arrow_right
                    </mat-icon>
                    <span>{{ point }}</span>
                  </li>
                }
              </ul>
            </div>

            <div class="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#1a1d21]/12 pt-5 text-xs text-[#4a4843]">
              <span class="font-semibold text-[#1a1d21]">Stack:</span>
              @for (tech of item.stack; track tech; let last = $last) {
                <span>{{ tech }}</span>
                @if (!last) {
                  <span aria-hidden="true">·</span>
                }
              }
            </div>

            <div class="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                (click)="loadOnCrt.emit(item)"
                class="inline-flex items-center gap-2 rounded-md bg-[#1a1d21] px-5 py-2.5 text-sm font-semibold text-[#f2ece1] transition-colors hover:bg-[#2a8f88]"
              >
                <mat-icon class="!h-4 !w-4 !text-[16px]">desktop_mac</mat-icon>
                <span>Load on CRT Desk</span>
              </button>

              <a
                [href]="item.externalUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 rounded-md border border-[#1a1d21]/25 px-5 py-2.5 text-sm font-medium text-[#1a1d21] transition-colors hover:border-[#1a1d21] hover:bg-[#1a1d21]/5"
              >
                <mat-icon class="!h-4 !w-4 !text-[16px]">open_in_new</mat-icon>
                <span>{{ item.externalLabel }}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    }
  `,
})
export class CaseStudyModal {
  readonly project = input<ProjectItem | null>(null);
  readonly closed = output<void>();
  readonly loadOnCrt = output<ProjectItem>();

  onBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closed.emit();
    }
  }
}
