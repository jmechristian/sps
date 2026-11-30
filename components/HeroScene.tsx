"use client";

import { Suspense, useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { Bloom, EffectComposer, Noise, Vignette } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import {
  AdditiveBlending,
  LineSegments,
  AmbientLight,
  BackSide,
  Box3,
  BufferAttribute,
  BufferGeometry,
  Color,
  DirectionalLight,
  EdgesGeometry,
  Group,
  Matrix4,
  PointLight,
  CircleGeometry,
  Mesh,
  MeshBasicMaterial,
  PMREMGenerator,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  SpotLight,
  Vector3,
} from "three";
import type { Material, MeshStandardMaterial, Object3D } from "three";

const ENTER = 0.4;
const SETTLE = 0.28;
const SCAN = 1.55;
const READ = 0.5;
const RESTORE = 0.5;
const HOLD = 0.4;
const EXIT = 0.3;
const TARGET = 2.2;
const FACE = 0.58;
const PITCH = 0.12;
const XRAY = new Color("#102848");
const SCAN_GLOW = new Color("#1c6cff");

const MODELS = ["/bulb_updated.glb", "/boots_updated.glb", "/tire_updated.glb", "/wine_updated.glb", "/apple_updated.glb", "/battery_updated.glb", "/satellite_updated.glb"] as const;

const FACE_YAW: Partial<Record<(typeof MODELS)[number], number>> = {};

const FIT: Partial<Record<(typeof MODELS)[number], number>> = {
  "/bulb_updated.glb": 1.12,
  "/apple_updated.glb": 0.82,
  "/satellite_updated.glb": 0.98,
};

const NUDGE: Partial<Record<(typeof MODELS)[number], [number, number]>> = {
  "/bulb_updated.glb": [-0.12, -0.16],
};

type Prepared = {
  object: Group;
  edges: LineSegments;
};

const _box = new Box3();
const _center = new Vector3();
const _vertex = new Vector3();

function setModelLook(object: Object3D, opacity: number, xray: number) {
  object.traverse((obj) => {
    const mesh = obj as Mesh;
    if (!mesh.isMesh) return;
    const list = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const material of list) {
      material.opacity = opacity;
      material.depthWrite = opacity >= 0.9 && xray < 0.25;
      if ("color" in material) {
        const standard = material as MeshStandardMaterial;
        const base = standard.userData.baseColor as Color | undefined;
        const baseEmissive = standard.userData.baseEmissive as Color | undefined;
        if (base) standard.color.copy(base).lerp(XRAY, xray * 0.82);
        if (baseEmissive && "emissive" in standard) {
          standard.emissive.copy(baseEmissive).lerp(SCAN_GLOW, xray);
          standard.emissiveIntensity = xray * 0.4;
        }
      }
    }
  });
}

function smooth(value: number) {
  const x = Math.min(1, Math.max(0, value));
  return x * x * (3 - 2 * x);
}

function sealOpenEnds(wrapper: Group) {
  const coords: number[] = [];
  const found: { material: MeshStandardMaterial | null } = { material: null };
  wrapper.updateMatrixWorld(true);
  wrapper.traverse((obj) => {
    const mesh = obj as Mesh;
    if (!mesh.isMesh) return;
    const source = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
    if (!found.material && source && "metalness" in source) found.material = source as MeshStandardMaterial;
    const position = mesh.geometry.getAttribute("position");
    if (!position) return;
    for (let i = 0; i < position.count; i++) {
      _vertex.fromBufferAttribute(position, i).applyMatrix4(mesh.matrixWorld);
      coords.push(_vertex.x, _vertex.y, _vertex.z);
    }
  });
  const material = found.material;
  if (!material || coords.length < 30) return;

  const min = [Infinity, Infinity, Infinity];
  const max = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < coords.length; i += 3) {
    for (let axis = 0; axis < 3; axis++) {
      min[axis] = Math.min(min[axis], coords[i + axis]);
      max[axis] = Math.max(max[axis], coords[i + axis]);
    }
  }
  const size = min.map((value, axis) => max[axis] - value);
  const order = [0, 1, 2].sort((a, b) => size[b] - size[a]);
  const long = order[0];
  const mid = order[1];
  const short = order[2];
  if (size[short] < size[mid] * 0.92 || size[long] < size[mid] * 1.2) return;

  const center = min.map((value, axis) => (value + max[axis]) / 2);
  const length = size[long];
  const caps: { end: number; minR: number; maxR: number }[] = [];
  for (const end of [min[long], max[long]]) {
    let minR = Infinity;
    let maxR = 0;
    let count = 0;
    for (let i = 0; i < coords.length; i += 3) {
      if (Math.abs(coords[i + long] - end) > length * 0.12) continue;
      const radius = Math.hypot(coords[i + mid] - center[mid], coords[i + short] - center[short]);
      minR = Math.min(minR, radius);
      maxR = Math.max(maxR, radius);
      count += 1;
    }
    if (count < 12 || minR < maxR * 0.45 || minR > maxR * 0.82) return;
    caps.push({ end, minR, maxR });
  }

  const scale = wrapper.scale.x || 1;
  for (const cap of caps) {
    const outward = cap.end >= center[long] ? 1 : -1;
    const radius = Math.min(cap.minR * 1.08, cap.maxR * 0.96) / scale;
    const lid = material.clone();
    lid.normalMap = null;
    const disc = new Mesh(new CircleGeometry(radius, 40), lid);
    disc.renderOrder = 1;
    disc.castShadow = false;
    const position = [...center];
    position[long] = cap.end - outward * length * 0.012;
    disc.position.set(position[0] / scale, position[1] / scale, position[2] / scale);
    if (long === 0) disc.rotation.y = outward > 0 ? Math.PI / 2 : -Math.PI / 2;
    else if (long === 1) disc.rotation.x = outward > 0 ? -Math.PI / 2 : Math.PI / 2;
    else if (outward < 0) disc.rotation.y = Math.PI;
    wrapper.add(disc);
  }
}

function presentFace(wrapper: Group) {
  wrapper.updateMatrixWorld(true);
  _box.setFromObject(wrapper);
  const size = _box.getSize(_vertex);
  if (size.x < size.z * 0.35) wrapper.rotateY(-Math.PI / 2);
  wrapper.updateMatrixWorld(true);
}

function prepare(source: Object3D, src: string) {
  const root = source.clone(true);
  const drop: Object3D[] = [];
  root.traverse((obj) => {
    const node = obj as Mesh;
      if (node.isMesh) {
        node.castShadow = false;
        node.renderOrder = 1;
      const source = node.material;
      const list = Array.isArray(source) ? source : [source];
      const cloned = list.map((material) => {
        const next = material.clone();
        const keepDepth = next.transparent;
        next.transparent = true;
        next.opacity = 1;
        next.depthWrite = !keepDepth;
        if ("envMapIntensity" in next) (next as MeshStandardMaterial).envMapIntensity *= 0.55;
        if ("metalness" in next) {
          const standard = next as MeshStandardMaterial;
          if (!standard.map && standard.metalness < 0.2 && standard.color.r < 0.03 && standard.color.g < 0.03 && standard.color.b < 0.03) {
            standard.color.setRGB(0.28, 0.28, 0.29);
            standard.roughness = Math.max(standard.roughness, 0.55);
          }
          if (!standard.metalnessMap && standard.metalness > 0.8) {
            standard.metalness = 0.5;
            standard.roughness = Math.max(standard.roughness, 0.38);
          }
          if (src.endsWith("/9v_battery.glb") && standard.metalnessMap) {
            standard.metalness = 0.12;
            standard.roughness = Math.max(standard.roughness, 0.55);
            standard.envMapIntensity = 0.22;
            standard.aoMapIntensity = 0.15;
          }
          if (src.endsWith("/haier_refrigerator.glb") && standard.metalnessMap) {
            standard.metalness = 0.05;
            standard.color.multiplyScalar(1.65);
            standard.roughness = Math.max(standard.roughness, 0.62);
            standard.envMapIntensity = 0.16;
            standard.aoMapIntensity = 0.1;
          }
          if (src.endsWith("/light_bulb.glb") && standard.name === "glass") {
            standard.metalness = 0.05;
            standard.roughness = Math.max(standard.roughness, 0.12);
            standard.envMapIntensity = 0.7;
          }
        }
        if (src.endsWith("/food_can_415g.glb") && "metalness" in next) {
          const standard = next as MeshStandardMaterial;
          if (standard.metalnessMap || standard.metalness > 0.85) {
            standard.metalnessMap = null;
            standard.roughnessMap = null;
            standard.aoMap = null;
            standard.color.multiplyScalar(0.82);
            standard.metalness = 0.4;
            standard.roughness = 0.68;
            standard.envMapIntensity = 0.16;
            standard.normalScale.set(1.25, 1.25);
          }
        }
        if ("color" in next) {
          const standard = next as MeshStandardMaterial;
          standard.userData.baseColor = standard.color.clone();
          standard.userData.baseEmissive = standard.emissive.clone();
        }
        return next;
      });
      node.material = Array.isArray(source) ? cloned : cloned[0];
    }
    if ("isLight" in obj || "isCamera" in obj) drop.push(obj);
  });
  drop.forEach((obj) => obj.parent?.remove(obj));

  const wrapper = new Group();
  wrapper.add(root);
  root.updateMatrixWorld(true);
  _box.setFromObject(root);
  _box.getCenter(_center);
  root.position.sub(_center);
  const size = _box.getSize(_vertex);
  const maxDim = Math.max(size.x, size.y, size.z) || 1;
  wrapper.scale.setScalar(TARGET / maxDim);
  wrapper.updateMatrixWorld(true);
  sealOpenEnds(wrapper);
  presentFace(wrapper);
  const turn = FACE_YAW[src as (typeof MODELS)[number]];
  if (turn) {
    wrapper.rotateY(turn);
    wrapper.updateMatrixWorld(true);
  }
  const fit = FIT[src as (typeof MODELS)[number]];
  if (fit) {
    wrapper.scale.multiplyScalar(fit);
    wrapper.updateMatrixWorld(true);
  }
  const nudge = NUDGE[src as (typeof MODELS)[number]];
  if (nudge) {
    wrapper.position.set(nudge[0] * Math.cos(FACE), nudge[1], nudge[0] * Math.sin(FACE));
  }

  wrapper.updateMatrixWorld(true);
  const inverse = new Matrix4().copy(wrapper.matrixWorld).invert();
  const pieces: Float32Array[] = [];
  let total = 0;
  wrapper.traverse((obj) => {
    const mesh = obj as Mesh;
    if (!mesh.isMesh || !mesh.geometry.getAttribute("position")) return;
    const toWrapper = new Matrix4().copy(inverse).multiply(mesh.matrixWorld);
    const edges = new EdgesGeometry(mesh.geometry, 12);
    edges.applyMatrix4(toWrapper);
    const attr = edges.getAttribute("position");
    const body = new Float32Array(attr.array as Float32Array);
    pieces.push(body);
    total += attr.count;
    edges.dispose();
    if (src.endsWith("bulb_updated.glb")) {
      let edgeTop = -Infinity;
      for (let i = 1; i < body.length; i += 3) edgeTop = Math.max(edgeTop, body[i]);
      const crown = new EdgesGeometry(mesh.geometry, 1);
      crown.applyMatrix4(toWrapper);
      const cap = crown.getAttribute("position");
      const extra: number[] = [];
      for (let i = 0; i < cap.count; i += 2) {
        const y0 = cap.getY(i);
        const y1 = cap.getY(i + 1);
        if (Math.max(y0, y1) <= edgeTop + 0.02) continue;
        extra.push(cap.getX(i), y0, cap.getZ(i), cap.getX(i + 1), y1, cap.getZ(i + 1));
      }
      if (extra.length) {
        pieces.push(new Float32Array(extra));
        total += extra.length / 3;
      }
      crown.dispose();
    }
  });
  const positions = new Float32Array(total * 3);
  let cursor = 0;
  for (const piece of pieces) {
    positions.set(piece, cursor);
    cursor += piece.length;
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(positions, 3));
  let minY = Infinity;
  let maxY = -Infinity;
  for (let i = 1; i < positions.length; i += 3) {
    minY = Math.min(minY, positions[i]);
    maxY = Math.max(maxY, positions[i]);
  }
  const span = Math.max(0.0001, maxY - minY);
  const height = new Float32Array(Math.max(total, 1));
  for (let i = 0; i < total; i += 1) height[i] = (positions[i * 3 + 1] - minY) / span;
  geometry.setAttribute("aHeight", new BufferAttribute(height, 1));
  const lines = new LineSegments<BufferGeometry, Material>(
    geometry,
    new MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }),
  );
  lines.frustumCulled = false;
  lines.renderOrder = 2;
  wrapper.add(lines);

  return { object: wrapper, edges: lines };
}

function Studio() {
  const gl = useThree((state) => state.gl);
  const scene = useThree((state) => state.scene);
  useEffect(() => {
    const pmrem = new PMREMGenerator(gl);
    const studio = new Scene();
    studio.add(new AmbientLight("#f7f4ef", 0.42));
    const key = new DirectionalLight("#fff6ea", 1.3);
    key.position.set(3, 5, 4);
    studio.add(key);
    const shell = new Mesh(
      new SphereGeometry(6, 24, 16),
      new MeshBasicMaterial({ color: new Color("#16345c"), side: BackSide }),
    );
    studio.add(shell);
    const texture = pmrem.fromScene(studio, 0.04).texture;
    scene.environment = texture;
    return () => {
      scene.environment = null;
      texture.dispose();
      shell.geometry.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  return null;
}

function Pack() {
  const gltfs = useGLTF([...MODELS]);
  const models = useMemo(() => gltfs.map((gltf, index) => prepare(gltf.scene, MODELS[index])), [gltfs]);
  const scanMat = useMemo(
    () =>
      new ShaderMaterial({
        transparent: true,
        depthTest: true,
        depthWrite: false,
        toneMapped: false,
        blending: AdditiveBlending,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
        uniforms: {
          uScan: { value: 0 },
          uOpacity: { value: 0 },
        },
        vertexShader: `
          attribute float aHeight;
          varying float vHeight;
          void main() {
            vHeight = aHeight;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          varying float vHeight;
          uniform float uScan;
          uniform float uOpacity;
          void main() {
            float frontier = 1.0 - uScan;
            float lit = smoothstep(frontier - 0.012, frontier + 0.04, vHeight);
            float band = smoothstep(0.07, 0.0, abs(vHeight - frontier));
            if (lit + band < 0.02) discard;
            vec3 body = vec3(0.28, 0.72, 1.0);
            vec3 hot = vec3(0.82, 0.96, 1.0);
            gl_FragColor = vec4(mix(body, hot, band), uOpacity * clamp(lit * 0.78 + band, 0.0, 1.0));
          }
        `,
      }),
    [],
  );
  const glowMat = useMemo(
    () =>
      new ShaderMaterial({
        transparent: true,
        depthWrite: false,
        depthTest: false,
        toneMapped: false,
        blending: AdditiveBlending,
        uniforms: { uScan: { value: 0 }, uLive: { value: 0 }, uTime: { value: 0 } },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          varying vec2 vUv;
          uniform float uScan;
          uniform float uLive;
          uniform float uTime;
          void main() {
            float x = vUv.x - 0.5;
            float y = vUv.y;
            float mask = exp(-x * x * 2.6) * smoothstep(0.0, 0.28, y) * smoothstep(1.0, 0.55, y);
            float columns = smoothstep(0.5, 0.18, abs(fract(vUv.x * 4.0 - uTime * 0.03) - 0.5));
            float frontier = 1.0 - uScan;
            float band = smoothstep(0.28, 0.0, abs(y - frontier));
            float passed = smoothstep(frontier - 0.04, frontier + 0.34, y);
            float sweep = (band * 0.42 + passed * 0.08) * uLive;
            vec3 color = mix(vec3(0.14, 0.36, 0.78), vec3(0.55, 0.82, 1.0), clamp(band * 0.55, 0.0, 1.0));
            float alpha = mask * (columns * (0.03 + uLive * 0.08) + sweep);
            gl_FragColor = vec4(color, alpha);
          }
        `,
      }),
    [],
  );
  const station = useRef<Group>(null);
  const rig = useRef<Group>(null);
  const group = useRef<Group>(null);
  const backLight = useRef<PointLight>(null);
  const shown = useRef(-1);
  const started = useRef(-1);

  useEffect(() => {
    return () => {
      scanMat.dispose();
      glowMat.dispose();
      for (const model of models) model.edges.geometry.dispose();
    };
  }, [glowMat, models, scanMat]);

  useLayoutEffect(() => {
    for (const model of models) {
      setModelLook(model.object, 0, 0);
      const previous = model.edges.material;
      model.edges.material = scanMat;
      if (previous !== scanMat && !Array.isArray(previous)) previous.dispose();
    }
  }, [models, scanMat]);

  useFrame((state, delta) => {
    if (started.current < 0) started.current = state.clock.elapsedTime;
    const time = state.clock.elapsedTime - started.current;
    const period = ENTER + SETTLE + SCAN + READ + RESTORE + HOLD + EXIT;
    const phase = time % period;
    const index = Math.floor(time / period) % models.length;
    const scanStart = ENTER + SETTLE;
    const scanEnd = scanStart + SCAN;
    const readEnd = scanEnd + READ;
    const restoreEnd = readEnd + RESTORE;
    const holdEnd = restoreEnd + HOLD;

    let reveal = 0;
    let wire = 0;
    let xray = 0;
    let modelOpacity = 1;
    let slide = 0;
    if (phase < ENTER) {
      slide = (1 - smooth(phase / ENTER)) * state.viewport.width * 0.16;
      modelOpacity = smooth(Math.min(1, phase / 0.16));
    } else if (phase < scanEnd) {
      const t = (phase - scanStart) / SCAN;
      xray = smooth(Math.min(1, t / 0.16));
      modelOpacity = 1 - xray * 0.8;
      wire = smooth(Math.min(1, t / 0.1));
      reveal = t;
    } else if (phase < readEnd) {
      xray = 1;
      modelOpacity = 0.2;
      wire = 1;
      reveal = 1;
    } else if (phase < restoreEnd) {
      const t = (phase - readEnd) / RESTORE;
      const back = smooth(t);
      xray = 1 - back;
      modelOpacity = 0.2 + back * 0.8;
      wire = 1 - smooth(Math.max(0, (t - 0.15) / 0.85));
      reveal = 1;
    } else if (phase >= holdEnd) {
      const t = (phase - holdEnd) / EXIT;
      slide = -smooth(t) * state.viewport.width * 0.16;
      modelOpacity = 1 - smooth(Math.min(1, t / 0.55));
    }

    const restX = state.size.width >= 1024 ? state.viewport.width * 0.28 : 0;
    if (station.current) {
      station.current.position.x = restX;
      station.current.position.y = 0.26;
    }
    if (rig.current) {
      rig.current.position.x = restX + slide;
      rig.current.position.y = 0.26;
    }
    if (group.current) {
      const targetY = FACE + state.pointer.x * 0.08;
      const targetX = PITCH - state.pointer.y * 0.05;
      if (phase < 0.05) {
        group.current.rotation.y = FACE;
        group.current.rotation.x = PITCH;
      } else {
        group.current.rotation.y += (targetY - group.current.rotation.y) * Math.min(1, delta * 2.4);
        group.current.rotation.x += (targetX - group.current.rotation.x) * Math.min(1, delta * 2.4);
      }
      const popped = phase < 0.18 ? 0.96 + 0.04 * smooth(phase / 0.18) : 1;
      group.current.scale.setScalar(1.05 * popped);
    }

    models.forEach((model, modelIndex) => {
      const active = modelIndex === index;
      model.object.visible = active;
      if (active) setModelLook(model.object, modelOpacity, xray);
    });

    if (shown.current !== index) shown.current = index;
    let live = 0;
    if (phase >= scanStart && phase < scanEnd) live = smooth(Math.min(1, (phase - scanStart) / 0.18));
    else if (phase < readEnd) live = 1;
    else if (phase < restoreEnd) live = 1 - smooth((phase - readEnd) / RESTORE);
    scanMat.uniforms.uScan.value = reveal;
    scanMat.uniforms.uOpacity.value = wire;
    glowMat.uniforms.uScan.value = reveal;
    glowMat.uniforms.uLive.value = live;
    glowMat.uniforms.uTime.value = time;
    if (backLight.current) backLight.current.intensity = 0.22 + live * 1.6;
  });

  return (
    <>
      <group ref={station} position={[0, 0.26, 0]}>
        <mesh material={glowMat} position={[0, 0.02, -0.85]}>
          <planeGeometry args={[2.15, 2.7]} />
        </mesh>
        <pointLight ref={backLight} position={[0, 0.2, -1.25]} color="#8fd4ff" intensity={0.35} distance={8} decay={2} />
      </group>
      <group ref={rig} position={[0, 0.26, 0]}>
        <group ref={group} scale={1.05} rotation={[PITCH, FACE, 0]}>
          {models.map((model, index) => (
            <primitive key={MODELS[index]} object={model.object} />
          ))}
        </group>
      </group>
    </>
  );
}

MODELS.forEach((src) => {
  useGLTF.preload(src);
});

function HeroSpot() {
  const light = useRef<SpotLight>(null);
  const scene = useThree((state) => state.scene);
  const size = useThree((state) => state.size);
  const viewport = useThree((state) => state.viewport);
  useLayoutEffect(() => {
    const spot = light.current;
    if (!spot) return;
    scene.add(spot.target);
    return () => {
      scene.remove(spot.target);
    };
  }, [scene]);
  useFrame(() => {
    const spot = light.current;
    if (!spot) return;
    const restX = size.width >= 1024 ? viewport.width * 0.28 : 0;
    spot.target.position.set(restX, 0.17, 0);
    spot.position.set(restX + 1.3, 1.8, 3.5);
  });
  return (
    <spotLight
      ref={light}
      position={[2.4, 1.8, 3.5]}
      angle={0.62}
      penumbra={1}
      intensity={18}
      distance={12}
      decay={2}
      color="#fff4e4"
    />
  );
}

export default function HeroScene() {
  return (
    <Canvas camera={{ position: [4.81, 0.77, 5.89], fov: 42 }} dpr={[1, 1.6]} gl={{ alpha: true, antialias: false }}>
      <Suspense fallback={null}>
        <FrameCamera />
        <Studio />
        <ambientLight intensity={0.46} />
        <directionalLight position={[3.2, 2.4, 3.2]} intensity={0.9} color="#f7f4ef" />
        <directionalLight position={[-3, 0.4, -2]} intensity={0.16} color="#e54926" />
        <HeroSpot />
        <Pack />
        <EffectComposer enableNormalPass={false} multisampling={0}>
          <Bloom mipmapBlur luminanceThreshold={0.42} luminanceSmoothing={0.22} intensity={0.58} radius={0.52} />
          <Noise blendFunction={BlendFunction.SOFT_LIGHT} opacity={0.28} />
          <Vignette eskil={false} offset={0.28} darkness={0.36} />
        </EffectComposer>
      </Suspense>
    </Canvas>
  );
}

function FrameCamera() {
  const camera = useThree((state) => state.camera);
  useLayoutEffect(() => {
    camera.position.set(4.81, 0.77, 5.89);
    camera.lookAt(0.85, 0.2, 0);
  }, [camera]);
  return null;
}
