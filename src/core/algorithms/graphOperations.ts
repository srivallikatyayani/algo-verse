import { Graph } from '../data-structures/Graph';
import type { AlgorithmStep } from '../engine/types';

export function* bfsGenerator(graph: Graph, startNodeId: string): Generator<AlgorithmStep, void, unknown> {
  const visited = new Set<string>();
  const queue: string[] = [];
  const traversalOrder: string[] = [];
  let stepCounter = 0;

  const getStepId = () => `bfs-step-${stepCounter++}`;

  const getMetadata = (activeEdge: { source: string; target: string } | null = null) => ({
    queue: [...queue],
    traversalOrder: [...traversalOrder],
    resultStr: traversalOrder.join(', '),
    activeEdge: activeEdge ? { ...activeEdge } : null,
    graphState: graph.clone(),
  });

  // 1. Initial check
  if (!graph.nodes.some(n => n.id === startNodeId)) {
    yield {
      id: getStepId(),
      action: 'Error',
      description: `Starting node "${startNodeId}" does not exist in the graph.`,
      activeNodes: [],
      visitedNodes: [],
      metadata: getMetadata(null),
    };
    return;
  }

  // 2. Initialize queue
  queue.push(startNodeId);
  visited.add(startNodeId);
  yield {
    id: getStepId(),
    action: 'Initialize Queue',
    description: `Enqueue the starting node "${startNodeId}" and mark it as visited.`,
    activeNodes: [startNodeId],
    visitedNodes: Array.from(visited),
    metadata: getMetadata(null),
  };

  // 3. Main Loop
  while (queue.length > 0) {
    const curr = queue.shift()!;
    traversalOrder.push(curr);

    yield {
      id: getStepId(),
      action: 'Dequeue Node',
      description: `Dequeue node "${curr}" from the front of the queue to explore its neighbors.`,
      activeNodes: [curr],
      visitedNodes: Array.from(visited),
      metadata: getMetadata(null),
    };

    const neighbors = graph.getNeighbors(curr);
    
    // Sort neighbors to have deterministic ordering (numerically if possible, otherwise alphabetically)
    neighbors.sort((a, b) => {
      const aNum = Number(a);
      const bNum = Number(b);
      if (!isNaN(aNum) && !isNaN(bNum)) {
        return aNum - bNum;
      }
      return a.localeCompare(b);
    });

    if (neighbors.length === 0) {
      yield {
        id: getStepId(),
        action: 'No Neighbors',
        description: `Node "${curr}" has no neighbors to explore.`,
        activeNodes: [curr],
        visitedNodes: Array.from(visited),
        metadata: getMetadata(null),
      };
      continue;
    }

    for (const neighbor of neighbors) {
      const edge = { source: curr, target: neighbor };

      yield {
        id: getStepId(),
        action: 'Examine Edge',
        description: `Examine the edge from "${curr}" to neighbor "${neighbor}".`,
        activeNodes: [curr, neighbor],
        visitedNodes: Array.from(visited),
        metadata: getMetadata(edge),
      };

      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);

        yield {
          id: getStepId(),
          action: 'Enqueue Neighbor',
          description: `Neighbor "${neighbor}" is unvisited. Mark it as visited and enqueue it.`,
          activeNodes: [neighbor],
          visitedNodes: Array.from(visited),
          metadata: getMetadata(edge),
        };
      } else {
        yield {
          id: getStepId(),
          action: 'Skip Neighbor',
          description: `Neighbor "${neighbor}" is already visited. Skip it.`,
          activeNodes: [curr, neighbor],
          visitedNodes: Array.from(visited),
          metadata: getMetadata(edge),
        };
      }
    }

    yield {
      id: getStepId(),
      action: 'Node Processed',
      description: `Completed exploring all neighbors of node "${curr}".`,
      activeNodes: [],
      visitedNodes: Array.from(visited),
      metadata: getMetadata(null),
    };
  }

  yield {
    id: getStepId(),
    action: 'Finished',
    description: `The queue is empty. BFS traversal is complete! Visited nodes order: [ ${traversalOrder.join(', ')} ]`,
    activeNodes: [],
    visitedNodes: Array.from(visited),
    metadata: getMetadata(null),
  };
}

export function* dfsGenerator(graph: Graph, startNodeId: string): Generator<AlgorithmStep, void, unknown> {
  const visited = new Set<string>();
  const stack: string[] = [];
  const traversalOrder: string[] = [];
  let stepCounter = 0;

  const getStepId = () => `dfs-step-${stepCounter++}`;

  const getMetadata = (activeEdge: { source: string; target: string } | null = null) => ({
    stack: [...stack],
    traversalOrder: [...traversalOrder],
    resultStr: traversalOrder.join(', '),
    activeEdge: activeEdge ? { ...activeEdge } : null,
    graphState: graph.clone(),
  });

  // 1. Initial check
  if (!graph.nodes.some(n => n.id === startNodeId)) {
    yield {
      id: getStepId(),
      action: 'Error',
      description: `Starting node "${startNodeId}" does not exist in the graph.`,
      activeNodes: [],
      visitedNodes: [],
      metadata: getMetadata(null),
    };
    return;
  }

  // 2. Initialize stack
  stack.push(startNodeId);
  yield {
    id: getStepId(),
    action: 'Initialize Stack',
    description: `Push the starting node "${startNodeId}" onto the stack.`,
    activeNodes: [startNodeId],
    visitedNodes: Array.from(visited),
    metadata: getMetadata(null),
  };

  // 3. Main Loop
  while (stack.length > 0) {
    const curr = stack.pop()!;

    if (visited.has(curr)) {
      yield {
        id: getStepId(),
        action: 'Skip (Already Visited)',
        description: `Pop node "${curr}" from the stack — it is already visited. Skip it.`,
        activeNodes: [curr],
        visitedNodes: Array.from(visited),
        metadata: getMetadata(null),
      };
      continue;
    }

    visited.add(curr);
    traversalOrder.push(curr);

    yield {
      id: getStepId(),
      action: 'Pop & Visit Node',
      description: `Pop node "${curr}" from the stack, mark it as visited, and explore its neighbors.`,
      activeNodes: [curr],
      visitedNodes: Array.from(visited),
      metadata: getMetadata(null),
    };

    const neighbors = graph.getNeighbors(curr);

    // Sort neighbors in reverse so that the "first" neighbor ends up on top of the stack
    neighbors.sort((a, b) => {
      const aNum = Number(a);
      const bNum = Number(b);
      if (!isNaN(aNum) && !isNaN(bNum)) {
        return bNum - aNum; // reverse for stack
      }
      return b.localeCompare(a); // reverse for stack
    });

    if (neighbors.length === 0) {
      yield {
        id: getStepId(),
        action: 'No Neighbors',
        description: `Node "${curr}" has no unvisited neighbors. Backtrack.`,
        activeNodes: [curr],
        visitedNodes: Array.from(visited),
        metadata: getMetadata(null),
      };
      continue;
    }

    for (const neighbor of neighbors) {
      const edge = { source: curr, target: neighbor };

      yield {
        id: getStepId(),
        action: 'Examine Edge',
        description: `Examine the edge from "${curr}" to neighbor "${neighbor}".`,
        activeNodes: [curr, neighbor],
        visitedNodes: Array.from(visited),
        metadata: getMetadata(edge),
      };

      if (!visited.has(neighbor)) {
        stack.push(neighbor);

        yield {
          id: getStepId(),
          action: 'Push to Stack',
          description: `Neighbor "${neighbor}" is unvisited. Push it onto the stack.`,
          activeNodes: [neighbor],
          visitedNodes: Array.from(visited),
          metadata: getMetadata(edge),
        };
      } else {
        yield {
          id: getStepId(),
          action: 'Skip Neighbor',
          description: `Neighbor "${neighbor}" is already visited. Skip it.`,
          activeNodes: [curr, neighbor],
          visitedNodes: Array.from(visited),
          metadata: getMetadata(edge),
        };
      }
    }

    yield {
      id: getStepId(),
      action: 'Node Processed',
      description: `Completed exploring all neighbors of node "${curr}".`,
      activeNodes: [],
      visitedNodes: Array.from(visited),
      metadata: getMetadata(null),
    };
  }

  yield {
    id: getStepId(),
    action: 'Finished',
    description: `The stack is empty. DFS traversal is complete! Visited nodes order: [ ${traversalOrder.join(', ')} ]`,
    activeNodes: [],
    visitedNodes: Array.from(visited),
    metadata: getMetadata(null),
  };
}

export function* dijkstraGenerator(graph: Graph, startNodeId: string): Generator<AlgorithmStep, void, unknown> {
  const dist: Record<string, number> = {};
  const finalized = new Set<string>();
  const prev: Record<string, string | null> = {};
  // Priority queue entries: [distance, nodeId]
  let pq: [number, string][] = [];
  const traversalOrder: string[] = [];
  let stepCounter = 0;

  const getStepId = () => `dijkstra-step-${stepCounter++}`;

  const getMetadata = (activeEdge: { source: string; target: string } | null = null) => ({
    dist: { ...dist },
    pq: pq.map(([d, n]) => ({ node: n, dist: d })),
    prev: { ...prev },
    traversalOrder: [...traversalOrder],
    resultStr: traversalOrder.join(', '),
    activeEdge: activeEdge ? { ...activeEdge } : null,
    graphState: graph.clone(),
  });

  // 1. Initial check
  if (!graph.nodes.some(n => n.id === startNodeId)) {
    yield {
      id: getStepId(),
      action: 'Error',
      description: `Starting node "${startNodeId}" does not exist in the graph.`,
      activeNodes: [],
      visitedNodes: [],
      metadata: getMetadata(null),
    };
    return;
  }

  // 2. Initialize distances
  graph.nodes.forEach(n => {
    dist[n.id] = Infinity;
    prev[n.id] = null;
  });
  dist[startNodeId] = 0;

  yield {
    id: getStepId(),
    action: 'Initialize Distances',
    description: `Set all distances to ∞. Set dist[${startNodeId}] = 0. Insert source into the priority queue.`,
    activeNodes: [startNodeId],
    visitedNodes: [],
    metadata: getMetadata(null),
  };

  // 3. Push source to PQ
  pq.push([0, startNodeId]);

  yield {
    id: getStepId(),
    action: 'Insert into Priority Queue',
    description: `Push (distance: 0, node: "${startNodeId}") into the priority queue.`,
    activeNodes: [startNodeId],
    visitedNodes: [],
    metadata: getMetadata(null),
  };

  // 4. Main Loop
  while (pq.length > 0) {
    // Sort PQ to simulate min-heap (smallest distance first)
    pq.sort((a, b) => a[0] - b[0]);
    const [currDist, u] = pq.shift()!;

    // Skip if already finalized (stale entry)
    if (finalized.has(u)) {
      yield {
        id: getStepId(),
        action: 'Skip (Already Finalized)',
        description: `Popped node "${u}" (dist: ${currDist}) but it is already finalized. Skip.`,
        activeNodes: [u],
        visitedNodes: Array.from(finalized),
        metadata: getMetadata(null),
      };
      continue;
    }

    // Check if the popped distance is stale
    if (currDist > dist[u]) {
      yield {
        id: getStepId(),
        action: 'Skip (Stale Entry)',
        description: `Popped node "${u}" with distance ${currDist}, but dist[${u}] = ${dist[u]} is already smaller. Skip.`,
        activeNodes: [u],
        visitedNodes: Array.from(finalized),
        metadata: getMetadata(null),
      };
      continue;
    }

    // Finalize this node
    finalized.add(u);
    traversalOrder.push(u);

    yield {
      id: getStepId(),
      action: 'Extract Min & Finalize',
      description: `Extract node "${u}" with minimum distance ${currDist} from the priority queue. Finalize dist[${u}] = ${currDist}.`,
      activeNodes: [u],
      visitedNodes: Array.from(finalized),
      metadata: getMetadata(null),
    };

    // 5. Relax edges
    const neighbors = graph.getNeighborsWithWeights(u);

    neighbors.sort((a, b) => {
      const aNum = Number(a.id);
      const bNum = Number(b.id);
      if (!isNaN(aNum) && !isNaN(bNum)) return aNum - bNum;
      return a.id.localeCompare(b.id);
    });

    for (const { id: v, weight: w } of neighbors) {
      const edge = { source: u, target: v };
      const newDist = dist[u] + w;

      yield {
        id: getStepId(),
        action: 'Examine Edge',
        description: `Check edge ${u} → ${v} (weight: ${w}). New distance via "${u}" = ${dist[u]} + ${w} = ${newDist}. Current dist[${v}] = ${dist[v] === Infinity ? '∞' : dist[v]}.`,
        activeNodes: [u, v],
        visitedNodes: Array.from(finalized),
        metadata: getMetadata(edge),
      };

      if (newDist < dist[v]) {
        dist[v] = newDist;
        prev[v] = u;
        pq.push([newDist, v]);

        yield {
          id: getStepId(),
          action: 'Relax Edge (Update Distance)',
          description: `${newDist} < ${dist[v] === newDist ? (dist[v] === Infinity ? '∞' : 'old value') : dist[v]}. Update dist[${v}] = ${newDist}. Push (${newDist}, "${v}") into PQ.`,
          activeNodes: [v],
          visitedNodes: Array.from(finalized),
          metadata: getMetadata(edge),
        };
      } else {
        yield {
          id: getStepId(),
          action: 'No Relaxation',
          description: `${newDist} ≥ ${dist[v]}. No update needed for dist[${v}].`,
          activeNodes: [u, v],
          visitedNodes: Array.from(finalized),
          metadata: getMetadata(edge),
        };
      }
    }

    yield {
      id: getStepId(),
      action: 'Node Processed',
      description: `Finished relaxing all edges from node "${u}".`,
      activeNodes: [],
      visitedNodes: Array.from(finalized),
      metadata: getMetadata(null),
    };
  }

  // Build final result string
  const finalDistStr = graph.nodes
    .map(n => `${n.id}: ${dist[n.id] === Infinity ? '∞' : dist[n.id]}`)
    .join(', ');

  yield {
    id: getStepId(),
    action: 'Finished',
    description: `Priority queue is empty. Dijkstra's algorithm is complete! Shortest distances from "${startNodeId}": { ${finalDistStr} }`,
    activeNodes: [],
    visitedNodes: Array.from(finalized),
    metadata: getMetadata(null),
  };
}
