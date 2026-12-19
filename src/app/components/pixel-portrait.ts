import {ChangeDetectionStrategy, Component, input} from '@angular/core';

@Component({
  selector: 'app-pixel-portrait',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'block h-full',
  },
  template: `
    <div class="retro-shadow flex h-full w-full max-w-[260px] flex-col border-2 border-[#0e1212] bg-[#f2efe6] text-[#0e1212] sm:max-w-none">
      <!-- System 7 striped titlebar -->
      <div class="sys7-titlebar flex h-6 shrink-0 items-center justify-between border-b-2 border-[#0e1212] px-1.5">
        <span class="h-3 w-3 border border-[#0e1212] bg-[#f2efe6]"></span>
        <span class="bg-[#eae6dc] px-2 font-mono text-[10px] font-semibold">{{ title() }}</span>
        <span class="h-3 w-3 border border-[#0e1212] bg-[#f2efe6]"></span>
      </div>

      <!-- Selected portrait frame inside samer.pict -->
      <div class="relative aspect-[3/4] w-full flex-1 overflow-hidden bg-[#0a0f0f] sm:aspect-auto sm:min-h-[260px]">
        @if (imageSrc()) {
          <img
            [src]="imageSrc()"
            [alt]="alt()"
            referrerpolicy="no-referrer"
            class="absolute inset-0 h-full w-full object-cover object-[50%_32%]"
          />
        } @else {
          <div
            role="img"
            [attr.aria-label]="alt()"
            class="pixel-dither-bg flex h-full w-full flex-col items-center justify-center p-4 text-center"
          >
            <div class="border-2 border-[#19a8a0]/70 bg-[#0d1616] px-4 py-3">
              <span class="font-pixel block text-3xl leading-none tracking-wider text-[#f4f1e8]">
                {{ monogram() }}
              </span>
            </div>
            <span class="mt-3 font-mono text-[10px] text-[#7edcd6]">Cloud · DevOps</span>
          </div>
        }
      </div>
    </div>
  `,
})
export class PixelPortrait {
  readonly imageSrc = input<string>('');
  readonly monogram = input<string>('SR');
  readonly alt = input<string>('Portrait of Samer Rayen Ncib');
  readonly title = input<string>('samer.pict');
}
