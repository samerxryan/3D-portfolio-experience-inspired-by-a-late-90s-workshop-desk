import {ChangeDetectionStrategy, Component, input, output, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {NavItem} from '../data/portfolio.config';

@Component({
  selector: 'app-workshop-header',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header
      class="fixed inset-x-0 top-0 z-40 h-12 border-b-2 border-[#0e1212] bg-[#eae6dc] text-[#111515]"
    >
      <div
        class="flex h-full items-center justify-between gap-4 px-3 sm:px-5"
      >
        <!-- Left: Boxed [SG] monogram + brand name + nav links -->
        <div class="flex min-w-0 items-center gap-6 lg:gap-8">
          <a
            href="#hero"
            (click)="onNav($event, 'hero')"
            class="flex shrink-0 items-center gap-2 whitespace-nowrap text-[#0e1212] transition-opacity hover:opacity-80"
          >
            <span
              class="font-pixel inline-flex h-6 w-6 items-center justify-center border border-[#0e1212] bg-[#f4f1e8] text-[10px] leading-none"
            >
              {{ monogram() }}
            </span>
            <span class="font-pixel text-xs tracking-tight sm:text-[13px]">
              {{ brandName() }}
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            class="hidden items-center gap-5 md:flex lg:gap-7"
          >
            @for (item of navItems(); track item.id) {
              <a
                [href]="item.href"
                (click)="onNav($event, item.id)"
                class="font-pixel relative whitespace-nowrap shrink-0 py-0.5 text-[11px] transition-colors"
                [class]="
                  activeSection() === item.id
                    ? 'text-[#0e1212] underline decoration-[#0b7a75] decoration-2 underline-offset-4'
                    : 'text-[#252929] hover:text-[#0b7a75]'
                "
              >
                {{ item.label }}
              </a>
            }
          </nav>
        </div>

        <!-- Right: Resume link, Sound toggle button, Explore desk teal button -->
        <div class="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            (click)="resumeClicked.emit()"
            class="font-pixel hidden whitespace-nowrap shrink-0 text-[11px] text-[#0e1212] underline decoration-[#0b7a75] decoration-2 underline-offset-4 transition-colors hover:text-[#0b7a75] sm:inline-flex"
          >
            {{ resumeLabel() }}
          </button>

          <button
            type="button"
            (click)="soundToggled.emit()"
            [attr.aria-label]="soundEnabled() ? 'Mute sound effects' : 'Enable sound effects'"
            [attr.aria-pressed]="soundEnabled()"
            class="hidden h-7 w-7 items-center justify-center border-2 border-[#0e1212] bg-[#f4f1e8] text-[#0e1212] transition-colors hover:bg-[#ffffff] sm:inline-flex"
          >
            <mat-icon class="!h-4 !w-4 !text-[15px]">
              {{ soundEnabled() ? 'volume_up' : 'volume_off' }}
            </mat-icon>
          </button>

          <button
            type="button"
            (click)="exploreClicked.emit()"
            class="font-pixel retro-shadow-light inline-flex h-7 items-center gap-1 whitespace-nowrap shrink-0 border-2 border-[#0e1212] bg-[#0b7a75] px-3 text-[10px] text-[#f4f1e8] transition-colors hover:bg-[#0e918b] sm:px-3.5 sm:text-[11px]"
          >
            <span>{{ exploreLabel() }}</span>
            <span aria-hidden="true">→</span>
          </button>

          <button
            type="button"
            (click)="mobileOpen.set(!mobileOpen())"
            [attr.aria-expanded]="mobileOpen()"
            aria-label="Toggle navigation menu"
            class="inline-flex h-8 w-8 items-center justify-center border-2 border-[#0e1212] bg-[#f4f1e8] text-[#0e1212] md:hidden"
          >
            <mat-icon class="!h-4 !w-4 !text-[18px]">
              {{ mobileOpen() ? 'close' : 'menu' }}
            </mat-icon>
          </button>
        </div>
      </div>

      @if (mobileOpen()) {
        <nav
          aria-label="Mobile navigation"
          class="border-b-2 border-[#0e1212] bg-[#eae6dc] px-4 py-3 md:hidden"
        >
          <div class="flex flex-col gap-1">
            @for (item of navItems(); track item.id) {
              <a
                [href]="item.href"
                (click)="onMobileNav($event, item.id)"
                class="font-pixel flex min-h-[42px] items-center justify-between border border-transparent px-3 text-xs text-[#111515]"
                [class]="
                  activeSection() === item.id
                    ? 'border-[#0e1212] bg-[#0b7a75] text-[#f4f1e8]'
                    : 'hover:bg-black/5'
                "
              >
                <span>{{ item.label }}</span>
                <span aria-hidden="true">→</span>
              </a>
            }
            <button
              type="button"
              (click)="onMobileResume()"
              class="font-pixel mt-2 flex min-h-[42px] w-full items-center justify-center border-2 border-[#0e1212] bg-[#f4f1e8] text-xs text-[#111515]"
            >
              {{ resumeLabel() }}
            </button>
          </div>
        </nav>
      }
    </header>
  `,
})
export class WorkshopHeader {
  readonly monogram = input<string>('SG');
  readonly brandName = input.required<string>();
  readonly navItems = input.required<NavItem[]>();
  readonly resumeLabel = input<string>('Resume');
  readonly exploreLabel = input<string>('Explore desk');
  readonly activeSection = input<string>('hero');
  readonly soundEnabled = input<boolean>(true);

  readonly navigateTo = output<string>();
  readonly resumeClicked = output<void>();
  readonly exploreClicked = output<void>();
  readonly soundToggled = output<void>();

  readonly mobileOpen = signal(false);

  onNav(event: Event, id: string): void {
    event.preventDefault();
    this.navigateTo.emit(id);
  }

  onMobileNav(event: Event, id: string): void {
    event.preventDefault();
    this.mobileOpen.set(false);
    this.navigateTo.emit(id);
  }

  onMobileResume(): void {
    this.mobileOpen.set(false);
    this.resumeClicked.emit();
  }
}
