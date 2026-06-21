import type { AlgorithmGenerator } from '../engine/types';

export function* enqueueGenerator(QUEUE: number[], FRONT: number, REAR: number, MAX: number, VAL: number): AlgorithmGenerator {
  yield {
    id: 'enq-1',
    action: 'Step 1: IF REAR == MAX - 1',
    description: `Checking for OVERFLOW. REAR is ${REAR}, MAX - 1 is ${MAX - 1}.`,
    activeNodes: [],
    visitedNodes: [],
    metadata: { FRONT, REAR, MAX, VAL, action: 'ENQUEUE' }
  };

  if (REAR === MAX - 1) {
    yield {
      id: 'enq-overflow',
      action: 'Write OVERFLOW',
      description: `REAR has reached the maximum size. Queue is full (OVERFLOW). Cannot insert.`,
      activeNodes: [],
      visitedNodes: [],
      metadata: { FRONT, REAR, MAX, VAL, action: 'ENQUEUE', overflow: true }
    };
    return;
  }

  yield {
    id: 'enq-2',
    action: 'Step 2: IF FRONT == -1 and REAR == -1',
    description: `Checking if the queue is initially empty. FRONT is ${FRONT}, REAR is ${REAR}.`,
    activeNodes: [],
    visitedNodes: [],
    metadata: { FRONT, REAR, MAX, VAL, action: 'ENQUEUE' }
  };

  let newFront = FRONT;
  let newRear = REAR;

  if (FRONT === -1 && REAR === -1) {
    newFront = 0;
    newRear = 0;
    yield {
      id: 'enq-init',
      action: 'SET FRONT = 0, SET REAR = 0',
      description: `Queue was empty. Initializing FRONT and REAR to 0.`,
      activeNodes: [],
      visitedNodes: [],
      metadata: { FRONT: newFront, REAR: newRear, MAX, VAL, action: 'ENQUEUE' }
    };
  } else {
    newRear = REAR + 1;
    yield {
      id: 'enq-inc',
      action: 'SET REAR = REAR + 1',
      description: `Queue is not empty. Incrementing REAR to point to the next available position (${newRear}).`,
      activeNodes: [],
      visitedNodes: [],
      metadata: { FRONT: newFront, REAR: newRear, MAX, VAL, action: 'ENQUEUE' }
    };
  }

  const newQueue = [...QUEUE];
  newQueue[newRear] = VAL;

  yield {
    id: 'enq-3',
    action: 'Step 3: SET QUEUE[REAR] = VAL',
    description: `Inserting ${VAL} at index ${newRear}.`,
    activeNodes: [newRear],
    visitedNodes: [],
    metadata: { FRONT: newFront, REAR: newRear, MAX, VAL, action: 'ENQUEUE', newQueue }
  };

  yield {
    id: 'enq-4',
    action: 'Step 4: EXIT',
    description: `Element inserted successfully.`,
    activeNodes: [],
    visitedNodes: [],
    metadata: { FRONT: newFront, REAR: newRear, MAX, VAL, action: 'ENQUEUE', newQueue }
  };
}

export function* dequeueGenerator(QUEUE: number[], FRONT: number, REAR: number, MAX: number): AlgorithmGenerator {
  yield {
    id: 'deq-1',
    action: 'Step 1: IF FRONT == -1 OR FRONT > REAR',
    description: `Checking for UNDERFLOW. FRONT is ${FRONT}, REAR is ${REAR}.`,
    activeNodes: [],
    visitedNodes: [],
    metadata: { FRONT, REAR, MAX, action: 'DEQUEUE' }
  };

  if (FRONT === -1 || FRONT > REAR) {
    yield {
      id: 'deq-underflow',
      action: 'Write UNDERFLOW',
      description: `Queue is empty (UNDERFLOW). Cannot remove element.`,
      activeNodes: [],
      visitedNodes: [],
      metadata: { FRONT, REAR, MAX, action: 'DEQUEUE', underflow: true }
    };
    return;
  }

  const VAL = QUEUE[FRONT];

  yield {
    id: 'deq-2',
    action: 'Step 2: SET VAL = QUEUE[FRONT]',
    description: `Extracting the value at FRONT (${VAL}).`,
    activeNodes: [FRONT],
    visitedNodes: [],
    metadata: { FRONT, REAR, MAX, VAL, action: 'DEQUEUE' }
  };

  const newFront = FRONT + 1;
  const newQueue = [...QUEUE];
  // In a real textbook array representation, the element stays in memory but is considered removed.
  // We'll visually represent it by maybe greying it out or just moving FRONT.
  // Actually, setting it to undefined or null helps the visualizer render it empty.
  newQueue[FRONT] = NaN; // We use NaN to denote an empty spot

  yield {
    id: 'deq-3',
    action: 'Step 3: SET FRONT = FRONT + 1',
    description: `Incrementing FRONT pointer to ${newFront}. The element is now dequeued.`,
    activeNodes: [],
    visitedNodes: [FRONT],
    metadata: { FRONT: newFront, REAR, MAX, VAL, action: 'DEQUEUE', newQueue }
  };

  yield {
    id: 'deq-4',
    action: 'Step 4: EXIT',
    description: `Dequeue operation complete.`,
    activeNodes: [],
    visitedNodes: [],
    metadata: { FRONT: newFront > REAR ? -1 : newFront, REAR: newFront > REAR ? -1 : REAR, MAX, VAL, action: 'DEQUEUE', newQueue } // Reset if empty
  };
}

export function* getFrontGenerator(QUEUE: number[], FRONT: number, REAR: number, MAX: number): AlgorithmGenerator {
  yield {
    id: 'gf-1', action: 'Step 1: IF FRONT == -1 OR FRONT > REAR', description: `Check if Queue is empty.`,
    activeNodes: [], visitedNodes: [], metadata: { FRONT, REAR, MAX, action: 'GET_FRONT' }
  };

  if (FRONT === -1 || FRONT > REAR) {
    yield {
      id: 'gf-empty', action: 'Write "QUEUE IS EMPTY"', description: `Queue is empty.`,
      activeNodes: [], visitedNodes: [], metadata: { FRONT, REAR, MAX, action: 'GET_FRONT' }
    };
    return;
  }

  const VAL = QUEUE[FRONT];
  yield {
    id: 'gf-2', action: 'Step 2: SET VAL = QUEUE[FRONT]', description: `The value at the FRONT index ${FRONT} is ${VAL}.`,
    activeNodes: [FRONT], visitedNodes: [], metadata: { FRONT, REAR, MAX, VAL, action: 'GET_FRONT' }
  };

  yield {
    id: 'gf-3', action: 'Step 3: RETURN VAL', description: `Returning FRONT value ${VAL}.`,
    activeNodes: [FRONT], visitedNodes: [], metadata: { FRONT, REAR, MAX, VAL, action: 'GET_FRONT' }
  };
}

export function* getRearGenerator(QUEUE: number[], FRONT: number, REAR: number, MAX: number): AlgorithmGenerator {
  yield {
    id: 'gr-1', action: 'Step 1: IF FRONT == -1 OR FRONT > REAR', description: `Check if Queue is empty.`,
    activeNodes: [], visitedNodes: [], metadata: { FRONT, REAR, MAX, action: 'GET_REAR' }
  };

  if (FRONT === -1 || FRONT > REAR) {
    yield {
      id: 'gr-empty', action: 'Write "QUEUE IS EMPTY"', description: `Queue is empty.`,
      activeNodes: [], visitedNodes: [], metadata: { FRONT, REAR, MAX, action: 'GET_REAR' }
    };
    return;
  }

  const VAL = QUEUE[REAR];
  yield {
    id: 'gr-2', action: 'Step 2: SET VAL = QUEUE[REAR]', description: `The value at the REAR index ${REAR} is ${VAL}.`,
    activeNodes: [REAR], visitedNodes: [], metadata: { FRONT, REAR, MAX, VAL, action: 'GET_REAR' }
  };

  yield {
    id: 'gr-3', action: 'Step 3: RETURN VAL', description: `Returning REAR value ${VAL}.`,
    activeNodes: [REAR], visitedNodes: [], metadata: { FRONT, REAR, MAX, VAL, action: 'GET_REAR' }
  };
}

export function* isEmptyGenerator(FRONT: number, REAR: number): AlgorithmGenerator {
  yield {
    id: 'ie-1', action: 'Step 1: IF FRONT == -1 OR FRONT > REAR', description: `Checking emptiness condition.`,
    activeNodes: [], visitedNodes: [], metadata: { FRONT, REAR, action: 'IS_EMPTY' }
  };

  if (FRONT === -1 || FRONT > REAR) {
    yield {
      id: 'ie-true', action: 'RETURN TRUE', description: `Condition met. Queue is empty.`,
      activeNodes: [], visitedNodes: [], metadata: { FRONT, REAR, result: 'TRUE', action: 'IS_EMPTY' }
    };
  } else {
    yield {
      id: 'ie-false', action: 'RETURN FALSE', description: `Condition not met. Queue has elements.`,
      activeNodes: [], visitedNodes: [], metadata: { FRONT, REAR, result: 'FALSE', action: 'IS_EMPTY' }
    };
  }
}

export function* sizeGenerator(FRONT: number, REAR: number): AlgorithmGenerator {
  yield {
    id: 'sz-1', action: 'Step 1: IF FRONT == -1 OR FRONT > REAR', description: `Check if Queue is empty.`,
    activeNodes: [], visitedNodes: [], metadata: { FRONT, REAR, action: 'SIZE' }
  };

  if (FRONT === -1 || FRONT > REAR) {
    yield {
      id: 'sz-0', action: 'RETURN 0', description: `Queue is empty. Size is 0.`,
      activeNodes: [], visitedNodes: [], metadata: { FRONT, REAR, result: 0, action: 'SIZE' }
    };
  } else {
    const size = (REAR - FRONT) + 1;
    yield {
      id: 'sz-calc', action: 'RETURN (REAR - FRONT) + 1', description: `Calculating elements between FRONT and REAR: (${REAR} - ${FRONT}) + 1 = ${size}.`,
      activeNodes: [], visitedNodes: [], metadata: { FRONT, REAR, result: size, action: 'SIZE' }
    };
  }
}
