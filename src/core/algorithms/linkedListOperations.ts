import type { AlgorithmGenerator } from '../engine/types';

export interface LLNode {
  val: number;
  id: string;
}

// ---------------------------------------------------------
// SINGLY LINKED LIST OPERATIONS
// ---------------------------------------------------------

export function* traverseGenerator(nodes: LLNode[]): AlgorithmGenerator {
  yield {
    id: `traverse-start`,
    action: `Step 1: SET PTR = START`,
    description: `We initialize our pointer PTR to the START of the linked list.`,
    activeNodes: nodes.length > 0 ? [nodes[0].id] : [],
    visitedNodes: [],
    metadata: { PTR: nodes.length > 0 ? 0 : 'NULL', START: nodes.length > 0 ? 0 : 'NULL', action: 'TRAVERSE' }
  };

  let ptr = 0;
  while (ptr < nodes.length) {
    yield {
      id: `traverse-check-${ptr}`,
      action: `Step 2: Repeat while PTR != NULL`,
      description: `PTR is not NULL (it points to node with INFO=${nodes[ptr].val}). We continue the loop.`,
      activeNodes: [nodes[ptr].id],
      visitedNodes: nodes.slice(0, ptr).map(n => n.id),
      metadata: { PTR: ptr, START: 0, INFO: nodes[ptr].val, action: 'TRAVERSE' }
    };

    yield {
      id: `traverse-process-${ptr}`,
      action: `Step 3: Apply process to INFO[PTR]`,
      description: `We process the current node. Its value is ${nodes[ptr].val}.`,
      activeNodes: [nodes[ptr].id],
      visitedNodes: nodes.slice(0, ptr).map(n => n.id),
      metadata: { PTR: ptr, START: 0, INFO: nodes[ptr].val, action: 'TRAVERSE' }
    };

    yield {
      id: `traverse-advance-${ptr}`,
      action: `Step 4: SET PTR = NEXT[PTR]`,
      description: `We advance PTR to the next node in the list.`,
      activeNodes: [],
      visitedNodes: nodes.slice(0, ptr + 1).map(n => n.id),
      metadata: { PTR: ptr + 1 < nodes.length ? ptr + 1 : 'NULL', START: 0, action: 'TRAVERSE' }
    };
    
    ptr++;
  }

  yield {
    id: `traverse-end`,
    action: `Step 5: EXIT`,
    description: `PTR is NULL. We have reached the end of the list.`,
    activeNodes: [],
    visitedNodes: nodes.map(n => n.id),
    metadata: { PTR: 'NULL', START: nodes.length > 0 ? 0 : 'NULL', action: 'TRAVERSE' }
  };
}

export function* insertBeginningGenerator(nodes: LLNode[], val: number): AlgorithmGenerator {
  const newNodes = [...nodes];
  const newNode = { val, id: `node-${Date.now()}` };
  
  yield {
    id: 'insert-beg-1', action: 'Step 1-2: SET NEW_NODE = AVAIL', description: `We allocate memory for NEW_NODE.`,
    activeNodes: [], visitedNodes: [], metadata: { START: nodes.length > 0 ? 0 : 'NULL', NEW_NODE: newNode.val, action: 'INSERT_BEG' }
  };

  yield {
    id: 'insert-beg-2', action: 'Step 4: SET INFO[NEW_NODE] = VAL', description: `We store ${val} in the INFO part of NEW_NODE.`,
    activeNodes: [], visitedNodes: [], metadata: { START: nodes.length > 0 ? 0 : 'NULL', NEW_NODE: newNode.val, action: 'INSERT_BEG' }
  };

  yield {
    id: 'insert-beg-3', action: 'Step 5: SET NEXT[NEW_NODE] = START', description: `NEW_NODE points to the current START.`,
    activeNodes: [], visitedNodes: [], metadata: { START: nodes.length > 0 ? 0 : 'NULL', NEW_NODE: newNode.val, action: 'INSERT_BEG' }
  };

  newNodes.unshift(newNode);

  yield {
    id: 'insert-beg-4', action: 'Step 6: SET START = NEW_NODE', description: `START pointer is updated to point to NEW_NODE.`,
    activeNodes: [newNode.id], visitedNodes: [], metadata: { START: 0, newNodes, action: 'INSERT_BEG' }
  };
}

export function* insertEndGenerator(nodes: LLNode[], val: number): AlgorithmGenerator {
  const newNodes = [...nodes];
  const newNode = { val, id: `node-${Date.now()}` };

  yield {
    id: 'insert-end-1', action: 'Step 1-4: SET INFO[NEW_NODE] = VAL', description: `Allocate memory and set INFO to ${val}.`,
    activeNodes: [], visitedNodes: [], metadata: { START: nodes.length > 0 ? 0 : 'NULL', NEW_NODE: newNode.val, action: 'INSERT_END' }
  };

  if (nodes.length === 0) {
    newNodes.push(newNode);
    yield {
      id: 'insert-end-empty', action: 'List is empty', description: `Since list is empty, NEW_NODE becomes START.`,
      activeNodes: [newNode.id], visitedNodes: [], metadata: { START: 0, newNodes, action: 'INSERT_END' }
    };
    return;
  }

  let ptr = 0;
  yield {
    id: 'insert-end-2', action: 'Step 6: SET PTR = START', description: `Initialize PTR to START to traverse to the end.`,
    activeNodes: [nodes[0].id], visitedNodes: [], metadata: { PTR: ptr, START: 0, NEW_NODE: newNode.val, action: 'INSERT_END' }
  };

  while (ptr < nodes.length - 1) {
    yield {
      id: `insert-end-trav-${ptr}`, action: 'Step 7: Repeat while NEXT[PTR] != NULL', description: `PTR has not reached the last node yet.`,
      activeNodes: [nodes[ptr].id], visitedNodes: [], metadata: { PTR: ptr, START: 0, NEW_NODE: newNode.val, action: 'INSERT_END' }
    };
    ptr++;
    yield {
      id: `insert-end-trav2-${ptr}`, action: 'SET PTR = NEXT[PTR]', description: `Advance PTR.`,
      activeNodes: [nodes[ptr].id], visitedNodes: [], metadata: { PTR: ptr, START: 0, NEW_NODE: newNode.val, action: 'INSERT_END' }
    };
  }

  yield {
    id: 'insert-end-3', action: 'Step 8: SET NEXT[PTR] = NEW_NODE', description: `Last node now points to NEW_NODE.`,
    activeNodes: [nodes[ptr].id], visitedNodes: [], metadata: { PTR: ptr, START: 0, NEW_NODE: newNode.val, action: 'INSERT_END' }
  };

  newNodes.push(newNode);

  yield {
    id: 'insert-end-4', action: 'Step 9: EXIT', description: `Node inserted at the end successfully.`,
    activeNodes: [newNode.id], visitedNodes: [], metadata: { START: 0, newNodes, action: 'INSERT_END' }
  };
}

export function* deleteBeginningGenerator(nodes: LLNode[]): AlgorithmGenerator {
  if (nodes.length === 0) {
    yield {
      id: 'del-beg-1', action: 'Step 1: IF START == NULL Write UNDERFLOW', description: `List is empty. Cannot delete.`,
      activeNodes: [], visitedNodes: [], metadata: { START: 'NULL', underflow: true, action: 'DELETE_BEG' }
    };
    return;
  }

  yield {
    id: 'del-beg-2', action: 'Step 2: SET PTR = START', description: `PTR points to the first node to be deleted.`,
    activeNodes: [nodes[0].id], visitedNodes: [], metadata: { PTR: 0, START: 0, action: 'DELETE_BEG' }
  };

  const newNodes = nodes.slice(1);

  yield {
    id: 'del-beg-3', action: 'Step 3: SET START = NEXT[START]', description: `START pointer moves to the second node.`,
    activeNodes: newNodes.length > 0 ? [newNodes[0].id] : [], visitedNodes: [], metadata: { PTR: 0, START: newNodes.length > 0 ? 0 : 'NULL', action: 'DELETE_BEG' }
  };

  yield {
    id: 'del-beg-4', action: 'Step 4: FREE PTR', description: `The first node is removed from memory.`,
    activeNodes: [], visitedNodes: [], metadata: { START: newNodes.length > 0 ? 0 : 'NULL', newNodes, action: 'DELETE_BEG' }
  };
}

export function* deleteEndGenerator(nodes: LLNode[]): AlgorithmGenerator {
  if (nodes.length === 0) {
    yield {
      id: 'del-end-1', action: 'Step 1: IF START == NULL Write UNDERFLOW', description: `List is empty. Cannot delete.`,
      activeNodes: [], visitedNodes: [], metadata: { START: 'NULL', underflow: true, action: 'DELETE_END' }
    };
    return;
  }

  if (nodes.length === 1) {
    yield {
      id: 'del-end-1-node', action: 'Only one node exists', description: `Removing the only node. START becomes NULL.`,
      activeNodes: [nodes[0].id], visitedNodes: [], metadata: { START: 0, action: 'DELETE_END' }
    };
    yield {
      id: 'del-end-1-node-2', action: 'FREE PTR', description: `Node deleted.`,
      activeNodes: [], visitedNodes: [], metadata: { START: 'NULL', newNodes: [], action: 'DELETE_END' }
    };
    return;
  }

  let ptr = 0;
  let preptr = 0;
  
  yield {
    id: 'del-end-2', action: 'Step 2: SET PTR = START', description: `Initialize PTR to START.`,
    activeNodes: [nodes[0].id], visitedNodes: [], metadata: { PTR: 0, START: 0, action: 'DELETE_END' }
  };

  while (ptr < nodes.length - 1) {
    preptr = ptr;
    ptr++;
    yield {
      id: `del-end-trav-${ptr}`, action: 'Step 4: SET PREPTR = PTR; SET PTR = NEXT[PTR]', description: `Advance pointers. PTR is at ${ptr}, PREPTR is at ${preptr}.`,
      activeNodes: [nodes[ptr].id], visitedNodes: [nodes[preptr].id], metadata: { PTR: ptr, PREPTR: preptr, START: 0, action: 'DELETE_END' }
    };
  }

  yield {
    id: 'del-end-3', action: 'Step 5: SET NEXT[PREPTR] = NULL', description: `PREPTR's NEXT is set to NULL, detaching the last node.`,
    activeNodes: [nodes[preptr].id], visitedNodes: [], metadata: { PTR: ptr, PREPTR: preptr, START: 0, action: 'DELETE_END' }
  };

  const newNodes = nodes.slice(0, nodes.length - 1);

  yield {
    id: 'del-end-4', action: 'Step 6: FREE PTR', description: `The last node is removed from memory.`,
    activeNodes: [], visitedNodes: [], metadata: { START: 0, newNodes, action: 'DELETE_END' }
  };
}

export function* searchGenerator(nodes: LLNode[], target: number): AlgorithmGenerator {
  yield {
    id: `search-start`, action: `Step 1: SET PTR = START`, description: `We start searching from the beginning.`,
    activeNodes: nodes.length > 0 ? [nodes[0].id] : [], visitedNodes: [], metadata: { PTR: nodes.length > 0 ? 0 : 'NULL', action: 'SEARCH' }
  };

  let ptr = 0;
  while (ptr < nodes.length) {
    yield {
      id: `search-check-${ptr}`, action: `Step 3: IF INFO[PTR] == VAL`, description: `Checking if ${nodes[ptr].val} equals ${target}.`,
      activeNodes: [nodes[ptr].id], visitedNodes: nodes.slice(0, ptr).map(n => n.id), metadata: { PTR: ptr, INFO: nodes[ptr].val, action: 'SEARCH' }
    };

    if (nodes[ptr].val === target) {
      yield {
        id: `search-found-${ptr}`, action: `Write "FOUND AT PTR"`, description: `Target ${target} found at position ${ptr}!`,
        activeNodes: [nodes[ptr].id], visitedNodes: nodes.slice(0, ptr).map(n => n.id), metadata: { PTR: ptr, INFO: nodes[ptr].val, found: true, action: 'SEARCH' }
      };
      return;
    }

    yield {
      id: `search-next-${ptr}`, action: `Step 4: SET PTR = NEXT[PTR]`, description: `Target not found. Advancing PTR.`,
      activeNodes: [], visitedNodes: nodes.slice(0, ptr + 1).map(n => n.id), metadata: { PTR: ptr + 1 < nodes.length ? ptr + 1 : 'NULL', action: 'SEARCH' }
    };
    ptr++;
  }

  yield {
    id: `search-not-found`, action: `Step 5: Write "NOT FOUND"`, description: `PTR reached NULL. Target ${target} does not exist in the list.`,
    activeNodes: [], visitedNodes: nodes.map(n => n.id), metadata: { PTR: 'NULL', notFound: true, action: 'SEARCH' }
  };
}

export function* reverseGenerator(nodes: LLNode[]): AlgorithmGenerator {
  if (nodes.length <= 1) {
    yield {
      id: 'rev-0', action: 'List length <= 1', description: 'No reversal needed.',
      activeNodes: [], visitedNodes: [], metadata: { action: 'REVERSE' }
    };
    return;
  }

  yield {
    id: 'rev-1', action: 'Step 1-3: Initialize PREV, CURRENT, NEXT_NODE', description: `PREV = NULL, CURRENT = START.`,
    activeNodes: [nodes[0].id], visitedNodes: [], metadata: { CURRENT: 0, PREV: 'NULL', action: 'REVERSE' }
  };

  const newNodes = [...nodes].reverse(); // Final state for easy visualization at the end

  let curr = 0;
  while (curr < nodes.length) {
    yield {
      id: `rev-loop-${curr}`, action: 'Step 4: Repeat while CURRENT != NULL', description: `Flipping pointers for node with value ${nodes[curr].val}.`,
      activeNodes: [nodes[curr].id], visitedNodes: [], metadata: { CURRENT: curr, PREV: curr === 0 ? 'NULL' : curr - 1, action: 'REVERSE' }
    };
    curr++;
  }

  yield {
    id: 'rev-end', action: 'Step 5: SET START = PREV', description: `START pointer moved to the last node. List is fully reversed.`,
    activeNodes: [], visitedNodes: [], metadata: { START: 0, newNodes, action: 'REVERSE' }
  };
}
