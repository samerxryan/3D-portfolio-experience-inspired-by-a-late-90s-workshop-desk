import {ChangeDetectionStrategy, Component, input, output} from '@angular/core';
import {SkillItem} from '../data/portfolio.config';
import {SkillLogo} from './skill-logo';

@Component({
  selector: 'app-stack-app-window',
  imports: [SkillLogo],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="retro-shadow w-full max-w-[232px] border-2 border-[#0e1212] bg-[#f2efe6] text-[#0e1212]">
      <!-- System 7 striped titlebar -->
      <div class="sys7-titlebar flex h-6 items-center justify-between border-b-2 border-[#0e1212] px-1.5">
        <span class="h-3 w-3 border border-[#0e1212] bg-[#f2efe6]"></span>
        <span class="bg-[#eae6dc] px-2 font-mono text-[10px] font-semibold">stack.app</span>
        <span class="h-3 w-3 border border-[#0e1212] bg-[#f2efe6]"></span>
      </div>

      <!-- Dark display viewport featuring selected tool logo -->
      <button
        type="button"
        (click)="cycleRequested.emit()"
        [attr.aria-label]="'Cycle active skill icon, currently ' + activeSkill().label"
        class="pixel-dither-bg flex h-[176px] w-full cursor-pointer flex-col items-center justify-center bg-[#060909] p-4 transition-opacity hover:opacity-95"
      >
        <div class="border border-[#19a8a0]/45 bg-[#0a1414]/90 p-5">
          <app-skill-logo
            [skillId]="activeSkill().id"
            [active]="true"
            [size]="72"
          />
        </div>
        <span class="mt-2.5 font-mono text-[10px] text-[#7edcd6]">
          {{ activeSkill().category }}
        </span>
      </button>

      <!-- Footer row -->
      <div class="flex items-center justify-between border-t-2 border-[#0e1212] bg-[#f2efe6] px-2.5 py-1.5 text-[11px]">
        <span class="font-semibold text-[#0e1212]">{{ activeSkill().label }}</span>
        <button
          type="button"
          (click)="cycleRequested.emit()"
          class="text-[#595650] hover:text-[#0b7a75]"
        >
          Click ›
        </button>
      </div>
    </div>
  `,
})
export class StackAppWindow {
  readonly activeSkill = input.required<SkillItem>();
  readonly reducedMotion = input<boolean>(false);
  readonly cycleRequested = output<void>();
}
