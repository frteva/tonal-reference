import * as THREE from 'three';
import { Line2 } from 'three/addons/lines/Line2.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';
import { LineGeometry } from 'three/addons/lines/LineGeometry.js';

function createLineView(coordinates1: { x: number, y: number }, coordinate2: { x: number, y: number }, color: number = 0x0000ff, linewidth: number = 1) {

    const geometry = new LineGeometry();
    geometry.setPositions([
        coordinates1.x, coordinates1.y, -1,
        coordinate2.x, coordinate2.y, -1
    ]);

    const material = new LineMaterial({
        color: color,
        linewidth: linewidth,
        resolution: new THREE.Vector2(window.innerWidth, window.innerHeight)
    });

    const line = new Line2(geometry, material);

    return line;

}

export { createLineView };