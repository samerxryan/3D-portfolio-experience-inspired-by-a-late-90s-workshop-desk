import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {buildWorkshopDesk, WorkshopBuildResult} from './workshop-models';
import {createCrtCanvasController, CrtDisplayState} from './workshop-textures';

export interface WorkshopSceneCallbacks {
  onDiskSelect?: (diskId: string) => void;
  onContextLost?: () => void;
}

interface CameraKeyframe {
  t: number;
  pos: THREE.Vector3;
  target: THREE.Vector3;
}

const _camTargetPos = new THREE.Vector3();
const _camTargetLook = new THREE.Vector3();
const _camCurrentLook = new THREE.Vector3();
const _pointerNdc = new THREE.Vector2();

// Keyframes carefully matched to the 5 supplied reference stills!
const DESKTOP_KEYFRAMES: CameraKeyframe[] = [
  {
    // Hero (1_41366bf8.png): straight-on Macintosh, Rubik's cube, keyboard, cassette & posters
    t: 0.0,
    pos: new THREE.Vector3(0.0, 1.85, 5.15),
    target: new THREE.Vector3(0.0, 1.15, -0.35),
  },
  {
    // Work (2_d5de0db2.png): tight close-up on the orange floppy caddy & levitating Giftbede disk
    t: 0.24,
    pos: new THREE.Vector3(0.75, 1.55, 2.55),
    target: new THREE.Vector3(2.02, 0.72, -0.35),
  },
  {
    // About (3_be9faf9a.png): elevated top-down 3/4 view over cutting mat, keyboard & SD cards
    t: 0.5,
    pos: new THREE.Vector3(0.65, 3.65, 3.05),
    target: new THREE.Vector3(0.55, 0.15, 0.35),
  },
  {
    // Experience (4_5db7886d.png): steady angled view of mat, keyboard & Mac edge
    t: 0.72,
    pos: new THREE.Vector3(0.85, 3.35, 3.25),
    target: new THREE.Vector3(0.45, 0.25, 0.25),
  },
  {
    // Contact (5_50e3f596.png): close hero angle on the 3D desktop Rolodex card!
    t: 1.0,
    pos: new THREE.Vector3(1.65, 1.38, 3.45),
    target: new THREE.Vector3(2.32, 0.52, 1.35),
  },
];

function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') ?? probe.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export class WorkshopSceneController {
  private readonly container: HTMLElement;
  private readonly callbacks: WorkshopSceneCallbacks;
  private readonly isSoftwareGl: boolean;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private pmrem: THREE.PMREMGenerator;
  private envTarget: THREE.WebGLRenderTarget;
  private build: WorkshopBuildResult;
  private crtController: ReturnType<typeof createCrtCanvasController>;
  private raycaster = new THREE.Raycaster();
  private lampLight: THREE.SpotLight;
  private keyLight: THREE.DirectionalLight;

  private scrollProgress = 0;
  private targetScrollProgress = 0;
  private pointerX = 0;
  private pointerY = 0;
  private hoveredDiskId: string | null = null;
  private activeDiskId: string | null = 'erp-cicd';
  private reducedMotion = false;
  private disposed = false;
  private frameId = 0;
  private lastTimestamp = 0;
  private lastRaycastMs = 0;
  private resizeObserver: ResizeObserver;

  private readonly onPointerMoveBound: (e: PointerEvent) => void;
  private readonly onPointerDownBound: (e: PointerEvent) => void;
  private readonly onContextLostBound: (e: Event) => void;

  constructor(
    container: HTMLElement,
    posterImageUrl: string,
    callbacks: WorkshopSceneCallbacks = {},
  ) {
    this.container = container;
    this.callbacks = callbacks;
    this.isSoftwareGl = detectSoftwareWebGL();
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x1f140d);
    this.scene.fog = new THREE.FogExp2(0x1a110b, 0.048);

    const width = Math.max(1, container.clientWidth || 600);
    const height = Math.max(1, container.clientHeight || 800);

    this.camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 40);
    this.camera.position.copy(DESKTOP_KEYFRAMES[0].pos);
    _camCurrentLook.copy(DESKTOP_KEYFRAMES[0].target);
    this.camera.lookAt(_camCurrentLook);

    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl,
      powerPreference: 'high-performance',
      alpha: false,
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;
    this.renderer.setPixelRatio(this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(width, height);
    this.renderer.shadowMap.enabled = !this.isSoftwareGl;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    this.renderer.domElement.setAttribute('aria-hidden', 'true');

    container.appendChild(this.renderer.domElement);

    this.pmrem = new THREE.PMREMGenerator(this.renderer);
    this.envTarget = this.pmrem.fromScene(new RoomEnvironment(), 0.04);
    this.scene.environment = this.envTarget.texture;
    this.scene.environmentIntensity = 0.55;

    const maxAniso = this.renderer.capabilities.getMaxAnisotropy();
    this.crtController = createCrtCanvasController(maxAniso);
    this.build = buildWorkshopDesk(maxAniso, this.crtController.texture, posterImageUrl);
    this.scene.add(this.build.root);

    // Warm workshop key + cool subtle bounce + rim
    const hemi = new THREE.HemisphereLight(0xf6ecd8, 0x3b2619, 0.85);
    this.scene.add(hemi);

    this.keyLight = new THREE.DirectionalLight(0xffe6c4, 1.9);
    this.keyLight.position.set(-3.2, 6.2, 4.8);
    this.keyLight.castShadow = !this.isSoftwareGl;
    this.keyLight.shadow.mapSize.set(1024, 1024);
    this.keyLight.shadow.camera.near = 1;
    this.keyLight.shadow.camera.far = 18;
    this.keyLight.shadow.camera.left = -4.5;
    this.keyLight.shadow.camera.right = 4.5;
    this.keyLight.shadow.camera.top = 4.5;
    this.keyLight.shadow.camera.bottom = -4.5;
    this.keyLight.shadow.bias = -0.0005;
    this.scene.add(this.keyLight);

    this.lampLight = new THREE.SpotLight(0xffcb8c, 16, 12, Math.PI / 2.8, 0.65, 1.6);
    this.lampLight.position.set(1.6, 3.8, 2.2);
    this.lampLight.target = this.build.lampSpotTarget;
    this.scene.add(this.lampLight);

    const crtGlow = new THREE.PointLight(0x1cb2aa, 1.35, 3.8, 2);
    crtGlow.position.set(0, 1.25, 0.65);
    this.scene.add(crtGlow);

    this.raycaster.layers.set(1);

    if (!this.isSoftwareGl) {
      this.renderer.compile(this.scene, this.camera);
    }

    this.onPointerMoveBound = this.handlePointerMove.bind(this);
    this.onPointerDownBound = this.handlePointerDown.bind(this);
    this.onContextLostBound = (e: Event) => {
      e.preventDefault();
      this.callbacks.onContextLost?.();
    };

    window.addEventListener('pointermove', this.onPointerMoveBound, {passive: true});
    this.renderer.domElement.addEventListener('pointerdown', this.onPointerDownBound);
    this.renderer.domElement.addEventListener('webglcontextlost', this.onContextLostBound);

    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(container);

    this.updateCameraTargets();
    this.camera.position.copy(_camTargetPos);
    _camCurrentLook.copy(_camTargetLook);
    this.camera.lookAt(_camCurrentLook);

    this.lastTimestamp = performance.now();
    this.tick(this.lastTimestamp);
  }

  public setScrollProgress(progress: number): void {
    this.targetScrollProgress = THREE.MathUtils.clamp(progress, 0, 1);
  }

  public setReducedMotion(reduced: boolean): void {
    this.reducedMotion = reduced;
  }

  public setCrtState(state: CrtDisplayState, activeDiskId?: string | null): void {
    this.crtController.draw(state);
    if (activeDiskId !== undefined) {
      this.activeDiskId = activeDiskId;
    }
  }

  public setLampEnabled(enabled: boolean): void {
    this.lampLight.intensity = enabled ? 16 : 2;
    this.keyLight.intensity = enabled ? 1.9 : 0.85;
    this.build.lampBulbMaterial.emissiveIntensity = enabled ? 1.6 : 0.1;
  }

  public setRolodexCard(cardTitle: string, value: string, heading: string): void {
    this.build.updateRolodexCard(cardTitle, value, heading);
  }

  private handleResize(): void {
    if (this.disposed) return;
    const width = Math.max(1, this.container.clientWidth || 600);
    const height = Math.max(1, this.container.clientHeight || 800);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
  }

  private handlePointerMove(e: PointerEvent): void {
    if (this.disposed) return;
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointerX = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
    this.pointerY = -(e.clientY / Math.max(1, window.innerHeight)) * 2 + 1;

    const now = performance.now();
    if (now - this.lastRaycastMs < 90) return;
    this.lastRaycastMs = now;

    if (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    ) {
      this.hoveredDiskId = null;
      return;
    }

    _pointerNdc.set(
      ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1,
      -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1,
    );
    this.raycaster.setFromCamera(_pointerNdc, this.camera);
    const hits = this.raycaster.intersectObjects(this.build.root.children, true);
    let foundDisk: string | null = null;
    for (const hit of hits) {
      if (hit.object.userData['diskId']) {
        foundDisk = String(hit.object.userData['diskId']);
        break;
      }
    }
    this.hoveredDiskId = foundDisk;
    this.renderer.domElement.style.cursor = foundDisk ? 'pointer' : 'default';
  }

  private handlePointerDown(e: PointerEvent): void {
    if (this.disposed) return;
    const rect = this.renderer.domElement.getBoundingClientRect();
    _pointerNdc.set(
      ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1,
      -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1,
    );
    this.raycaster.setFromCamera(_pointerNdc, this.camera);
    const hits = this.raycaster.intersectObjects(this.build.root.children, true);
    for (const hit of hits) {
      if (hit.object.userData['diskId']) {
        this.callbacks.onDiskSelect?.(String(hit.object.userData['diskId']));
        return;
      }
    }
  }

  private updateCameraTargets(): void {
    const frames = DESKTOP_KEYFRAMES;
    const t = this.scrollProgress;

    let a = frames[0];
    let b = frames[frames.length - 1];
    for (let i = 0; i < frames.length - 1; i++) {
      if (t >= frames[i].t && t <= frames[i + 1].t) {
        a = frames[i];
        b = frames[i + 1];
        break;
      }
    }
    const span = Math.max(0.0001, b.t - a.t);
    const localT = THREE.MathUtils.smoothstep(THREE.MathUtils.clamp((t - a.t) / span, 0, 1), 0, 1);

    _camTargetPos.lerpVectors(a.pos, b.pos, localT);
    _camTargetLook.lerpVectors(a.target, b.target, localT);

    if (!this.reducedMotion) {
      _camTargetPos.x += this.pointerX * 0.14;
      _camTargetPos.y += this.pointerY * 0.08;
    }
  }

  private afterDraw(cb: () => void): void {
    const gl = this.renderer.getContext() as WebGL2RenderingContext;
    if (typeof gl.fenceSync !== 'function') {
      this.frameId = window.setTimeout(cb, 80);
      return;
    }
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (this.disposed) {
        if (sync) gl.deleteSync(sync);
        return;
      }
      const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (state === gl.UNSIGNALED) {
        this.frameId = window.setTimeout(poll, 6);
      } else {
        if (sync) gl.deleteSync(sync);
        this.frameId = window.setTimeout(cb, 80);
      }
    };
    this.frameId = window.setTimeout(poll, 6);
  }

  private tick(now: number): void {
    if (this.disposed) return;
    const dt = Math.min(0.06, Math.max(0.001, (now - this.lastTimestamp) / 1000));
    this.lastTimestamp = now;

    const dampLambda = this.reducedMotion ? 30 : 5.4;
    this.scrollProgress = THREE.MathUtils.damp(
      this.scrollProgress,
      this.targetScrollProgress,
      dampLambda,
      dt,
    );

    this.updateCameraTargets();

    this.camera.position.x = THREE.MathUtils.damp(this.camera.position.x, _camTargetPos.x, dampLambda, dt);
    this.camera.position.y = THREE.MathUtils.damp(this.camera.position.y, _camTargetPos.y, dampLambda, dt);
    this.camera.position.z = THREE.MathUtils.damp(this.camera.position.z, _camTargetPos.z, dampLambda, dt);

    _camCurrentLook.x = THREE.MathUtils.damp(_camCurrentLook.x, _camTargetLook.x, dampLambda, dt);
    _camCurrentLook.y = THREE.MathUtils.damp(_camCurrentLook.y, _camTargetLook.y, dampLambda, dt);
    _camCurrentLook.z = THREE.MathUtils.damp(_camCurrentLook.z, _camTargetLook.z, dampLambda, dt);
    this.camera.lookAt(_camCurrentLook);

    // Levitate active floppy disk gracefully out of the orange caddy!
    for (const handle of this.build.diskHandles) {
      const isSelected = this.activeDiskId === handle.id;
      const isHovered = this.hoveredDiskId === handle.id;
      const bob = isSelected && !this.reducedMotion ? Math.sin(now * 0.0024) * 0.04 : 0;
      const targetRise = (isSelected ? 0.62 : isHovered ? 0.22 : 0) + bob;
      handle.hoverOffset = THREE.MathUtils.damp(handle.hoverOffset, targetRise, 8, dt);
      handle.group.position.y = handle.basePosition.y + handle.hoverOffset;
      handle.group.rotation.z = THREE.MathUtils.damp(
        handle.group.rotation.z,
        isSelected ? -0.14 : 0,
        8,
        dt,
      );
    }

    this.renderer.render(this.scene, this.camera);

    if (this.isSoftwareGl) {
      this.afterDraw(() => this.tick(performance.now()));
    } else {
      this.frameId = requestAnimationFrame((ts) => this.tick(ts));
    }
  }

  public dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.frameId);
    window.clearTimeout(this.frameId);
    this.resizeObserver.disconnect();
    window.removeEventListener('pointermove', this.onPointerMoveBound);
    this.renderer.domElement.removeEventListener('pointerdown', this.onPointerDownBound);
    this.renderer.domElement.removeEventListener('webglcontextlost', this.onContextLostBound);

    this.build.disposables.geometries.forEach((g) => g.dispose());
    this.build.disposables.materials.forEach((m) => m.dispose());
    this.build.disposables.textures.forEach((t) => t.dispose());
    this.envTarget.dispose();
    this.pmrem.dispose();
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
