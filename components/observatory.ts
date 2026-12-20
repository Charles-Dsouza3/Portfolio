import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const turn = Math.PI * 2;

// Small, local textures keep the cell grid and instrument markings sharp
// without loading a model or drawing hundreds of individual solar cells.
function paint(draw: (c: CanvasRenderingContext2D) => void) {
  const sheet = document.createElement("canvas");
  sheet.width = sheet.height = 512;
  draw(sheet.getContext("2d")!);
  const map = new T.CanvasTexture(sheet);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

function solarCells(c: CanvasRenderingContext2D) {
  c.fillStyle = "#bbd4ed";
  c.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 64) {
    for (let y = 0; y < 512; y += 128) {
      const cell = c.createLinearGradient(x, y, x + 60, y + 114);
      cell.addColorStop(0, "#19347e");
      cell.addColorStop(.56, "#132050");
      cell.addColorStop(1, "#3258ab");
      c.fillStyle = cell;
      c.beginPath();
      c.roundRect(x + 1, y + 2, 61, 123, 7);
      c.fill();
      c.fillStyle = "#9cd5ff36";
      for (let i = 6; i < 125; i += 5) c.fillRect(x + 2, y + i, 60, 1);
    }
  }
  c.fillStyle = "#ebb578";
  for (const x of [0, 254, 508]) c.fillRect(x, 0, 4, 512);
}

function optics(c: CanvasRenderingContext2D) {
  const glass = c.createRadialGradient(246, 258, 0, 256, 256, 256);
  ["#eefeff", "#52caff", "#124e9d", "#071123", "#172a55", "#081022",
    "#173e68", "#73daff", "#10182c"].forEach((color, i) => glass.addColorStop(i / 8, color));
  c.fillStyle = glass;
  c.fillRect(0, 0, 512, 512);
  c.fillStyle = "#e1faff82";
  c.beginPath();
  c.ellipse(155, 138, 80, 19, -.62, 0, turn);
  c.fill();
  c.fillStyle = "#ffffffc0";
  c.beginPath();
  c.arc(326, 345, 16, 0, turn);
  c.fill();
}

export function observatory(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power" });
  if (!context) return;
  const renderer = new T.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(29, 1, .1, 50);
  camera.position.z = 19;
  const craft = new T.Group();
  scene.add(craft);

  scene.add(new T.HemisphereLight(0xd5e4ff, 0x635987, .88));
  function light(color: number, intensity: number, x: number, y: number, z: number) {
    const lamp = new T.DirectionalLight(color, intensity);
    lamp.position.set(x, y, z);
    scene.add(lamp);
    return lamp;
  }
  light(0xfff4e2, 2.65, -4, 6, 4);
  light(0x92baff, .75, 3, -2, 4);
  const rim = light(0x79bfff, 4.2, 2, 3, -4);

  const metal = (color: number, shininess = 28) =>
    new T.MeshPhongMaterial({ color, specular: 0x879abe, shininess });
  const shell = metal(0xd6e0e8);
  const alloy = metal(0x627289, 16);
  const carbon = metal(0x182131);
  const foil = metal(0xdc8532, 12);
  foil.specular.set(0xffd285);
  const beacon = new T.MeshBasicMaterial({ color: 0x9af5ff });
  const pv = new T.MeshPhongMaterial({
    map: paint(solarCells), specular: 0x364b74, shininess: 23, side: T.DoubleSide,
  });
  const lens = new T.MeshBasicMaterial({ map: paint(optics) });
  const sign = new T.MeshBasicMaterial({ map: paint(c => {
    c.fillStyle = "#dae3eb";
    c.fillRect(0, 0, 512, 512);
    c.fillStyle = "#132036";
    c.font = "900 290px Arial";
    c.fillText("CD", 32, 326);
    c.fillStyle = "#2c63b2";
    c.fillRect(44, 368, 415, 44);
  }) });

  // Batch all rigid parts with the same finish on each independent joint.
  // Geometry is authored along the optical axis (+Z), in local coordinates.
  const parts = new Map<T.Group, Map<T.Material, T.BufferGeometry[]>>();
  function part(group: T.Group, material: T.Material, geo: T.BufferGeometry) {
    if (!parts.has(group)) parts.set(group, new Map());
    const surfaces = parts.get(group)!;
    if (!surfaces.has(material)) surfaces.set(material, []);
    surfaces.get(material)!.push(geo);
  }
  function drum(group: T.Group, material: T.Material, z: number, depth: number,
    radius: number, endRadius = radius, sides = 48) {
    part(group, material, new T.CylinderGeometry(endRadius, radius, depth, sides)
      .rotateX(Math.PI / 2).rotateZ(Math.PI / sides).translate(0, 0, z));
  }
  function joint(parent: T.Group, x: number, y: number, z: number) {
    const node = new T.Group();
    node.position.set(x, y, z);
    parent.add(node);
    return node;
  }

  // Insulated service module, ceramic armour and graphite cooling fins.
  drum(craft, carbon, -.12, 1.84, .73, .73, 12);
  drum(craft, foil, -.74, .43, .84, .84, 16);
  drum(craft, alloy, -1, .12, .89, .89, 16);
  drum(craft, carbon, -1.14, .22, .67, .72, 12);
  drum(craft, shell, -.38, .28, .91, .91, 12);
  for (let i = 0; i < 12; i++) {
    const angle = i * turn / 12;
    part(craft, alloy, new T.BoxGeometry(.05, .06, .43).translate(0, .82, -.74).rotateZ(angle));
    part(craft, shell, new T.BoxGeometry(.43, .12, .69).translate(0, .757, .18).rotateZ(angle));
    part(craft, carbon, new T.BoxGeometry(.22, .027, .1).translate(0, .812, .37).rotateZ(angle));
    part(craft, i % 3 === 0 ? beacon : alloy,
      new T.BoxGeometry(.15, .028, .029).translate(0, .817, .37).rotateZ(angle));
  }
  for (const angle of [0, Math.PI / 2, -Math.PI / 2]) {
    part(craft, sign, new T.PlaneGeometry(.4, .4).rotateX(-Math.PI / 2)
      .translate(0, .822, .06).rotateZ(angle));
  }
  for (let i = 0; i < 4; i++) drum(craft, alloy, .55 + i * .065, .033, .79 - i * .035);
  drum(craft, foil, .79, .09, .67);

  const tube = joint(craft, 0, 0, .81);
  drum(tube, carbon, -.21, .7, .59);
  drum(tube, alloy, .13, .12, .64);
  drum(tube, shell, .29, .22, .69, .73, 16);
  drum(tube, carbon, .418, .065, .69);
  drum(tube, foil, .45, .046, .568);
  drum(tube, carbon, .478, .038, .51);
  part(tube, lens, new T.CircleGeometry(.46, 48).translate(0, 0, .5));
  // The break in the illuminated bezel echoes the C in the entrance mark.
  part(tube, beacon, new T.TorusGeometry(.61, .018, 6, 60, turn * .8)
    .rotateZ(turn * .1).translate(0, 0, .46));

  const wings = [-1, 1].map(side => {
    part(craft, alloy, new T.CylinderGeometry(.095, .095, .53, 12)
      .rotateZ(Math.PI / 2).translate(side * .96, 0, -.33));
    const hub = joint(craft, side * 1.15, 0, -.33);
    const inner = joint(hub, 0, 0, 0);
    const outer = joint(inner, side * 1.52, 0, .042);
    for (const panel of [inner, outer]) {
      const center = side * .76;
      part(panel, alloy, new T.BoxGeometry(1.48, 1.14, .05).translate(center, 0, 0));
      for (const face of [-1, 1]) {
        part(panel, pv, new T.PlaneGeometry(1.42, 1.08).translate(center, 0, face * .028));
      }
      for (const y of [-.42, .42]) {
        part(panel, foil, new T.CylinderGeometry(.067, .067, .21, 10).translate(0, y, 0));
      }
    }
    part(outer, beacon, new T.BoxGeometry(.04, .17, .068).translate(side * 1.497, 0, 0));
    const aerial = joint(craft, side * .48, .56, -.87);
    part(aerial, alloy, new T.CylinderGeometry(.012, .039, 1.16, 8).translate(0, .58, 0));
    part(aerial, beacon, new T.SphereGeometry(.052, 8, 6).translate(0, 1.17, 0));
    return { side, hub, inner, outer, aerial };
  });

  for (const [group, surfaces] of parts) {
    for (const [material, geometries] of surfaces) {
      group.add(new T.Mesh(mergeGeometries(geometries), material));
      geometries.forEach(geo => geo.dispose());
    }
  }
  parts.clear();

  const glow = new T.Sprite(new T.SpriteMaterial({
    map: paint(c => {
      const grad = c.createRadialGradient(256, 256, 0, 256, 256, 256);
      grad.addColorStop(0, "white");
      grad.addColorStop(.12, "#61eaffad");
      grad.addColorStop(.4, "#347dff40");
      grad.addColorStop(1, "#2766ff00");
      c.fillStyle = grad;
      c.fillRect(0, 0, 512, 512);
    }),
    transparent: true, depthWrite: false, blending: T.AdditiveBlending,
  }));
  glow.position.z = .56;
  tube.add(glow);
  const waves = [0, 1, 2].map(() => {
    const wave = new T.Mesh(new T.RingGeometry(.993, 1, 128),
      new T.MeshBasicMaterial({ transparent: true, side: T.DoubleSide, depthWrite: false }));
    tube.add(wave);
    return wave;
  });

  return {
    resize(size: number) { renderer.setSize(size, size, false); },
    render(pose: Pose, seconds: number, hover: number) {
      craft.rotation.set(pose.pitch, pose.yaw, pose.roll, "ZXY");
      for (const { hub, inner, outer, aerial, side } of wings) {
        hub.rotation.x = pose.tilt;
        inner.rotation.y = side * (1 - pose.wings) * 1.32;
        outer.rotation.y = -side * (1 - pose.tips) * 3;
        aerial.rotation.z = -side * (.35 + .35 * pose.antenna);
        aerial.scale.y = .06 + .94 * pose.antenna;
      }
      tube.position.z = .79 + pose.focus * .49;
      tube.rotation.z = pose.focus * 1.3 + hover * .45;
      const mint = document.documentElement.dataset.theme === "terminal";
      const paper = document.documentElement.dataset.theme === "paper";
      rim.color.set(mint ? 0x64ffcd : 0x79bfff);
      beacon.color.set(mint ? 0x88ffd7 : 0x9aeaff);
      glow.material.color.copy(beacon.color);
      glow.scale.setScalar(1.15 + hover * 1.6 + pose.signal * .7);
      glow.material.opacity = .42 + .25 * pose.focus + hover * .32;
      waves.forEach((wave, i) => {
        const phase = (seconds / 4.6 + i / waves.length) % 1;
        wave.visible = pose.signal > .01;
        wave.position.z = .56 + phase * 1.2;
        wave.scale.setScalar(.6 + phase * 2.6);
        wave.material.color.set(paper ? 0x214dbd : mint ? 0x88ffd7 : 0x91d8ff);
        wave.material.opacity = Math.sin(phase * Math.PI) * pose.signal * .52;
      });
      renderer.render(scene, camera);
    },
    dispose() {
      const materials = new Set<T.MeshPhongMaterial | T.MeshBasicMaterial | T.SpriteMaterial>();
      scene.traverse(obj => {
        if (obj instanceof T.Mesh || obj instanceof T.Sprite) {
          obj.geometry.dispose();
          materials.add(obj.material);
        }
      });
      materials.forEach(m => { m.map?.dispose(); m.dispose(); });
      renderer.dispose();
    },
  };
}

export type Pose = {
  pitch: number; yaw: number; roll: number; tilt: number;
  wings: number; tips: number; focus: number; antenna: number; signal: number;
};
