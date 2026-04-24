const keyMap: Record<string, number> = {
    'a': 0,   // C
    'w': 1,   // C#
    's': 2,   // D
    'e': 3,   // D#
    'd': 4,   // E
    'f': 5,   // F
    't': 6,   // F#
    'g': 7,   // G
    'z': 8,   // G#
    'h': 9,   // A
    'u': 10,  // A#
    'j': 11   // B
};

const activeNotes = new Set<number>();

document.body.addEventListener('keydown', (event) => {
    if (event.repeat) return; // Ignore les répétitions de touches
    const note = keyMap[event.key];
    if (note !== undefined) {
        console.log('Note:', note);
        activeNotes.add(note);
    }
});

document.body.addEventListener('keyup', (event) => {
    const note = keyMap[event.key];
    if (note !== undefined) {
        activeNotes.delete(note);
    }
});

export { activeNotes };