import { world, type Setting } from './world';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import * as T from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { useLang } from '../i18n';

type Point = [number, number, number];
const steel = '#acc6d5',
  teal = '#20e0bb',
  gold = '#ffb445',
  blue = '#58aaff',
  red = '#ff6476';
const vector = (p: Point) => new T.Vector3(...p);
const up = new T.Vector3(0, 1, 0);

// Reuse meshes, geometries and materials across simulation ticks.
function instruments(scene: T.Scene, props: ReturnType<typeof world>) {
  const shapes = {
    box: new T.BoxGeometry(),
    ball: new T.SphereGeometry(1, 32, 20),
    rod: new T.CylinderGeometry(1, 1, 1, 20),
    tip: new T.ConeGeometry(1, 1, 20),
  };
  const pool: T.Mesh<T.BufferGeometry, T.MeshStandardMaterial>[] = [];
  let cloud: T.InstancedMesh<T.SphereGeometry, T.MeshStandardMaterial> | undefined;
  function nuclei(times: number[], time: number) {
    if (!cloud) {
      cloud = new T.InstancedMesh(new T.SphereGeometry(0.12, 10, 8), new T.MeshStandardMaterial(), times.length);
      scene.add(cloud);
    }
    const matrix = new T.Matrix4(),
      color = new T.Color();
    times.forEach((d, j) => {
      const x = j % 10,
        y = Math.floor(j / 10) % 10,
        z = Math.floor(j / 100);
      cloud!.setMatrixAt(j, matrix.makeTranslation((x - 4.5) * 0.36, y * 0.36 + 0.18, (z - 4.5) * 0.36));
      cloud!.setColorAt(j, color.set(d > time ? teal : '#34475a'));
    });
    cloud.instanceMatrix.needsUpdate = true;
    if (cloud.instanceColor) cloud.instanceColor.needsUpdate = true;
  }
  let i = 0;
  function mesh(shape: keyof typeof shapes, p: Point, size: Point, color: string, opacity = 1) {
    let m = pool[i++];
    if (!m) {
      m = new T.Mesh<T.BufferGeometry, T.MeshStandardMaterial>(
        shapes[shape],
        new T.MeshStandardMaterial({ roughness: 0.34, metalness: 0.24 }),
      );
      pool.push(m);
      scene.add(m);
    }
    m.visible = true;
    m.geometry = shapes[shape];
    m.position.set(...p);
    m.scale.set(...size);
    m.rotation.set(0, 0, 0);
    m.material.color.set(color);
    m.material.emissiveIntensity = 1;
    m.material.opacity = opacity;
    m.material.transparent = opacity < 1;
    m.material.depthWrite = opacity === 1;
    m.material.emissive.set(color).multiplyScalar(color === steel ? 0.015 : 0.13);
    m.castShadow = opacity === 1;
    m.receiveShadow = true;
    return m;
  }
  function box(p: Point, w: number, h: number, d: number, color = steel, angle = 0, opacity = 1) {
    mesh('box', p, [w, h, d], color, opacity).rotation.z = angle;
  }
  function ball(p: Point, r: number, color = gold) {
    return mesh('ball', p, [r, r, r], color);
  }
  function rod(a: Point, b: Point, r = 0.035, color = steel, cone = false) {
    const delta = vector(b).sub(vector(a)),
      mid = vector(a).lerp(vector(b), 0.5);
    const m = mesh(cone ? 'tip' : 'rod', [mid.x, mid.y, mid.z], [r, delta.length(), r], color);
    if (delta.lengthSq() < 1e-10) m.visible = false;
    else m.quaternion.setFromUnitVectors(up, delta.normalize());
  }
  function arrow(a: Point, b: Point, color = gold) {
    const end = vector(b),
      dir = end.clone().sub(vector(a));
    if (dir.length() < 0.001) return;
    const len = Math.min(0.23, dir.length() * 0.45);
    const q = end.addScaledVector(dir.normalize(), -len).toArray() as Point;
    rod(a, q, 0.035, color);
    rod(q, b, len * 0.46, color, true);
  }
  function path(n: number, point: (u: number) => Point, color = teal, r = 0.02) {
    let a = point(0);
    for (let j = 1; j <= n; j++) {
      const b = point(j / n);
      rod(a, b, r, color);
      a = b;
    }
  }
  function cart(x: number, w: number, color = teal) {
    box([x, 0.52, 0], w, 0.42, 0.85, color);
    for (const z of [-0.4, 0.4])
      for (const a of [-1, 1]) {
        const X = x + a * w * 0.31;
        rod([X, 0.2, z - 0.09], [X, 0.2, z + 0.09], 0.2, '#213147');
        rod([X, 0.2, z - 0.1], [X, 0.2, z + 0.1], 0.09, steel);
      }
  }
  function spring(y: number, m: number) {
    box([0, 0.09, 0], 2.9, 0.16, 1.8, '#203644');
    box([-0.58, 4.15, 0], 1.65, 0.15, 0.28, '#2b5265');
    rod([-1.22, 0, 0], [-1.22, 4.45, 0], 0.075, steel);
    rod([-1.22, 4, 0], [-1.22, 4.3, 0], 0.15, '#182934');
    box([0.92, 2.1, 0], 0.42, 3.85, 0.09, '#fff3cf');
    for (let j = 0; j < 37; j++)
      box([0.82, 3.88 - j * 0.1, 0.055], j % 5 === 0 ? 0.21 : 0.11, 0.014, 0.01, '#233542');
    box([0.46, y, 0.09], 0.9, 0.036, 0.05, red);

    path(144, (u) => [0.23 * Math.sin(u * 62.832), 4 - u * (4 - y), 0.23 * Math.cos(u * 62.832)], steel, 0.034);
    rod([0, y, 0.23], [0, y - 0.19, 0], 0.032, '#203545');
    rod([0, y - 0.18, 0], [0, y - 0.28 - m * 0.42, 0], 0.34, '#bc7934');
    for (let i = 0; i <= Math.round(m * 9); i++)
      rod([0, y - 0.23 - i * 0.045, 0], [0, y - 0.24 - i * 0.045, 0], 0.345, '#62380c');
  }
  function pair(x: number, opposite: boolean, force: number) {
    for (const sign of [-1, 1]) {
      const cx = sign * x;
      rod([cx, 0, 0], [cx, 1.9, 0], 0.075);
      ball([cx, 1.9, 0], 0.35, sign === 1 && opposite ? blue : red);
      arrow([cx, 2.54, 0], [cx + sign * (opposite ? -1 : 1) * force, 2.54, 0], gold);
    }
  }
  function circuit(n: number, parallel: boolean, lamp: boolean, brightness: number, phase: number) {
    for (const z of [-1, 1]) rod([-3, 1, z], [3, 1, z], 0.055, steel);
    rod([-3, 1, -1], [-3, 1, 1], 0.07);
    box([-3, 1, 0], 0.7, 0.95, 1.5, blue);
    for (let j = 0; j < n; j++) {
      const x = parallel ? 3 - (j * 4) / n : 3;
      const z = parallel ? 0 : -1 + (2 * j + 1) / n;
      rod([x, 1, -1], [x, 1, 1], 0.05);
      if (lamp) ball([x, 1, z], 0.38, gold).material.emissiveIntensity = brightness * 10;
      else box([x, 1, z], 0.55, 0.5, 1.25 / (parallel ? 1 : n), gold);
    }
    if (parallel) {
      for (let j = 0; j < n; j++) {
        const x = 3 - (j * 4) / n;
        for (let k = 0; k < 3; k++) ball([x, 1.35, ((phase / n + (k * 2) / 3) % 2) - 1], 0.07, teal);
      }
      return;
    }
    for (let j = 0; j < 16; j++) {
      const a = (j + phase) % 16;
      ball(
        [a < 6 ? a - 3 : a < 8 ? 3 : a < 14 ? 11 - a : -3, 1.35, a < 6 ? -1 : a < 8 ? a - 7 : a < 14 ? 1 : 15 - a],
        0.065,
        teal,
      );
    }
  }
  return {
    tools: {
      car: props.car,
      planet: props.planet,
      nuclei,
      box,
      ball,
      rod,
      arrow,
      path,
      cart,
      spring,
      pair,
      circuit,
      teal,
      gold,
      steel,
      blue,
      red,
    },
    begin() {
      i = 0;
    },
    end() {
      for (let j = i; j < pool.length; j++) pool[j].visible = false;
    },
    dispose() {
      cloud?.dispose();
      cloud?.geometry.dispose();
      cloud?.material.dispose();
      pool.forEach((m) => m.material.dispose());
      Object.values(shapes).forEach((g) => g.dispose());
    },
  };
}
type Draw = (tools: ReturnType<typeof instruments>['tools'], seconds: number) => void;
export function Bench({
  draw,
  children,
  animate = false,
  space = false,
  setting = space ? 'space' : 'bench',
}: {
  draw: Draw;
  children?: ReactNode;
  animate?: boolean;
  space?: boolean;
  setting?: Setting;
}) {
  const uz = useLang() === 'uz';
  const canvas = useRef<HTMLCanvasElement>(null);
  const [freeze, pause] = useState(false);
  animate = animate && !freeze;
  const [flat, setFlat] = useState(false),
    [failed, setFailed] = useState(false);
  const latest = useRef({ draw, animate }),
    clock = useRef(0);
  const api = useRef<{ refresh: () => void; view: (n: number) => void }>(null);
  useEffect(() => {
    latest.current = { draw, animate };
    api.current?.refresh();
  }, [draw, animate]);
  useEffect(() => {
    if (flat || failed || !canvas.current) return;
    const el = canvas.current;
    let renderer: T.WebGLRenderer;
    try {
      renderer = new T.WebGLRenderer({ canvas: el, antialias: true, alpha: true });
    } catch {
      setFailed(true);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFSoftShadowMap;
    const scene = new T.Scene(),
      camera = new T.PerspectiveCamera(34, 1, 0.1, 120);
    const controls = new OrbitControls(camera, el);
    controls.enablePan = false;
    if (!space) controls.maxPolarAngle = Math.PI / 2 + 0.1;
    controls.minDistance = 3;
    controls.maxDistance = 32;
    controls.enableZoom = false;
    const key = new T.DirectionalLight(0xfff4d9, 2.6);
    key.position.set(-4, 9, 5);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    Object.assign(key.shadow.camera, { left: -7, right: 7, bottom: -7, top: 7 });
    const rim = new T.DirectionalLight(0x7fcfff, 2.1);
    rim.position.set(4, 3, -6);
    if (setting === 'road') {
      key.intensity = 1.45;
      rim.intensity = 0.65;
    }
    if (space) {
      rim.intensity = 0.14;
      key.intensity = 3.7;
      key.position.set(-6, 4, 5);
    }
    scene.add(key, rim, new T.HemisphereLight(0xe4f5ff, 0x8094cb, space ? 0.27 : 1.55));
    const grid = new T.GridHelper(10, 20, 0x438699, 0x25465a);
    grid.scale.z = 0.6;
    if (setting === 'bench') scene.add(grid);

    let frame = 0,
      last = 0,
      dirty = true,
      visible = true;
    const refresh = () => {
      dirty = true;
      if (!frame && visible) frame = requestAnimationFrame(render);
    };
    const props = world(scene, renderer, setting, refresh);
    const kit = instruments(scene, props);
    function render(now: number) {
      frame = 0;
      const { draw, animate } = latest.current;
      if (animate && last) clock.current += Math.min(0.05, (now - last) / 1000);
      last = animate ? now : 0;
      if (dirty || animate) {
        kit.begin();
        if (setting === 'bench' || setting === 'studio')
          kit.tools.box([0, -0.13, 0], 10, 0.24, 6, setting === 'studio' ? '#bccdd1' : '#173546');
        draw(kit.tools, clock.current);
        kit.end();
        dirty = false;
      }
      renderer.render(scene, camera);
      if (animate && visible) frame = requestAnimationFrame(render);
    }
    let zoom = 1,
      angle = 0;
    function view(n: number) {
      if (n === 1 || n === -1) {
        zoom = Math.max(0.55, Math.min(2.5, zoom * Math.pow(1.2, n)));
      } else {
        angle = n;
        zoom = 1;
        controls.target.set(0, setting === 'road' ? 0.64 : setting === 'studio' ? 2.28 : 1.85, 0);
        camera.position.set(
          ...((angle === 2
            ? [0, 1.85, 12]
            : angle === 3
              ? [0, 14, 0.001]
              : setting === 'road'
                ? [2.85, 1.85, 6.15]
                : setting === 'studio'
                  ? [2.1, 3.35, 9.35]
                  : space
                    ? [3.2, 6.8, 8.6]
                    : [3.8, 5.5, 10.4]) as Point),
        );
      }
      camera.zoom = zoom * Math.min(1, camera.aspect / 1.45);
      camera.updateProjectionMatrix();
      controls.update();
      refresh();
    }
    const size = new ResizeObserver(() => {
      if (!el.clientWidth) return;
      renderer.setSize(el.clientWidth, el.clientHeight, false);
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.zoom = zoom * Math.min(1, camera.aspect / 1.45);
      camera.updateProjectionMatrix();
      refresh();
    });
    size.observe(el);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) refresh();
    });
    observer.observe(el);
    const lost = () => setFailed(true);
    el.addEventListener('webglcontextlost', lost);
    controls.addEventListener('change', refresh);
    view(0);
    api.current = { refresh, view };
    return () => {
      api.current = null;
      cancelAnimationFrame(frame);
      observer.disconnect();
      size.disconnect();
      controls.dispose();
      props.dispose();
      kit.dispose();
      grid.dispose();
      key.shadow.dispose();
      renderer.dispose();
      el.removeEventListener('webglcontextlost', lost);
    };
  }, [flat, failed, space, setting]);
  if (failed) return <>{children ?? (uz ? 'WebGL 2 talab qilinadi' : 'WebGL 2 required')}</>;
  return (
    <>
      <div className="row-wrap" style={{ gap: 6 }}>
        {children && (
          <button className="btn btn-secondary btn-sm" onClick={() => setFlat(!flat)}>
            {flat ? '3D' : uz ? '2D chizma' : '2D diagram'}
          </button>
        )}
        {!flat && (animate || freeze) && (
          <button className="btn btn-secondary btn-sm" onClick={() => pause(!freeze)}>
            {freeze ? (uz ? 'Davom' : 'Resume motion') : uz ? 'Pauza' : 'Pause motion'}
          </button>
        )}
        {!flat &&
          [0, 2, 3, -1, 1].map((n, j) => (
            <button key={n} className="btn btn-secondary btn-sm" onClick={() => api.current?.view(n)}>
              {(uz ? ['Tiklash', 'Old', 'Tepa', '−', '+'] : ['Reset view', 'Front', 'Top', '−', '+'])[j]}
            </button>
          ))}
      </div>
      {flat ? (
        children
      ) : (
        <div
          style={{
            background:
              setting === 'road'
                ? 'linear-gradient(#498bcc,#d6f0ff 54%,#afcf90 62%,#668f44)'
                : space
                  ? 'radial-gradient(ellipse at 35% 30%,#0b213f,#020615 72%)'
                  : setting === 'studio'
                    ? 'linear-gradient(135deg,#7396a5,#e3f3f7 55%,#82a3b1)'
                    : 'radial-gradient(ellipse at 45% 30%,#1b3950,#061322 85%)',
            borderRadius: 16,
            overflow: 'hidden',
          }}
        >
          <canvas
            ref={canvas}
            aria-label={uz ? '3D tajriba' : '3D experiment'}
            style={{ display: 'block', width: '100%', height: 'clamp(285px,35vw,455px)', cursor: 'grab' }}
          />
          <div
            style={{
              background: '#102438',
              padding: '7px 12px',
              textAlign: 'center',
              color: '#b7d5df',
              fontSize: 12,
            }}
          >
            {uz ? 'Aylantirish uchun suring · Masshtab shartli' : 'Drag to orbit · Schematic scale'}
          </div>
        </div>
      )}
    </>
  );
}
