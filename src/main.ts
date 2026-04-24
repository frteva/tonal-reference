import * as THREE from 'three';
import { createCircleView } from './renderers/circleview';
import { activeNotes } from './input/keyboard';
import { createLineView } from './renderers/line';
import { noteCoordinates } from './core/circle';
import { createIntervalSpaceView } from './renderers/intervalspaceview';


const RADIUS = 1;
const DIVISION = 12;

// Scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xffffff)

// Camera
const camera = new THREE.OrthographicCamera( -2*window.innerWidth / window.innerHeight, 2*window.innerWidth / window.innerHeight, 2, -2, 0.1, 100);
camera.position.z = 1;

// Circle
const circleView = createCircleView(DIVISION, RADIUS);
scene.add(circleView);


// interval spaces

// +6
const interval60 = createIntervalSpaceView(6, 0, DIVISION, RADIUS);
scene.add(interval60);

const interval61 = createIntervalSpaceView(6, 1, DIVISION, RADIUS);
scene.add(interval61);

const interval62 = createIntervalSpaceView(6, 2, DIVISION, RADIUS);
scene.add(interval62);

const interval63 = createIntervalSpaceView(6, 3, DIVISION, RADIUS);
scene.add(interval63);

const interval64 = createIntervalSpaceView(6, 4, DIVISION, RADIUS);
scene.add(interval64);

const interval65 = createIntervalSpaceView(6, 5, DIVISION, RADIUS);
scene.add(interval65);

// +5

const interval5 = createIntervalSpaceView(5, 0, DIVISION, RADIUS);
scene.add(interval5);

// +4

const interval40 = createIntervalSpaceView(4, 0, DIVISION, RADIUS);
scene.add(interval40);

const interval41 = createIntervalSpaceView(4, 1, DIVISION, RADIUS);
scene.add(interval41);

const interval42 = createIntervalSpaceView(4, 2, DIVISION, RADIUS);
scene.add(interval42);

const interval43 = createIntervalSpaceView(4, 2, DIVISION, RADIUS);
scene.add(interval43);

// +3

const interval30 = createIntervalSpaceView(3, 0, DIVISION, RADIUS);
scene.add(interval30);

const interval31 = createIntervalSpaceView(3, 1, DIVISION, RADIUS);
scene.add(interval31);

const interval32 = createIntervalSpaceView(3, 2, DIVISION, RADIUS);
scene.add(interval32);

// + 2

const interval20 = createIntervalSpaceView(2, 0, DIVISION, RADIUS);
scene.add(interval20);

const interval21 = createIntervalSpaceView(2, 1, DIVISION, RADIUS);
scene.add(interval21);

// +1

const interval1 = createIntervalSpaceView(1, 0, DIVISION, RADIUS);
scene.add(interval1);




// Active Circles
function activeCircleColors() {
  if (!circleView) return;
  circleView.children.forEach((circle, index) => {
    const material = (circle as THREE.Mesh).material as THREE.MeshBasicMaterial;
    if (activeNotes.has(index)) {
      material.color.set(0xf5671b); // Rouge si la note est active
    } else {
      material.color.set(0xcccccc); // Gris sinon
    }
  });
}

// Active Lines

const lineViews =new THREE.Group();

const activeLineView = () => {
  lineViews.clear(); // Vider le groupe de lignesJ
  let activeNotesArray = [...activeNotes];
  for (let i = 0; i < activeNotesArray.length; i++) {
    for(let j = i+1; j < activeNotesArray.length; j++) {
      let x = noteCoordinates(activeNotesArray[i], DIVISION, RADIUS);
      let y = noteCoordinates(activeNotesArray[j], DIVISION, RADIUS);
      const lineView = createLineView(x, y, 0xffdcc9, 2);
      lineViews.add(lineView);
    }
  }
  scene.add(lineViews);
}



// Renderer
const renderer = new THREE.WebGLRenderer();
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize( window.innerWidth, window.innerHeight );
document.querySelector('#app').appendChild( renderer.domElement );

function animate( time ) {
  activeCircleColors();
  activeLineView();
  renderer.render( scene, camera );
}

renderer.setAnimationLoop( animate );

window.addEventListener('resize', () => {
  // 1. Recalculer le ratio d'aspect (même formule que tu as déjà)
  const aspect = window.innerWidth / window.innerHeight;
  // 2. Mettre à jour camera.left et camera.right avec le nouveau ratio
  camera.left = -2 * aspect;
  camera.right = 2 * aspect;
  // 3. Appeler camera.updateProjectionMatrix()
  camera.updateProjectionMatrix();
  // 4. Appeler renderer.setSize() avec les nouvelles dimensions de la fenêtre
  renderer.setSize( window.innerWidth, window.innerHeight );
});

export { RADIUS, DIVISION };