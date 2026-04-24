function intervalSpace(interval: number, offset: number, division: number) {

    const pairs: number[][] = [];
    let current = offset;

    do {
        const next = (current + interval) % division;
        pairs.push([current, next]);
        current = next;
    } while (current !== offset);

    return pairs;
}

export { intervalSpace };