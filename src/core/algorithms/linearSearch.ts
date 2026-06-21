import type { AlgorithmGenerator } from '../engine/types';

export function* linearSearchGenerator(LA: number[], VAL: number): AlgorithmGenerator {
  let POS = -1;
  let I = 0;
  const UB = LA.length - 1;

  yield {
    id: `start`,
    action: `Step 1: [Initialize] SET POS = -1, I = 0`,
    description: `Begin Linear Search. We initialize our variables. POS tracks where we found the value (-1 means not found yet). I is our counter.`,
    activeNodes: [],
    visitedNodes: [],
    metadata: { POS, I, VAL }
  };

  while (I <= UB) {
    yield {
      id: `loop-${I}`,
      action: `Step 2 & 3: Repeat while I <= UB. Compare LA[I] with VAL`,
      description: `We check if the element at index ${I} (value ${LA[I]}) equals our target value (${VAL}).`,
      activeNodes: [I.toString()],
      visitedNodes: Array.from({ length: I }, (_, idx) => idx.toString()),
      metadata: { POS, I, VAL }
    };

    if (LA[I] === VAL) {
      POS = I;
      yield {
        id: `found-${I}`,
        action: `IF LA[I] == VAL: SET POS = I. Go to Step 5`,
        description: `Match found! We update POS to ${I} and break out of the loop.`,
        activeNodes: [I.toString()],
        visitedNodes: Array.from({ length: I }, (_, idx) => idx.toString()),
        metadata: { POS, I, VAL, found: true }
      };
      break;
    }

    yield {
      id: `increment-${I}`,
      action: `SET I = I + 1`,
      description: `Not a match. We increment I to move to the next element.`,
      activeNodes: [],
      visitedNodes: Array.from({ length: I + 1 }, (_, idx) => idx.toString()),
      metadata: { POS, I: I + 1, VAL }
    };
    
    I++;
  }

  if (POS === -1) {
    yield {
      id: `not-found`,
      action: `Step 4: IF POS == -1 PRINT "VALUE IS NOT PRESENT"`,
      description: `We have reached the end of the array and POS is still -1. The value is not in the array.`,
      activeNodes: [],
      visitedNodes: Array.from({ length: UB + 1 }, (_, idx) => idx.toString()),
      metadata: { POS, I, VAL, notFound: true }
    };
  }

  yield {
    id: `exit`,
    action: `Step 5: EXIT`,
    description: POS !== -1 
      ? `Algorithm terminates. Value ${VAL} was successfully found at position ${POS}.`
      : `Algorithm terminates without finding the value.`,
    activeNodes: POS !== -1 ? [POS.toString()] : [],
    visitedNodes: Array.from({ length: I }, (_, idx) => idx.toString()),
    metadata: { POS, I, VAL }
  };
}
