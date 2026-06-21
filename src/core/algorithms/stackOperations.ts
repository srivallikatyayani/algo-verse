import type { AlgorithmGenerator } from '../engine/types';

export function* pushGenerator(STACK: number[], TOP: number, MAX: number, VAL: number): AlgorithmGenerator {
  const currentStack = [...STACK];
  yield {
    id: `push-start`,
    action: `Step 1: IF TOP == MAX - 1 PRINT "OVERFLOW"`,
    description: `We first check if the stack is full. TOP is ${TOP} and MAX is ${MAX}.`,
    activeNodes: [],
    visitedNodes: [],
    metadata: { TOP, MAX, VAL, STACK: [...currentStack], action: 'PUSH' }
  };

  if (TOP === MAX - 1) {
    yield {
      id: `push-overflow`,
      action: `Step 1: PRINT "OVERFLOW" AND EXIT`,
      description: `Stack is full. We cannot push any more elements.`,
      activeNodes: [],
      visitedNodes: [],
      metadata: { TOP, MAX, VAL, STACK: [...currentStack], overflow: true, action: 'PUSH' }
    };
    return;
  }

  yield {
    id: `push-increment`,
    action: `Step 2: SET TOP = TOP + 1`,
    description: `Stack is not full. We increment TOP from ${TOP} to ${TOP + 1}.`,
    activeNodes: [],
    visitedNodes: [],
    metadata: { TOP: TOP + 1, MAX, VAL, STACK: [...currentStack], action: 'PUSH' }
  };

  currentStack[TOP + 1] = VAL;

  yield {
    id: `push-insert`,
    action: `Step 3: SET STACK[TOP] = VAL`,
    description: `We insert the value ${VAL} at STACK[${TOP + 1}].`,
    activeNodes: [(TOP + 1).toString()],
    visitedNodes: [],
    metadata: { TOP: TOP + 1, MAX, VAL, STACK: [...currentStack], action: 'PUSH', pushIndex: TOP + 1 }
  };

  yield {
    id: `push-exit`,
    action: `Step 4: EXIT`,
    description: `Element ${VAL} successfully pushed onto the stack.`,
    activeNodes: [(TOP + 1).toString()],
    visitedNodes: [],
    metadata: { TOP: TOP + 1, MAX, VAL, STACK: [...currentStack], action: 'PUSH' }
  };
}

export function* popGenerator(STACK: number[], TOP: number, MAX: number): AlgorithmGenerator {
  const currentStack = [...STACK];
  yield {
    id: `pop-start`,
    action: `Step 1: IF TOP == -1 PRINT "UNDERFLOW"`,
    description: `We first check if the stack is empty. TOP is ${TOP}.`,
    activeNodes: [],
    visitedNodes: [],
    metadata: { TOP, MAX, STACK: [...currentStack], action: 'POP' }
  };

  if (TOP === -1) {
    yield {
      id: `pop-underflow`,
      action: `Step 1: PRINT "UNDERFLOW" AND EXIT`,
      description: `Stack is empty. We cannot pop any elements.`,
      activeNodes: [],
      visitedNodes: [],
      metadata: { TOP, MAX, STACK: [...currentStack], underflow: true, action: 'POP' }
    };
    return;
  }

  const VAL = currentStack[TOP];

  yield {
    id: `pop-read`,
    action: `Step 2: SET VAL = STACK[TOP]`,
    description: `We read the top element: STACK[${TOP}], which is ${VAL}.`,
    activeNodes: [TOP.toString()],
    visitedNodes: [],
    metadata: { TOP, MAX, VAL, STACK: [...currentStack], action: 'POP', popIndex: TOP }
  };

  yield {
    id: `pop-decrement`,
    action: `Step 3: SET TOP = TOP - 1`,
    description: `We decrement TOP from ${TOP} to ${TOP - 1}, logically removing the element.`,
    activeNodes: [],
    visitedNodes: [TOP.toString()],
    metadata: { TOP: TOP - 1, MAX, VAL, STACK: [...currentStack], action: 'POP', poppedIndex: TOP }
  };

  yield {
    id: `pop-exit`,
    action: `Step 4: EXIT`,
    description: `Element ${VAL} successfully popped from the stack.`,
    activeNodes: [],
    visitedNodes: [],
    metadata: { TOP: TOP - 1, MAX, VAL, STACK: [...currentStack], action: 'POP' }
  };
}

export function* peekGenerator(STACK: number[], TOP: number, MAX: number): AlgorithmGenerator {
  const currentStack = [...STACK];
  yield {
    id: `peek-start`,
    action: `IF TOP == -1 PRINT "STACK IS EMPTY"`,
    description: `Checking if the stack is empty. TOP is ${TOP}.`,
    activeNodes: [],
    visitedNodes: [],
    metadata: { TOP, MAX, STACK: [...currentStack], action: 'PEEK' }
  };

  if (TOP === -1) {
    yield {
      id: `peek-empty`,
      action: `PRINT "STACK IS EMPTY" AND EXIT`,
      description: `Stack is empty. No top element exists.`,
      activeNodes: [],
      visitedNodes: [],
      metadata: { TOP, MAX, STACK: [...currentStack], underflow: true, action: 'PEEK' }
    };
    return;
  }

  const VAL = currentStack[TOP];

  yield {
    id: `peek-read`,
    action: `RETURN STACK[TOP]`,
    description: `The top element is STACK[${TOP}], which is ${VAL}.`,
    activeNodes: [TOP.toString()],
    visitedNodes: [],
    metadata: { TOP, MAX, VAL, STACK: [...currentStack], action: 'PEEK' }
  };
}

export function* isEmptyGenerator(STACK: number[], TOP: number, MAX: number): AlgorithmGenerator {
  const currentStack = [...STACK];
  const isEmpty = TOP === -1;
  
  yield {
    id: `isempty-start`,
    action: `Step 1: Check TOP`,
    description: `To check if the stack is empty, we look at the TOP pointer.`,
    activeNodes: TOP >= 0 ? [TOP.toString()] : [],
    visitedNodes: [],
    metadata: { TOP, MAX, STACK: [...currentStack], action: 'ISEMPTY' }
  };

  yield {
    id: `isempty-check`,
    action: `Step 2: IF TOP == -1 RETURN TRUE ELSE RETURN FALSE`,
    description: `TOP is ${TOP}, which is ${isEmpty ? 'equal to' : 'not equal to'} -1. Result: ${isEmpty}.`,
    activeNodes: TOP >= 0 ? [TOP.toString()] : [],
    visitedNodes: [],
    metadata: { TOP, MAX, STACK: [...currentStack], action: 'ISEMPTY', result: isEmpty }
  };
}

export function* sizeGenerator(STACK: number[], TOP: number, MAX: number): AlgorithmGenerator {
  const currentStack = [...STACK];
  const size = TOP + 1;
  
  yield {
    id: `size-start`,
    action: `Step 1: Locate TOP`,
    description: `The size of the stack is determined by the index of the TOP pointer.`,
    activeNodes: TOP >= 0 ? [TOP.toString()] : [],
    visitedNodes: [],
    metadata: { TOP, MAX, STACK: [...currentStack], action: 'SIZE' }
  };

  yield {
    id: `size-check`,
    action: `Step 2: RETURN TOP + 1`,
    description: `TOP is ${TOP}, so the size is ${TOP} + 1 = ${size}.`,
    activeNodes: TOP >= 0 ? [TOP.toString()] : [],
    visitedNodes: [],
    metadata: { TOP, MAX, STACK: [...currentStack], action: 'SIZE', result: size }
  };
}
