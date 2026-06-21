import type { AlgorithmStep } from '../engine/types';
import { AVLTree, AVLNode } from '../data-structures/AVLTree';

export function* insertGenerator(tree: AVLTree, value: number): Generator<AlgorithmStep, void, unknown> {
  let stepCounter = 0;
  const getStepId = () => `avl-insert-${stepCounter++}`;

  const getMetadata = (activeEdge: { source: string; target: string } | null = null, msg?: string) => ({
    treeState: tree.clone(),
    activeEdge,
    action: 'INSERT',
    msg
  });

  yield {
    id: getStepId(),
    action: 'Initialize Insertion',
    description: `Preparing to insert ${value} into the AVL Tree.`,
    activeNodes: [],
    visitedNodes: [],
    metadata: getMetadata()
  };

  if (!tree.root) {
    tree.root = new AVLNode(value);
    yield {
      id: getStepId(),
      action: 'Insert Root',
      description: `Tree is empty. Inserted ${value} as the root.`,
      activeNodes: [tree.root.id],
      visitedNodes: [],
      metadata: getMetadata()
    };
    return;
  }

  // Path stack to trace back up for balance updates
  const path: AVLNode[] = [];
  let curr: AVLNode | null = tree.root;
  const rotationsPerformed: string[] = [];

  // 1. Standard BST Insertion
  while (curr) {
    path.push(curr);
    yield {
      id: getStepId(),
      action: 'Traversing',
      description: `Comparing ${value} with ${curr.value}...`,
      activeNodes: [curr.id],
      visitedNodes: path.map(n => n.id),
      metadata: getMetadata()
    };

    if (value === curr.value) {
      yield {
        id: getStepId(),
        action: 'Duplicate Value',
        description: `Value ${value} already exists. AVL tree doesn't support duplicates in this demo.`,
        activeNodes: [curr.id],
        visitedNodes: [],
        metadata: getMetadata()
      };
      return;
    }

    if (value < curr.value) {
      if (!curr.left) {
        curr.left = new AVLNode(value);
        path.push(curr.left);
        yield {
          id: getStepId(),
          action: 'Insert Node',
          description: `Inserted ${value} as the left child of ${curr.value}.`,
          activeNodes: [curr.left.id],
          visitedNodes: [],
          metadata: getMetadata({ source: curr.id, target: curr.left.id })
        };
        break;
      }
      curr = curr.left;
    } else {
      if (!curr.right) {
        curr.right = new AVLNode(value);
        path.push(curr.right);
        yield {
          id: getStepId(),
          action: 'Insert Node',
          description: `Inserted ${value} as the right child of ${curr.value}.`,
          activeNodes: [curr.right.id],
          visitedNodes: [],
          metadata: getMetadata({ source: curr.id, target: curr.right.id })
        };
        break;
      }
      curr = curr.right;
    }
  }

  // 2. Trace back and rebalance
  // The last node in path is the newly inserted node, which has height 1 and BF 0.
  // We start checking from its parent.
  path.pop(); // Remove the newly inserted node from the rebalance check

  while (path.length > 0) {
    const node = path.pop()!;
    tree.updateHeight(node);
    const bf = node.balanceFactor;

    yield {
      id: getStepId(),
      action: 'Check Balance',
      description: `Updating height for ${node.value} (Height: ${node.height}). Balance Factor = ${bf}.`,
      activeNodes: [node.id],
      visitedNodes: [],
      metadata: getMetadata(null, `BF: ${bf}`)
    };

    // Helper to replace the rotated subtree in the parent
    const updateParentChild = (oldNode: AVLNode, newNode: AVLNode) => {
      const parent = path.length > 0 ? path[path.length - 1] : null;
      if (!parent) {
        tree.root = newNode;
      } else if (parent.left === oldNode) {
        parent.left = newNode;
      } else {
        parent.right = newNode;
      }
    };

    // Left Heavy (LL or LR)
    if (bf > 1 && node.left) {
      if (value < node.left.value) {
        // LL Case: Right Rotation
        yield {
          id: getStepId(),
          action: 'Left-Left Case Detected',
          description: `Node ${node.value} is left-heavy (BF=${bf}). Inserted in left subtree of left child. Performing Right Rotation...`,
          activeNodes: [node.id, node.left.id],
          visitedNodes: [],
          metadata: getMetadata()
        };

        rotationsPerformed.push('LL (Right Rotation)');
        const x = node.left;
        node.left = x.right;
        x.right = node;
        tree.updateHeight(node);
        tree.updateHeight(x);
        updateParentChild(node, x);

        yield {
          id: getStepId(),
          action: 'Right Rotation Completed',
          description: `Rotated ${node.value} right. ${x.value} is now the root of this subtree.`,
          activeNodes: [x.id],
          visitedNodes: [],
          metadata: getMetadata()
        };
      } else {
        // LR Case: Left-Right Rotation
        yield {
          id: getStepId(),
          action: 'Left-Right Case Detected',
          description: `Node ${node.value} is left-heavy (BF=${bf}). Inserted in right subtree of left child. Performing Left-Right Rotation...`,
          activeNodes: [node.id, node.left.id],
          visitedNodes: [],
          metadata: getMetadata()
        };

        rotationsPerformed.push('LR (Left-Right Rotation)');
        const x = node.left;
        const y = x.right!;
        
        // 1. Left rotate on x
        x.right = y.left;
        y.left = x;
        node.left = y;
        tree.updateHeight(x);
        tree.updateHeight(y);

        yield {
          id: getStepId(),
          action: 'Partial Left Rotation (LR Case)',
          description: `First step of LR: Rotated ${x.value} left. Next: Rotate ${node.value} right.`,
          activeNodes: [node.id, y.id],
          visitedNodes: [],
          metadata: getMetadata()
        };

        // 2. Right rotate on node
        node.left = y.right;
        y.right = node;
        tree.updateHeight(node);
        tree.updateHeight(y);
        updateParentChild(node, y);

        yield {
          id: getStepId(),
          action: 'Right Rotation Completed (LR Case)',
          description: `Second step of LR: Rotated ${node.value} right. Rebalancing complete.`,
          activeNodes: [y.id],
          visitedNodes: [],
          metadata: getMetadata()
        };
      }
    } 
    // Right Heavy (RR or RL)
    else if (bf < -1 && node.right) {
      if (value > node.right.value) {
        // RR Case: Left Rotation
        yield {
          id: getStepId(),
          action: 'Right-Right Case Detected',
          description: `Node ${node.value} is right-heavy (BF=${bf}). Inserted in right subtree of right child. Performing Left Rotation...`,
          activeNodes: [node.id, node.right.id],
          visitedNodes: [],
          metadata: getMetadata()
        };

        rotationsPerformed.push('RR (Left Rotation)');
        const x = node.right;
        node.right = x.left;
        x.left = node;
        tree.updateHeight(node);
        tree.updateHeight(x);
        updateParentChild(node, x);

        yield {
          id: getStepId(),
          action: 'Left Rotation Completed',
          description: `Rotated ${node.value} left. ${x.value} is now the root of this subtree.`,
          activeNodes: [x.id],
          visitedNodes: [],
          metadata: getMetadata()
        };
      } else {
        // RL Case: Right-Left Rotation
        yield {
          id: getStepId(),
          action: 'Right-Left Case Detected',
          description: `Node ${node.value} is right-heavy (BF=${bf}). Inserted in left subtree of right child. Performing Right-Left Rotation...`,
          activeNodes: [node.id, node.right.id],
          visitedNodes: [],
          metadata: getMetadata()
        };

        rotationsPerformed.push('RL (Right-Left Rotation)');
        const x = node.right;
        const y = x.left!;

        // 1. Right rotate on x
        x.left = y.right;
        y.right = x;
        node.right = y;
        tree.updateHeight(x);
        tree.updateHeight(y);

        yield {
          id: getStepId(),
          action: 'Partial Right Rotation (RL Case)',
          description: `First step of RL: Rotated ${x.value} right. Next: Rotate ${node.value} left.`,
          activeNodes: [node.id, y.id],
          visitedNodes: [],
          metadata: getMetadata()
        };

        // 2. Left rotate on node
        node.right = y.left;
        y.left = node;
        tree.updateHeight(node);
        tree.updateHeight(y);
        updateParentChild(node, y);

        yield {
          id: getStepId(),
          action: 'Left Rotation Completed (RL Case)',
          description: `Second step of RL: Rotated ${node.value} left. Rebalancing complete.`,
          activeNodes: [y.id],
          visitedNodes: [],
          metadata: getMetadata()
        };
      }
    }
  }

  const rotationsStr = rotationsPerformed.length > 0 
    ? `Rotations performed: ${rotationsPerformed.join(', ')}.` 
    : 'No rotations were required.';

  yield {
    id: getStepId(),
    action: 'Finished',
    description: `Insertion of ${value} complete. ${rotationsStr}`,
    activeNodes: [],
    visitedNodes: [],
    metadata: getMetadata(null, rotationsPerformed.length > 0 ? rotationsPerformed.join(', ') : 'No Rotations')
  };
}
