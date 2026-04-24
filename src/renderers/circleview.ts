import * as THREE from 'three';
import { noteCoordinates } from '../core/circle';


function createCircleView(division: number, radius: number) {

    const noteGroup = new THREE.Group();

    for (let note = 0; note < division; note++) {
        const { x, y } = noteCoordinates(note, division, radius);

        let geometry;

        if(division==12) {
            geometry = new THREE.CircleGeometry(0.04, 32);
        }
        if(division==24) {
            geometry = new THREE.CircleGeometry(0.02, 32);
        }
        const material = new THREE.MeshBasicMaterial({ color: 0x888888 });
        const circle = new THREE.Mesh(geometry, material);
        circle.position.set(x, y, 0);
        noteGroup.add(circle);
    }

    return noteGroup;
}

export { createCircleView};