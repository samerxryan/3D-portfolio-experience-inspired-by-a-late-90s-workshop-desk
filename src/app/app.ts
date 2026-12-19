import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  OnDestroy,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import {isPlatformBrowser} from '@angular/common';
import {MatIconModule} from '@angular/material/icon';
import {
  ContactTabId,
  ContactTabItem,
  ExperienceItem,
  PORTFOLIO_CONFIG,
  ProjectItem,
  SkillItem,
} from './data/portfolio.config';
import {DeskCanvas, RolodexState} from './components/desk-canvas';
import {WorkshopHeader} from './components/workshop-header';
import {CaseStudyModal} from './components/case-study-modal';
import {ResumeDrawer} from './components/resume-drawer';
import {StackAppWindow} from './components/stack-app-window';
import {PixelPortrait} from './components/pixel-portrait';
import {SkillLogo} from './components/skill-logo';
import {ProjectPreview} from './components/project-preview';
import {CrtDisplayState} from './three/workshop-textures';

const SECTION_IDS = ['hero', 'work', 'about', 'experience', 'contact'] as const;

const CRT_PRESETS: Record<string, CrtDisplayState> = {
  hero: {
    title: 'WORKSHOP 98',
    subtitle: 'Samer Rayen Ncib · Cloud',
    lines: [],
    accent: '#eae6dc',
  },
  'erp-cicd': {
    title: 'ERP CI/CD',
    subtitle: 'Angular · .NET · Docker',
    lines: ['GitLab CI/CD automation', 'Kubernetes + Terraform IaC', 'Grafana monitoring'],
    accent: '#0b7a75',
  },
  'openstack-cloud': {
    title: 'OPENSTACK',
    subtitle: 'Private Cloud · Dec 2024',
    lines: ['Nova · Neutron · Cinder', 'Swift object storage', 'Heat automation & CLI'],
    accent: '#e05d1a',
  },
  'docker-proxmox': {
    title: 'PROXMOX',
    subtitle: 'Containers · Nov 2024',
    lines: ['Docker & Docker Swarm', 'Kubernetes orchestration', 'Proxmox virtualization'],
    accent: '#2466f6',
  },
  'azure-iac': {
    title: 'AZURE ARM',
    subtitle: 'Microsoft Azure · 2024',
    lines: ['Virtual Machines & Storage', 'ARM Templates IaC', 'Automated provisioning'],
    accent: '#1f5e42',
  },
  'aws-migration': {
    title: 'AWS MIGRATE',
    subtitle: 'EC2 · S3 · RDS · Oct 2024',
    lines: ['On-prem to AWS scenario', 'Compute, storage & DB', 'Cloud readiness design'],
    accent: '#d96b27',
  },
};

@Component({
  selector: 'app-root',
  imports: [
    MatIconModule,
    DeskCanvas,
    WorkshopHeader,
    CaseStudyModal,
    ResumeDrawer,
    StackAppWindow,
    PixelPortrait,
    SkillLogo,
    ProjectPreview,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
})
export class App implements OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  readonly config = PORTFOLIO_CONFIG;

  readonly scrollProgress = signal(0);
  readonly activeSection = signal<string>('hero');
  readonly staticMode = signal(false);
  readonly lampEnabled = signal(true);
  readonly soundEnabled = signal(true);
  readonly reducedMotion = signal(false);
  readonly isDesktop = signal(true);

  readonly activeDiskId = signal<string>('erp-cicd');
  readonly crtState = signal<CrtDisplayState>(CRT_PRESETS['hero']);
  readonly activeSkill = signal<SkillItem>(PORTFOLIO_CONFIG.about.skills[0]);
  readonly activeContactTabId = signal<ContactTabId>('email');

  readonly selectedProject = signal<ProjectItem | null>(null);
  readonly drawerMode = signal<'resume' | 'assets' | null>(null);
  readonly notice = signal<string | null>(null);
  readonly copiedEmail = signal(false);

  readonly activeContactTab = computed<ContactTabItem>(
    () =>
      this.config.contact.tabs.find((t) => t.id === this.activeContactTabId()) ??
      this.config.contact.tabs[0],
  );

  readonly rolodexState = computed<RolodexState>(() => {
    const tab = this.activeContactTab();
    return {
      cardTitle: tab.cardTitle,
      value: tab.value,
      heading: tab.heading,
    };
  });

  readonly activeBubbleLabel = computed(() => {
    const id = this.activeDiskId();
    return this.config.work.projects.find((p) => p.id === id)?.title ?? 'ERP & CI/CD';
  });

  private onScrollBound: (() => void) | null = null;
  private onMotionChangeBound: ((e: MediaQueryListEvent) => void) | null = null;
  private onDesktopChangeBound: ((e: MediaQueryListEvent) => void) | null = null;
  private motionMedia: MediaQueryList | null = null;
  private desktopMedia: MediaQueryList | null = null;
  private noticeTimer = 0;
  private copyTimer = 0;

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) return;

      this.motionMedia = window.matchMedia('(prefers-reduced-motion: reduce)');
      this.reducedMotion.set(this.motionMedia.matches);
      this.onMotionChangeBound = (e: MediaQueryListEvent) => {
        this.reducedMotion.set(e.matches);
      };
      this.motionMedia.addEventListener('change', this.onMotionChangeBound);

      this.desktopMedia = window.matchMedia('(min-width: 1024px)');
      this.isDesktop.set(this.desktopMedia.matches);
      this.onDesktopChangeBound = (e: MediaQueryListEvent) => {
        this.isDesktop.set(e.matches);
      };
      this.desktopMedia.addEventListener('change', this.onDesktopChangeBound);

      this.onScrollBound = () => this.updateScrollState();
      window.addEventListener('scroll', this.onScrollBound, {passive: true});
      window.addEventListener('resize', this.onScrollBound, {passive: true});
      this.updateScrollState();
    });
  }

  private updateScrollState(): void {
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    this.scrollProgress.set(ratio);

    const probeY = window.innerHeight * 0.36;
    let current = 'hero';
    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top <= probeY) {
        current = id;
      }
    }
    this.activeSection.set(current);
  }

  scrollToSection(id: string): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({
      behavior: this.reducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });
  }

  selectSkill(skill: SkillItem): void {
    this.activeSkill.set(skill);
  }

  cycleSkill(): void {
    const list = this.config.about.skills;
    const idx = list.findIndex((s) => s.id === this.activeSkill().id);
    const next = list[(idx + 1) % list.length];
    this.activeSkill.set(next);
  }

  selectContactTab(id: ContactTabId): void {
    this.activeContactTabId.set(id);
  }

  copyContactValue(val: string): void {
    if (!isPlatformBrowser(this.platformId)) return;
    navigator.clipboard?.writeText(val).catch(() => undefined);
    this.copiedEmail.set(true);
    this.showNotice(`Copied ${val} to clipboard.`);
    window.clearTimeout(this.copyTimer);
    this.copyTimer = window.setTimeout(() => this.copiedEmail.set(false), 2000);
  }

  openExperienceCaseStudy(row: ExperienceItem): void {
    if (!row.caseStudyId) return;
    const proj = this.config.work.projects.find((p) => p.id === row.caseStudyId);
    if (proj) {
      this.activeDiskId.set(proj.id);
      this.crtState.set(CRT_PRESETS[proj.id] ?? CRT_PRESETS['erp-cicd']);
      this.selectedProject.set(proj);
    }
  }

  loadProjectOnCrt(project: ProjectItem): void {
    this.activeDiskId.set(project.id);
    this.crtState.set(CRT_PRESETS[project.id] ?? CRT_PRESETS['erp-cicd']);
    this.selectedProject.set(null);
    this.showNotice(`Inserted ${project.title} floppy disk.`);
    this.scrollToSection('hero');
  }

  onDeskDiskSelect(diskId: string): void {
    const proj = this.config.work.projects.find((p) => p.id === diskId);
    if (!proj) return;
    this.activeDiskId.set(proj.id);
    this.crtState.set(CRT_PRESETS[proj.id] ?? CRT_PRESETS['erp-cicd']);
    this.showNotice(`Highlighted ${proj.title} disk.`);
  }

  toggleStaticMode(): void {
    const next = !this.staticMode();
    this.staticMode.set(next);
    this.showNotice(next ? 'Static desk preview enabled.' : 'Live 3D desk enabled.');
  }

  toggleSound(): void {
    const next = !this.soundEnabled();
    this.soundEnabled.set(next);
    this.showNotice(next ? 'Sound effects enabled.' : 'Sound effects muted.');
  }

  private showNotice(message: string): void {
    this.notice.set(message);
    window.clearTimeout(this.noticeTimer);
    this.noticeTimer = window.setTimeout(() => this.notice.set(null), 2600);
  }

  ngOnDestroy(): void {
    if (isPlatformBrowser(this.platformId)) {
      if (this.onScrollBound) {
        window.removeEventListener('scroll', this.onScrollBound);
        window.removeEventListener('resize', this.onScrollBound);
      }
      if (this.motionMedia && this.onMotionChangeBound) {
        this.motionMedia.removeEventListener('change', this.onMotionChangeBound);
      }
      if (this.desktopMedia && this.onDesktopChangeBound) {
        this.desktopMedia.removeEventListener('change', this.onDesktopChangeBound);
      }
      window.clearTimeout(this.noticeTimer);
      window.clearTimeout(this.copyTimer);
    }
  }
}
