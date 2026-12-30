import * as THREE from "three";

// The cutouts are part of the Zeconic mark. Keep them independent so that
// depth, reflections and the opening of each plate agree as the camera turns.
const profiles = [
  [
    [0, 0],
    [39, 38],
    [391, 38],
    [430, 0],
    [430, 101],
    [140, 391],
    [389, 391],
    [389, 358],
    [430, 317],
    [430, 490],
    [391, 452],
    [39, 452],
    [0, 490],
    [0, 389],
    [290, 99],
    [41, 99],
    [41, 132],
    [0, 173],
  ],
  [
    [0, 251],
    [112, 139],
    [160, 139],
    [0, 299],
  ],
  [
    [270, 351],
    [430, 191],
    [430, 239],
    [318, 351],
  ],
];

const vertexShader = `
varying vec3 vLocal;
varying vec3 vNormalView;
varying vec3 vView;
varying float vFlat;
void main(){
  vec4 mv=modelViewMatrix*vec4(position,1.0);
  vLocal=position;
  vNormalView=normalMatrix*normal;
  vFlat=abs(normal.z);
  vView=-mv.xyz;
  gl_Position=projectionMatrix*mv;
}`;

// Analytic studio lights keep the reflections anchored in space without a
// downloaded HDR texture. The cut metal reflects long, narrow light panels.
const fragmentShader = `
varying vec3 vLocal;
varying vec3 vNormalView;
varying vec3 vView;
varying float vFlat;
uniform float plate;
uniform float phase;
float band(float x,float p,float width){float d=(x-p)/width; return exp(-d*d);}
void main(){
  vec3 n=normalize(vNormalView);
  vec3 eye=normalize(vView);
  vec3 r=reflect(-eye,n);
  vec2 p=vLocal.xy/490.;
  float t=phase;
  float y=.80*r.y-.50*r.x+.10*r.z;
  float x=r.x+.30*r.y;
  float s=y+.35*p.x-.51*p.y+.055*sin(6.*p.x+2.*p.y+t);
  vec3 silver=vec3(.84,.92,1.);
  vec3 blue=vec3(.13,.39,.92);
  vec3 dark=vec3(.027,.062,.12);
  float spec=band(s,.33,.06)+band(s,-.33,.042)+band(s,.82,.13)+.6*band(s,-.85,.04);
  vec3 rim=dark+.19*silver+blue*(.45+.44*sin(s*13.));
  rim+=silver*(.98*spec+.45*band(x,.14,.11)+.43*band(x,-.48,.20));
  rim*=.45+.55*smoothstep(-.45,.55,sin(s*18.+x*3.));
  float d=p.y-.47*p.x+.35*r.y+.21*r.x;
  vec3 face=vec3(.037,.083,.16);
  face+=vec3(.09,.20,.40)*band(d,-.31,.24);
  face+=vec3(.065,.14,.29)*band(d,.39,.15);
  face+=silver*(.47*band(d,.50,.055)+.24*band(d,-.46,.062)+.15*band(d,-.14,.14));
  face+=blue*(.42*band(d,.15,.029)+.15*band(d,.15,.11));
  face+=vec3(.25,.47,.9)*band(p.x-.2*r.x,-.33,.08);
  float grain=fract(sin(dot(floor(vLocal.xy*vec2(.18,1.9)),vec2(26.3,9.28)))*25491.);
  face+=grain*.026;
  vec3 col=mix(rim,face,step(.99995,vFlat));
  if(plate<.9){
    col=mix(vec3(.021,.055,.14),rim,.36+.45*plate);
    if(vFlat>.99995)col=vec3(.07,.15,.31)+.35*face;
    if(plate<.4)col+=vec3(.19,.32,.46);
  }
  gl_FragColor=vec4(col,1.);
}`;

export function createBrandModel(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  if (!context) return null;
  const renderer = new THREE.WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
  });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 10, 2200);
  const rig = new THREE.Group();
  scene.add(rig);
  const shapes = profiles.map((points) => {
    const path = new THREE.Shape(
      points.map(([x, y]) => new THREE.Vector2(x - 215, 245 - y)),
    );
    path.closePath();
    return path;
  });
  const phase = { value: 0 };
  const layers = [
    { depth: 20, bevel: 7, z: -54 },
    { depth: 5, bevel: 2, z: -25 },
    { depth: 12, bevel: 4, z: -6 },
    { depth: 24, bevel: 9, z: 23 },
  ].map(({ depth, bevel, z }, index) => {
    const geometry = new THREE.ExtrudeGeometry(shapes, {
      depth,
      bevelThickness: bevel,
      bevelSize: bevel,
      bevelSegments: 8,
      steps: 1,
    });
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: { plate: { value: [0.7, 0.25, 0.5, 1][index] }, phase },
    });
    const piece = new THREE.Mesh(geometry, material);
    rig.add(piece);
    return { piece, z };
  });
  let lastSize = 0;
  function resize() {
    // The beveled edges are already multisampled. Limit fill rate on phones.
    const pixelRatio = Math.min(
      canvas.clientWidth <= 420 ? 1.5 : 2,
      devicePixelRatio,
    );
    const side = Math.min(1400, Math.round(canvas.clientWidth * pixelRatio));
    if (side && lastSize !== side) renderer.setSize(side, side, false);
    lastSize = side;
  }
  resize();
  function render(seconds: number, x: number, y: number, travel: number) {
    phase.value = seconds * 0.42;
    const open = THREE.MathUtils.smoothstep(travel, 0, 0.68);
    camera.position.z = 1260 + open * 260;
    rig.rotation.set(
      0.055 + 0.052 * Math.sin(seconds * 0.55) - 0.13 * y + 0.12 * open,
      -0.33 + 0.12 * Math.sin(seconds * 0.44) + 0.195 * x - 0.78 * open,
      0.07 + 0.02 * Math.sin(seconds * 0.51) - open * 0.18,
    );
    layers.forEach(({ piece, z }, i) => {
      piece.position.z = z + (i - 1.5) * open * 78;
    });
    renderer.render(scene, camera);
  }
  return {
    render,
    resize,
    dispose() {
      layers.forEach(({ piece }) => {
        piece.geometry.dispose();
        piece.material.dispose();
      });
      renderer.dispose();
    },
  };
}
