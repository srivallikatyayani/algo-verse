import type { AlgorithmStep } from '../engine/types';
import { AVLTree, AVLNode } from '../data-structures/AVLTree';

export function* deleteGenerator(tree: AVLTree, value: number): Generator<AlgorithmStep, void, unknown> {
  let stepCounter = 0;
  const getStepId = () => `avl-delete-${stepCounter++}`;

  const getMetadata = (activeEdge: { source: string; target: string } | null = null, msg?: string) => ({
    treeState: tree.clone(),
    activeEdge,
    action: 'DELETE',
    msg
  });

  yield {
    id: getStepId(),
    action: 'Initialize Deletion',
    description: `Preparing to delete ${value} from the AVL Tree.`,
    activeNodes: [],
    visitedNodes: [],
    metadata: getMetadata()
  };

  if (!tree.root) {
    yield {
      id: getStepId(),
      action: 'Tree Empty',
      description: `Tree is empty. Nothing to delete.`,
      activeNodes: [],
      visitedNodes: [],
      metadata: getMetadata()
    };
    return;
  }

  const path: AVLNode[] = [];
  let curr: AVLNode | null = tree.root;
  const rotationsPerformed: string[] = [];

  // 1. Search for the node to delete
  while (curr) {
    path.push(curr);
    yield {
      id: getStepId(),
      action: 'Searching',
      description: `Searching for ${value}... Currently at ${curr.value}.`,
      activeNodes: [curr.id],
      visitedNodes: path.map(n => n.id),
      metadata: getMetadata()
    };

    if (value === curr.value) break;

    if (value < curr.value) {
      curr = curr.left;
    } else {
      curr = curr.right;
    }
  }

  if (!curr || curr.value !== value) {
    yield {
      id: getStepId(),
      action: 'Not Found',
      description: `Value ${value} was not found in the tree.`,
      activeNodes: [],
      visitedNodes: [],
      metadata: getMetadata()
    };
    return;
  }

  // curr is the node to delete. path contains curr at the end.
  const nodeToDelete = curr;

  // Helper to update parent pointer after a structural change (deletion)
  const replaceChildInParent = (oldNode: AVLNode, newNode: AVLNode | null, specificPath: AVLNode[]) => {
    // The parent of oldNode is the node before it in the path
    const idx = specificPath.indexOf(oldNode);
    if (idx > 0) {
      const parent = specificPath[idx - 1];
      if (parent.left === oldNode) parent.left = newNode;
      else parent.right = newNode;
    } else if (idx === 0) {
      tree.root = newNode;
    }
  };

  // Case A: 0 or 1 child
  if (!nodeToDelete.left || !nodeToDelete.right) {
    const child = nodeToDelete.left ? nodeToDelete.left : nodeToDelete.right;
    replaceChildInParent(nodeToDelete, child, path);
    path.pop(); // Remove the deleted node from the balance path
    
    yield {
      id: getStepId(),
      action: 'Node Deleted',
      description: `Deleted node ${nodeToDelete.value}. Replacing with its child (if any).`,
      activeNodes: child ? [child.id] : [],
      visitedNodes: [],
      metadata: getMetadata()
    };
  } 
  // Case B: 2 children
  else {
    yield {
      id: getStepId(),
      action: 'Two Children Case',
      description: `Node ${nodeToDelete.value} has two children. Finding the inorder successor (smallest in right subtree).`,
      activeNodes: [nodeToDelete.id],
      visitedNodes: [],
      metadata: getMetadata()
    };

    let successorParent = nodeToDelete;
    let successor = nodeToDelete.right;
    const successorPath: AVLNode[] = [successor];

    while (successor.left) {
      successorParent = successor;
      successor = successor.left;
      successorPath.push(successor);
    }

    yield {
      id: getStepId(),
      action: 'Successor Found',
      description: `Inorder successor is ${successor.value}. Replacing ${nodeToDelete.value} with ${successor.value}.`,
      activeNodes: [successor.id],
      visitedNodes: [],
      metadata: getMetadata()
    };

    // Swap values (in a real system we'd swap nodes, but swapping values is easier for visualization)
    const oldVal = nodeToDelete.value;
    nodeToDelete.value = successor.value;

    // Delete the successor (which has at most 1 child - a right child)
    if (successorParent === nodeToDelete) {
      successorParent.right = successor.right;
    } else {
      successorParent.left = successor.right;
    }

    yield {
      id: getStepId(),
      action: 'Successor Deleted',
      description: `Successor node containing ${oldVal} removed. Rebalancing will trace up from here.`,
      activeNodes: [nodeToDelete.id],
      visitedNodes: [],
      metadata: getMetadata()
    };

    // Add the successor path (excluding the successor itself) to the balance path
    successorPath.pop(); 
    path.push(...successorPath);
  }

  // 3. Trace back up and rebalance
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
    const updateParentChildRotation = (oldNode: AVLNode, newNode: AVLNode) => {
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
      if (node.left.balanceFactor >= 0) {
        // LL Case: Right Rotation
        yield {
          id: getStepId(),
          action: 'Left-Left Case Detected',
          description: `Node ${node.value} is left-heavy (BF=${bf}). Left child BF >= 0. Performing Right Rotation...`,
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
        updateParentChildRotation(node, x);

        // Push x onto path? No, we are going UP the tree.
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
          description: `Node ${node.value} is left-heavy (BF=${bf}). Left child BF < 0. Performing Left-Right Rotation...`,
          activeNodes: [node.id, node.left.id],
          visitedNodes: [],
          metadata: getMetadata()
        };

        rotationsPerformed.push('LR (Left-Right Rotation)');
        const x = node.left;
        const y = x.right!;
        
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

        node.left = y.right;
        y.right = node;
        tree.updateHeight(node);
        tree.updateHeight(y);
        updateParentChildRotation(node, y);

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
      if (node.right.balanceFactor <= 0) {
        // RR Case: Left Rotation
        yield {
          id: getStepId(),
          action: 'Right-Right Case Detected',
          description: `Node ${node.value} is right-heavy (BF=${bf}). Right child BF <= 0. Performing Left Rotation...`,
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
        updateParentChildRotation(node, x);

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
          description: `Node ${node.value} is right-heavy (BF=${bf}). Right child BF > 0. Performing Right-Left Rotation...`,
          activeNodes: [node.id, node.right.id],
          visitedNodes: [],
          metadata: getMetadata()
        };

        rotationsPerformed.push('RL (Right-Left Rotation)');
        const x = node.right;
        const y = x.left!;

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

        node.right = y.left;
        y.left = node;
        tree.updateHeight(node);
        tree.updateHeight(y);
        updateParentChildRotation(node, y);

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
    action: 'Deletion Finished',
    description: `Deletion of ${value} complete. ${rotationsStr}`,
    activeNodes: [],
    visitedNodes: [],
    metadata: getMetadata(null, rotationsPerformed.length > 0 ? rotationsPerformed.join(', ') : 'No Rotations')
  };
}
