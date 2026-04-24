function noteCoordinates(note: number, division: number, radius: number) {

    const angle = (note / division) * 2 * Math.PI - Math.PI/2 - (2/division)* 2 * Math.PI; // Décale le D à 90° (3/4 de 360°)
    const x = Math.cos(-angle) * radius;
    const y = Math.sin(-angle) * radius;

    return { x, y };

}

export { noteCoordinates };