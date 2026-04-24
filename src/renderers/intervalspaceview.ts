import * as THREE from 'three';
import { intervalSpace } from "../core/intervalspaces";
import { noteCoordinates } from '../core/circle';
import { createLineView } from './line';

function createIntervalSpaceView(interval: number, offset: number, division: number, radius: number) {

    const intervalSpaceGroup = new THREE.Group();

    const pairs = intervalSpace(interval, offset, division);

   pairs.forEach(notepair => {
        const note1 = noteCoordinates(notepair[0], division, radius);
        const note2 = noteCoordinates(notepair[1], division, radius);
        const lineView = createLineView(note1, note2, 0xeeeeee);
        intervalSpaceGroup.add(lineView);
    });

    return intervalSpaceGroup;
}

export { createIntervalSpaceView };