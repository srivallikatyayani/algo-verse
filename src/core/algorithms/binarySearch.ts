import type { AlgorithmGenerator } from '../engine/types';

export function* binarySearchGenerator(LA: number[], VAL: number): AlgorithmGenerator {
  let BEG = 0;
  let END = LA.length - 1;
  let POS = -1;
  let MID = -1;

  yield {
    id: `start`,
    action: `Step 1: [Initialize] SET BEG = lower_bound, END = upper_bound, POS = -1`,
    description: `We initialize our bounds. BEG is set to the first index (${BEG}) and END is set to the last index (${END}). POS tracks where we found the value.`,
    activeNodes: [],
    visitedNodes: [],
    metadata: { BEG, END, MID: null, POS, VAL }
  };

  while (BEG <= END) {
    yield {
      id: `loop-start-${BEG}-${END}`,
      action: `Step 2: Repeat Steps 3 and 4 while BEG <= END`,
      description: `Since BEG (${BEG}) is less than or equal to END (${END}), we continue the search.`,
      activeNodes: [],
      visitedNodes: [],
      metadata: { BEG, END, MID: null, POS, VAL }
    };

    MID = Math.floor((BEG + END) / 2);
    
    yield {
      id: `calc-mid-${MID}`,
      action: `Step 3: SET MID = (BEG + END)/2`,
      description: `We calculate the middle index: (${BEG} + ${END}) / 2 = ${MID}. We will check LA[${MID}] which is ${LA[MID]}.`,
      activeNodes: [MID.toString()],
      visitedNodes: [],
      metadata: { BEG, END, MID, POS, VAL }
    };

    if (LA[MID] === VAL) {
      POS = MID;
      yield {
        id: `found-${MID}`,
        action: `Step 4: IF VAL == LA[MID] SET POS = MID, Go to Step 6`,
        description: `Match found! ${LA[MID]} equals our target ${VAL}. We set POS to ${MID} and break the loop.`,
        activeNodes: [MID.toString()],
        visitedNodes: [],
        metadata: { BEG, END, MID, POS, VAL, found: true }
      };
      break;
    }

    if (VAL < LA[MID]) {
      yield {
        id: `go-left-${MID}`,
        action: `Step 4: ELSE IF VAL < LA[MID] SET END = MID - 1`,
        description: `Our target ${VAL} is less than LA[${MID}] (${LA[MID]}). It must be in the left half, so we update END to ${MID - 1}.`,
        activeNodes: [MID.toString()],
        visitedNodes: Array.from({ length: LA.length - MID }, (_, idx) => (MID + idx).toString()),
        metadata: { BEG, END, MID, POS, VAL }
      };
      END = MID - 1;
    } else {
      yield {
        id: `go-right-${MID}`,
        action: `Step 4: ELSE SET BEG = MID + 1`,
        description: `Our target ${VAL} is greater than LA[${MID}] (${LA[MID]}). It must be in the right half, so we update BEG to ${MID + 1}.`,
        activeNodes: [MID.toString()],
        visitedNodes: Array.from({ length: MID + 1 - BEG }, (_, idx) => (BEG + idx).toString()),
        metadata: { BEG, END, MID, POS, VAL }
      };
      BEG = MID + 1;
    }
  }

  if (POS === -1) {
    yield {
      id: `not-found`,
      action: `Step 5: IF POS == -1 PRINT "VALUE IS NOT PRESENT IN THE ARRAY"`,
      description: `The loop finished and we haven't found the value (BEG > END). Target ${VAL} is not in the array.`,
      activeNodes: [],
      visitedNodes: Array.from({ length: LA.length }, (_, idx) => idx.toString()),
      metadata: { BEG, END, MID, POS, VAL, notFound: true }
    };
  }

  yield {
    id: `exit`,
    action: `Step 6: EXIT`,
    description: POS !== -1 
      ? `Algorithm terminates. Value ${VAL} was successfully found at position ${POS}.`
      : `Algorithm terminates without finding the value.`,
    activeNodes: POS !== -1 ? [POS.toString()] : [],
    visitedNodes: [],
    metadata: { BEG, END, MID, POS, VAL }
  };
}
