import { Component, MutableRefObject, ReactNode, useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

interface DigitalSphereSceneProps {
  pointerRef: MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
  isInView: boolean;
}

class SceneErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export function MobileWireframeCore({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  return (
    <div className="relative flex items-center justify-center w-full h-[260px] sm:h-[340px]">
      <div className="absolute h-44 w-44 rounded-full bg-lime-400/10 blur-3xl pointer-events-none" />
      <svg
        viewBox="0 0 240 240"
        className={`w-56 h-56 sm:w-64 sm:h-64 text-lime-300/75 ${
          reducedMotion ? "" : "animate-[spin_42s_linear_infinite]"
        }`}
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="120"
          cy="120"
          r="94"
          stroke="currentColor"
          strokeWidth="0.75"
          strokeDasharray="4 4"
        />
        <ellipse
          cx="120"
          cy="120"
          rx="94"
          ry="34"
          stroke="currentColor"
          strokeWidth="0.75"
        />
        <ellipse
          cx="120"
          cy="120"
          rx="34"
          ry="94"
          stroke="currentColor"
          strokeWidth="0.75"
        />
        <ellipse
          cx="120"
          cy="120"
          rx="74"
          ry="74"
          stroke="currentColor"
          strokeOpacity="0.4"
          strokeWidth="0.75"
          transform="rotate(45 120 120)"
        />
        <polygon
          points="120,66 166,120 120,174 74,120"
          stroke="#bef264"
          strokeWidth="1"
          fill="rgba(163, 230, 53, 0.06)"
        />
        <circle cx="120" cy="120" r="14" fill="#bef264" fillOpacity="0.8" />
      </svg>
    </div>
  );
}

function detectSoftwareGl(): boolean {
  const probe = document.createElement("canvas").getContext("webgl2");
  if (!probe) return true;
  const ext = probe.getExtension("WEBGL_debug_renderer_info");
  const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
  const gpu = String(probe.getParameter(param));
  probe.getExtension("WEBGL_lose_context")?.loseContext();
  return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
}

function ThreeEnergyCore({
  pointerRef,
  reducedMotion,
  isInView,
}: DigitalSphereSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const reducedMotionRef = useRef(reducedMotion);
  const inViewRef = useRef(isInView);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    inViewRef.current = isInView;
  }, [isInView]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = mount.clientWidth || 480;
    const height = mount.clientHeight || 480;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
    );
    renderer.setSize(width, height);
    mount.appendChild(renderer.domElement);

    // Studio environment reflection for metallic nucleus & rings
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(
      new RoomEnvironment(),
      0.04
    ).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    // Warm/cool studio rig + neon lime accents
    const hemiLight = new THREE.HemisphereLight(0xd9f99d, 0x050807, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xf7fee7, 1.8);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xa3e635, 3.2, 16);
    rimLight.position.set(-4, -2.5, 3);
    scene.add(rimLight);

    const backLight = new THREE.PointLight(0x65a30d, 2.0, 14);
    backLight.position.set(2, -3.5, -3);
    scene.add(backLight);

    // Composite multi-part energy core (THREE.Group)
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const disposables: Array<{ dispose: () => void }> = [];

    // 1. Outer geodesic wireframe sphere
    const outerGeo = new THREE.IcosahedronGeometry(1.72, 2);
    const outerWireGeo = new THREE.WireframeGeometry(outerGeo);
    const outerMat = new THREE.LineBasicMaterial({
      color: 0xa3e635,
      transparent: true,
      opacity: 0.44,
    });
    const outerShell = new THREE.LineSegments(outerWireGeo, outerMat);
    rootGroup.add(outerShell);
    disposables.push(outerGeo, outerWireGeo, outerMat);

    // 2. Geodesic lattice vertex nodes
    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute(
      "position",
      outerGeo.attributes.position.clone()
    );
    const nodeMat = new THREE.PointsMaterial({
      color: 0xd9f99d,
      size: 0.04,
      transparent: true,
      opacity: 0.85,
      sizeAttenuation: true,
    });
    const nodes = new THREE.Points(nodeGeo, nodeMat);
    rootGroup.add(nodes);
    disposables.push(nodeGeo, nodeMat);

    // 3. Secondary inner octahedron cage
    const cageGeo = new THREE.OctahedronGeometry(0.98, 1);
    const cageWireGeo = new THREE.WireframeGeometry(cageGeo);
    const cageMat = new THREE.LineBasicMaterial({
      color: 0xbef264,
      transparent: true,
      opacity: 0.55,
    });
    const innerCage = new THREE.LineSegments(cageWireGeo, cageMat);
    rootGroup.add(innerCage);
    disposables.push(cageGeo, cageWireGeo, cageMat);

    // 4. Inner dark metallic nucleus
    const coreGeo = new THREE.IcosahedronGeometry(0.5, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x0b1209,
      emissive: 0x84cc16,
      emissiveIntensity: 0.45,
      metalness: 0.92,
      roughness: 0.18,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);
    disposables.push(coreGeo, coreMat);

    // 5. Outer bevel collar ring around nucleus
    const collarGeo = new THREE.TorusGeometry(0.7, 0.025, 16, 64);
    const collarMat = new THREE.MeshStandardMaterial({
      color: 0xd9f99d,
      metalness: 0.85,
      roughness: 0.25,
      emissive: 0xa3e635,
      emissiveIntensity: 0.35,
    });
    const collarMesh = new THREE.Mesh(collarGeo, collarMat);
    collarMesh.rotation.x = Math.PI / 2.2;
    rootGroup.add(collarMesh);
    disposables.push(collarGeo, collarMat);

    // 6. Dual orbital gyro rings
    const ringAGeo = new THREE.TorusGeometry(2.14, 0.011, 12, 120);
    const ringAMat = new THREE.MeshBasicMaterial({
      color: 0xbef264,
      transparent: true,
      opacity: 0.4,
    });
    const ringA = new THREE.Mesh(ringAGeo, ringAMat);
    ringA.rotation.set(Math.PI / 2.6, 0.32, 0);
    rootGroup.add(ringA);
    disposables.push(ringAGeo, ringAMat);

    const ringBGeo = new THREE.TorusGeometry(2.3, 0.008, 12, 120);
    const ringBMat = new THREE.MeshBasicMaterial({
      color: 0x84cc16,
      transparent: true,
      opacity: 0.24,
    });
    const ringB = new THREE.Mesh(ringBGeo, ringBMat);
    ringB.rotation.set(-Math.PI / 3.1, -0.38, 0);
    rootGroup.add(ringB);
    disposables.push(ringBGeo, ringBMat);

    // 7. Instanced orbiting beacon nodes on orbital ring
    const orbNodeGeo = new THREE.SphereGeometry(0.038, 12, 12);
    const orbNodeMat = new THREE.MeshBasicMaterial({ color: 0xecfccb });
    const beaconCount = 6;
    const beacons = new THREE.InstancedMesh(orbNodeGeo, orbNodeMat, beaconCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < beaconCount; i++) {
      const angle = (i / beaconCount) * Math.PI * 2;
      dummy.position.set(Math.cos(angle) * 2.14, Math.sin(angle) * 2.14, 0);
      dummy.updateMatrix();
      beacons.setMatrixAt(i, dummy.matrix);
    }
    beacons.instanceMatrix.needsUpdate = true;
    beacons.computeBoundingSphere();
    ringA.add(beacons);
    disposables.push(orbNodeGeo, orbNodeMat);

    // 8. Fibonacci-sphere lime particle field
    const particleCount = 130;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 2.55 + ((i * 37) % 100) / 48;
      const theta = i * 2.3999632;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
      particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(particlePositions, 3)
    );
    const pMat = new THREE.PointsMaterial({
      color: 0xbef264,
      size: 0.045,
      transparent: true,
      opacity: 0.5,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);
    disposables.push(pGeo, pMat);

    // Drag-to-orbit rotation offset
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let dragRotX = 0;
    let dragRotY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      dragRotY += dx * 0.006;
      dragRotX += dy * 0.006;
      dragRotX = THREE.MathUtils.clamp(dragRotX, -0.65, 0.65);
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.style.touchAction = "pan-y";
    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);

    const onResize = () => {
      if (!mount) return;
      const w = mount.clientWidth || 480;
      const h = mount.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Software WebGL safe frame pacing
    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();
    let elapsed = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function scheduleNext() {
      if (disposed) return;
      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);

      if (!reducedMotionRef.current && inViewRef.current) {
        elapsed += delta;
        const { x, y } = pointerRef.current;

        const targetRotX =
          dragRotX - y * 0.16 + Math.sin(elapsed * 0.28) * 0.05;
        const targetRotZ = -x * 0.09;

        rootGroup.rotation.x = THREE.MathUtils.damp(
          rootGroup.rotation.x,
          targetRotX,
          4.5,
          delta
        );
        rootGroup.rotation.z = THREE.MathUtils.damp(
          rootGroup.rotation.z,
          targetRotZ,
          4.5,
          delta
        );
        rootGroup.rotation.y = THREE.MathUtils.damp(
          rootGroup.rotation.y,
          dragRotY,
          5,
          delta
        );
        rootGroup.position.y = Math.sin(elapsed * 0.72) * 0.07;

        outerShell.rotation.y += delta * 0.1;
        nodes.rotation.y += delta * 0.1;
        innerCage.rotation.y -= delta * 0.18;
        innerCage.rotation.x += delta * 0.08;
        coreMesh.rotation.y += delta * 0.2;
        collarMesh.rotation.z += delta * 0.32;
        ringA.rotation.z += delta * 0.14;
        ringB.rotation.z -= delta * 0.09;

        particles.rotation.y -= delta * 0.032;
        particles.rotation.x = THREE.MathUtils.damp(
          particles.rotation.x,
          y * 0.08,
          3.5,
          delta
        );

        renderer.render(scene, camera);
      } else if (reducedMotionRef.current) {
        rootGroup.rotation.set(0.22, 0.45 + dragRotY, 0);
        renderer.render(scene, camera);
      }

      scheduleNext();
    }

    // Initial render
    rootGroup.rotation.set(0.18, 0.4, 0);
    renderer.render(scene, camera);
    scheduleNext();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", onResize);
      envTexture.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (dom.parentNode === mount) {
        mount.removeChild(dom);
      }
    };
  }, [pointerRef]);

  return (
    <div
      ref={mountRef}
      className="w-full h-[380px] sm:h-[460px] lg:h-[520px] relative select-none"
      aria-label="Interactive 3D wireframe energy core"
    />
  );
}

export function DigitalSphereScene(props: DigitalSphereSceneProps) {
  return (
    <SceneErrorBoundary
      fallback={<MobileWireframeCore reducedMotion={props.reducedMotion} />}
    >
      <ThreeEnergyCore {...props} />
    </SceneErrorBoundary>
  );
}
