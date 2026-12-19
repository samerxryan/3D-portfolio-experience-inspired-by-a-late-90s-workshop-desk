import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  effect,
  ElementRef,
  inject,
  input,
  OnDestroy,
  output,
  PLATFORM_ID,
  signal,
  viewChild,
} from '@angular/core';
import {isPlatformBrowser} from '@angular/common';
import type {WorkshopSceneController} from '../three/workshop-scene';
import type {CrtDisplayState} from '../three/workshop-textures';

export interface RolodexState {
  cardTitle: string;
  value: string;
  heading: string;
}

@Component({
  selector: 'app-desk-canvas',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="relative h-full w-full overflow-hidden bg-[#1b120b]">
      @if (showFallback()) {
        <img
          [src]="fallbackImage()"
          alt="Late-90s workshop desk with beige Macintosh computer, cutting mat, floppy disks, and retro hardware"
          referrerpolicy="no-referrer"
          class="h-full w-full object-cover object-center"
        />
      } @else {
        <div #mount class="h-full w-full"></div>
      }

      <!-- Classic floating speech bubble overlay on the Work floppy view (matching reference screenshot!) -->
      @if (showDiskBubble() && bubbleLabel()) {
        <div
          class="pointer-events-none absolute top-14 left-1/2 -translate-x-1/2"
        >
          <div
            class="retro-shadow relative border-2 border-[#0e1212] bg-[#f2efe6] px-4 py-1.5 text-center"
          >
            <span class="font-pixel text-base text-[#0e1212]">{{ bubbleLabel() }}</span>
            <span
              aria-hidden="true"
              class="absolute -bottom-2.5 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-r-2 border-b-2 border-[#0e1212] bg-[#f2efe6]"
            ></span>
          </div>
        </div>
      }
    </div>
  `,
})
export class DeskCanvas implements OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly mountRef = viewChild<ElementRef<HTMLDivElement>>('mount');

  readonly scrollProgress = input<number>(0);
  readonly staticMode = input<boolean>(false);
  readonly lampEnabled = input<boolean>(true);
  readonly reducedMotion = input<boolean>(false);
  readonly posterImage = input<string>('/images/poster-workshop.jpg');
  readonly fallbackImage = input<string>('/images/desk-fallback.jpg');
  readonly crtState = input<CrtDisplayState | null>(null);
  readonly activeDiskId = input<string | null>('erp-cicd');
  readonly rolodexState = input<RolodexState | null>(null);
  readonly showDiskBubble = input<boolean>(false);
  readonly bubbleLabel = input<string>('');

  readonly diskSelected = output<string>();

  readonly webglFailed = signal(false);
  readonly showFallback = signal(true);

  private controller: WorkshopSceneController | null = null;
  private initPending = false;
  private destroyed = false;

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) return;
      this.syncMode();
    });

    effect(() => {
      const progress = this.scrollProgress();
      this.controller?.setScrollProgress(progress);
    });

    effect(() => {
      const reduced = this.reducedMotion();
      this.controller?.setReducedMotion(reduced);
    });

    effect(() => {
      const enabled = this.lampEnabled();
      this.controller?.setLampEnabled(enabled);
    });

    effect(() => {
      const crt = this.crtState();
      const diskId = this.activeDiskId();
      if (crt && this.controller) {
        this.controller.setCrtState(crt, diskId);
      }
    });

    effect(() => {
      const rx = this.rolodexState();
      if (rx && this.controller) {
        this.controller.setRolodexCard(rx.cardTitle, rx.value, rx.heading);
      }
    });

    effect(() => {
      const isStatic = this.staticMode();
      if (!isPlatformBrowser(this.platformId)) return;
      if (isStatic || this.webglFailed()) {
        this.teardown();
        this.showFallback.set(true);
      } else {
        this.showFallback.set(false);
        queueMicrotask(() => {
          void this.initScene();
        });
      }
    });
  }

  private syncMode(): void {
    if (this.staticMode() || this.webglFailed()) {
      this.showFallback.set(true);
      return;
    }
    this.showFallback.set(false);
    queueMicrotask(() => {
      void this.initScene();
    });
  }

  private async initScene(): Promise<void> {
    if (this.controller || this.initPending || this.showFallback() || this.destroyed) return;
    const host = this.mountRef()?.nativeElement;
    if (!host) return;

    this.initPending = true;
    try {
      const {WorkshopSceneController: Controller} = await import('../three/workshop-scene');
      if (this.destroyed || this.staticMode() || this.webglFailed()) return;
      const currentHost = this.mountRef()?.nativeElement;
      if (!currentHost) return;

      this.controller = new Controller(currentHost, this.posterImage(), {
        onDiskSelect: (id) => this.diskSelected.emit(id),
        onContextLost: () => {
          this.webglFailed.set(true);
          this.teardown();
          this.showFallback.set(true);
        },
      });
      this.controller.setScrollProgress(this.scrollProgress());
      this.controller.setReducedMotion(this.reducedMotion());
      this.controller.setLampEnabled(this.lampEnabled());
      const crt = this.crtState();
      if (crt) {
        this.controller.setCrtState(crt, this.activeDiskId());
      }
      const rx = this.rolodexState();
      if (rx) {
        this.controller.setRolodexCard(rx.cardTitle, rx.value, rx.heading);
      }
    } catch {
      this.webglFailed.set(true);
      this.showFallback.set(true);
    } finally {
      this.initPending = false;
    }
  }

  private teardown(): void {
    if (this.controller) {
      this.controller.dispose();
      this.controller = null;
    }
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.teardown();
  }
}
