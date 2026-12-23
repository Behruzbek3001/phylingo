import * as T from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import vehicle from './assets/italia.glb?url';
import globe from './assets/earth_atmos_2048.jpg';
import clouds from './assets/earth_clouds_1024.png';
import lunar from './assets/moon_1024.jpg';

export type Setting = 'road' | 'space' | 'studio' | 'bench';
export function world(scene: T.Scene, renderer: T.WebGLRenderer, setting: Setting, refresh: () => void) {
  const base = new T.Group();
  scene.add(base);
  let disposed = false;
  const textures: T.Texture[] = [];
  const load = (url: string) => {
    const tex = new T.TextureLoader().load(url, () => {
      if (!disposed) refresh();
    });
    tex.colorSpace = T.SRGBColorSpace;
    textures.push(tex);
    return tex;
  };
  const make = (geometry: T.BufferGeometry, material: T.Material, parent: T.Object3D = base) => {
    const obj = new T.Mesh(geometry, material);
    parent.add(obj);
    return obj;
  };
  const block = (x: number, y: number, z: number, w: number, h: number, d: number, c: string) => {
    const o = make(new T.BoxGeometry(w, h, d), new T.MeshStandardMaterial({ color: c }));
    o.position.set(x, y, z);
    o.receiveShadow = true;
    return o;
  };
  const vehicles: T.Group[] = [];
  const markings: T.Mesh[] = [];
  let lighting: T.WebGLRenderTarget | undefined;
  const env = () => {
    const room = new RoomEnvironment(),
      pm = new T.PMREMGenerator(renderer);
    lighting = pm.fromScene(room, 0.035);
    scene.environment = lighting.texture;
    scene.environmentIntensity = 0.55;
    room.dispose();
    pm.dispose();
  };
  if (setting === 'road') {
    env();
    scene.fog = new T.FogExp2(0xe0f1fe, 0.035);
    block(0, -0.12, 0, 150, 0.22, 7, '#3c4148');
    for (const side of [-1, 1]) {
      block(0, -0.16, side * 15, 140, 0.23, 23, '#739852');
      block(0, 0.004, side * 2.8, 110, 0.01, 0.09, '#fffce8');
      block(0, 0.38, side * 3.5, 110, 0.18, 0.09, '#b8bdc1');
      for (let i = -14; i <= 14; i++) {
        const x = i * 3;
        markings.push(block(x, 0.006, side * 1.65, 1.4, 0.012, 0.075, '#fffaf2'));
        block(x, 0.16, side * 3.5, 0.1, 0.52, 0.1, '#87929a');
        const size = 1.4 + 1.3 * Math.sin(i * 17) ** 2;
        const tree = make(
          new T.ConeGeometry(size * 0.32, size, 12),
          new T.MeshStandardMaterial({ color: i % 2 ? '#30574a' : '#346f53' }),
        );
        tree.position.set(x, size * 0.52, side * (7 + Math.abs(i % 4)));
      }
    }
    const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
    loader.load(vehicle, ({ scene: model }) => {
      if (disposed) {
        release(model);
        return;
      }
      model.traverse((obj) => {
        if (!(obj instanceof T.Mesh)) return;
        obj.castShadow = true;
        obj.receiveShadow = true;
        if (obj.name === 'body')
          obj.material = new T.MeshPhysicalMaterial({
            color: 0xd71313,
            metalness: 0.52,
            roughness: 0.25,
            clearcoat: 1,
          });
        if (obj.name === 'glass')
          obj.material = new T.MeshPhysicalMaterial({
            color: 0x213347,
            metalness: 0.18,
            roughness: 0.1,
            transparent: true,
            opacity: 0.76,
          });
      });
      model.rotation.y = -Math.PI / 2;
      const bounds = new T.Box3().setFromObject(model);
      model.position.x = -(bounds.max.x + bounds.min.x) / 2;
      model.position.y = -bounds.min.y + 0.014;
      const parent = new T.Group();
      parent.add(model);
      parent.userData.length = bounds.max.x - bounds.min.x;
      vehicles.push(parent);
      base.add(parent);
      refresh();
    });
  }
  function car(x: number, length: number, travel: number, index = 0) {
    if (!vehicles.length) return;
    if (!vehicles[index]) {
      const second = vehicles[0].clone(true);
      vehicles.push(second);
      base.add(second);
      const body = second.getObjectByName('body') as T.Mesh;
      if (body)
        body.material = new T.MeshPhysicalMaterial({
          color: 0x186ab7,
          metalness: 0.48,
          roughness: 0.3,
          clearcoat: 1,
        });
    }
    const model = vehicles[index];
    model.position.x = x;
    model.scale.setScalar(length / model.userData.length);
    if (index) model.rotation.y = Math.PI;
    for (const id of ['fl', 'fr', 'rl', 'rr']) {
      const wheel = model.getObjectByName('wheel_' + id);
      if (wheel) wheel.rotation.x = (-travel / (0.356 * model.scale.x)) * (index ? -1 : 1);
    }
    if (!index) markings.forEach((m, i) => (m.position.x = ((i % 29) - 14) * 3 - ((travel - x) % 3)));
  }
  if (setting === 'space') {
    const p = [];
    for (let i = 0; i < 2400; i++) {
      const a = i * 2.399963,
        b = Math.acos(1 - (2 * (i + 0.5)) / 2400);
      p.push(43 * Math.cos(a) * Math.sin(b), 43 * Math.cos(b), 43 * Math.sin(a) * Math.sin(b));
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(p, 3));
    base.add(
      new T.Points(g, new T.PointsMaterial({ size: 0.067, color: 0xcfe6ff, transparent: true, opacity: 0.73 })),
    );
  }
  let earth: T.Mesh | undefined, moon: T.Mesh | undefined;
  function planet(x: number, y: number, z: number, r: number, isMoon = false, angle = 0) {
    if (!isMoon && !earth) {
      earth = make(
        new T.SphereGeometry(1, 96, 64),
        new T.MeshStandardMaterial({ map: load(globe), roughness: 0.85 }),
      );
      make(
        new T.SphereGeometry(1.014, 80, 48),
        new T.MeshPhongMaterial({ map: load(clouds), transparent: true, opacity: 0.66, depthWrite: false }),
        earth,
      );
      make(
        new T.SphereGeometry(1.04, 64, 48),
        new T.ShaderMaterial({
          vertexShader:
            'varying vec3 n;varying vec3 v;void main(){n=normalMatrix*normal;vec4 p=modelViewMatrix*vec4(position,1.);v=-p.xyz;gl_Position=projectionMatrix*p;}',
          fragmentShader:
            'varying vec3 n;varying vec3 v;void main(){float a=1.-abs(dot(normalize(v),normalize(n)));gl_FragColor=vec4(.24,.68,1.,.8*pow(a,3.));}',
          transparent: true,
          depthWrite: false,
          blending: T.AdditiveBlending,
        }),
        earth,
      );
    }
    if (isMoon && !moon)
      moon = make(new T.SphereGeometry(1, 64, 40), new T.MeshStandardMaterial({ map: load(lunar), roughness: 1 }));
    const p = (isMoon ? moon : earth)!;
    p.position.set(x, y, z);
    p.scale.setScalar(r);
    p.rotation.y = angle - 0.9;
  }
  function release(root: T.Object3D) {
    root.traverse((m) => {
      if (m instanceof T.Mesh || m instanceof T.Points) {
        m.geometry.dispose();
        for (const mat of [m.material].flat()) {
          mat.map?.dispose();
          mat.dispose();
        }
      }
    });
  }
  return {
    car,
    planet,
    dispose() {
      disposed = true;
      lighting?.dispose();
      textures.forEach((t) => t.dispose());
      release(base);
    },
  };
}
