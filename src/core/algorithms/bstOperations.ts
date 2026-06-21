import type { AlgorithmGenerator } from '../engine/types';
import { BST, BSTNode } from '../data-structures/BST';

export function* searchGenerator(bst: BST, value: number): AlgorithmGenerator {
  yield { id: 's1', action: 'Step 1: IF ROOT == NULL', description: 'Check if tree is empty.', activeNodes: [], visitedNodes: [], metadata: { action: 'SEARCH' } };
  
  if (!bst.root) {
    yield { id: 's1-null', action: 'Write "Tree is Empty"', description: 'Tree is empty, search fails.', activeNodes: [], visitedNodes: [], metadata: { action: 'SEARCH' } };
    return;
  }

  yield { id: 's2', action: 'Step 2: SET PTR = ROOT', description: 'Start searching from the root node.', activeNodes: [bst.root.id], visitedNodes: [], metadata: { action: 'SEARCH' } };
  
  let ptr: BSTNode | null = bst.root;
  let found = false;

  while (ptr) {
    yield { id: `s3-loop-${ptr.id}`, action: 'Step 3: Repeat while PTR != NULL', description: `Checking node ${ptr.value} against ${value}.`, activeNodes: [ptr.id], visitedNodes: [], metadata: { action: 'SEARCH' } };
    
    if (value === ptr.value) {
      yield { id: `s3-found-${ptr.id}`, action: 'RETURN PTR', description: `Value ${value} matches PTR->INFO! Node found.`, activeNodes: [ptr.id], visitedNodes: [], metadata: { action: 'SEARCH', found: true } };
      found = true;
      break;
    } else if (value < ptr.value) {
      yield { id: `s3-left-${ptr.id}`, action: 'SET PTR = PTR->LEFT', description: `${value} < ${ptr.value}. Moving to left child.`, activeNodes: [ptr.id], visitedNodes: [], metadata: { action: 'SEARCH' } };
      ptr = ptr.left;
    } else {
      yield { id: `s3-right-${ptr.id}`, action: 'SET PTR = PTR->RIGHT', description: `${value} > ${ptr.value}. Moving to right child.`, activeNodes: [ptr.id], visitedNodes: [], metadata: { action: 'SEARCH' } };
      ptr = ptr.right;
    }
  }

  if (!found) {
    yield { id: 's4', action: 'Write "Value not found"', description: `Reached a leaf without finding ${value}.`, activeNodes: [], visitedNodes: [], metadata: { action: 'SEARCH', not_found: true } };
  }
}

export function* insertGenerator(bst: BST, value: number): AlgorithmGenerator {
  yield { id: 'i1', action: 'Step 1 & 2: Allocate NEW_NODE and SET INFO', description: `Preparing to insert ${value} into the BST.`, activeNodes: [], visitedNodes: [], metadata: { action: 'INSERT' } };

  if (!bst.root) {
    yield { id: 'i3', action: 'Step 3: IF ROOT == NULL', description: `Tree is empty. Setting ROOT to the new node.`, activeNodes: [], visitedNodes: [], metadata: { action: 'INSERT' } };
    bst.root = new BSTNode(value);
    yield { id: 'i3-end', action: 'SET ROOT = NEW_NODE', description: `Inserted ${value} as the root.`, activeNodes: [bst.root.id], visitedNodes: [], metadata: { action: 'INSERT', treeUpdated: true } };
    return;
  }

  let ptr: BSTNode | null = bst.root;
  let par: BSTNode | null = null;

  yield { id: 'i4', action: 'Step 4: SET PTR = ROOT', description: `Starting traversal from root to find insertion point.`, activeNodes: [ptr.id], visitedNodes: [], metadata: { action: 'INSERT' } };

  while (ptr) {
    par = ptr;
    yield { id: `i5-loop-${ptr.id}`, action: 'Step 5: Repeat while PTR != NULL', description: `Current node is ${ptr.value}. Parent (PAR) is now ${par.value}.`, activeNodes: [ptr.id], visitedNodes: [], metadata: { action: 'INSERT' } };
    
    if (value < ptr.value) {
      yield { id: `i5-left-${ptr.id}`, action: 'SET PTR = PTR->LEFT', description: `${value} < ${ptr.value}. Moving down left branch.`, activeNodes: [ptr.id], visitedNodes: [], metadata: { action: 'INSERT' } };
      ptr = ptr.left;
    } else {
      yield { id: `i5-right-${ptr.id}`, action: 'SET PTR = PTR->RIGHT', description: `${value} >= ${ptr.value}. Moving down right branch.`, activeNodes: [ptr.id], visitedNodes: [], metadata: { action: 'INSERT' } };
      ptr = ptr.right;
    }
  }

  if (par) {
    yield { id: 'i6', action: 'Step 6: IF VAL < PAR->INFO', description: `Found insertion point under PAR (${par.value}).`, activeNodes: [par.id], visitedNodes: [], metadata: { action: 'INSERT' } };
    const newNode = new BSTNode(value);
    if (value < par.value) {
      par.left = newNode;
      yield { id: 'i6-left', action: 'SET PAR->LEFT = NEW_NODE', description: `Inserted ${value} as the left child of ${par.value}.`, activeNodes: [newNode.id], visitedNodes: [], metadata: { action: 'INSERT', treeUpdated: true } };
    } else {
      par.right = newNode;
      yield { id: 'i6-right', action: 'SET PAR->RIGHT = NEW_NODE', description: `Inserted ${value} as the right child of ${par.value}.`, activeNodes: [newNode.id], visitedNodes: [], metadata: { action: 'INSERT', treeUpdated: true } };
    }
  }
}

export function* deleteGenerator(bst: BST, value: number): AlgorithmGenerator {
  yield { id: 'd1', action: 'Step 1: IF ROOT == NULL', description: `Preparing to delete ${value}.`, activeNodes: [], visitedNodes: [], metadata: { action: 'DELETE' } };
  if (!bst.root) {
    yield { id: 'd1-null', action: 'Write "Tree is Empty"', description: `Tree is empty. Cannot delete.`, activeNodes: [], visitedNodes: [], metadata: { action: 'DELETE' } };
    return;
  }

  yield { id: 'd2', action: 'Step 2: Find PTR and PAR', description: `Searching for the node to delete...`, activeNodes: [], visitedNodes: [], metadata: { action: 'DELETE' } };
  
  // We'll just rely on the BST class's delete method to perform the actual deletion, 
  // but we'll yield a simplified sequence so the visualizer shows something happening.
  let curr: BSTNode | null = bst.root;
  while (curr) {
    yield { id: `d-search-${curr.id}`, action: 'Searching for node', description: `Checking node ${curr.value}.`, activeNodes: [curr.id], visitedNodes: [], metadata: { action: 'DELETE' } };
    if (value === curr.value) break;
    if (value < curr.value) curr = curr.left;
    else curr = curr.right;
  }

  if (!curr) {
    yield { id: 'd-not-found', action: 'Value not found', description: `The value ${value} does not exist in the tree.`, activeNodes: [], visitedNodes: [], metadata: { action: 'DELETE', not_found: true } };
    return;
  }

  yield { id: 'd-found', action: 'Node Found', description: `Node ${curr.value} identified for deletion. Removing...`, activeNodes: [curr.id], visitedNodes: [], metadata: { action: 'DELETE' } };
  
  bst.delete(value);
  
  yield { id: 'd-done', action: 'Step 3-6: Rearrange pointers and FREE PTR', description: `Node deleted and BST properties restored.`, activeNodes: [], visitedNodes: [], metadata: { action: 'DELETE', treeUpdated: true } };
}

export function* inorderGenerator(node: BSTNode | null, resultArray: number[] = []): AlgorithmGenerator {
  if (!node) return;

  yield { id: `in-${node.id}-enter`, action: 'Step 1: IF TREE != NULL', description: `Processing node ${node.value}. Branching LEFT...`, activeNodes: [node.id], visitedNodes: [], metadata: { action: 'INORDER', resultStr: resultArray.join(', ') } };

  yield* inorderGenerator(node.left, resultArray);

  resultArray.push(node.value);
  yield { id: `in-${node.id}-visit`, action: 'Write TREE->INFO', description: `Visiting node ${node.value}.`, activeNodes: [node.id], visitedNodes: [...resultArray.map(v => v.toString())], metadata: { action: 'INORDER', resultStr: resultArray.join(', ') } };

  yield { id: `in-${node.id}-right`, action: 'INORDER(TREE->RIGHT)', description: `Node ${node.value} visited. Branching RIGHT...`, activeNodes: [node.id], visitedNodes: [...resultArray.map(v => v.toString())], metadata: { action: 'INORDER', resultStr: resultArray.join(', ') } };
  
  yield* inorderGenerator(node.right, resultArray);
}

export function* preorderGenerator(node: BSTNode | null, resultArray: number[] = []): AlgorithmGenerator {
  if (!node) return;

  resultArray.push(node.value);
  yield { id: `pre-${node.id}-visit`, action: 'Write TREE->INFO', description: `Visiting node ${node.value}.`, activeNodes: [node.id], visitedNodes: [...resultArray.map(v => v.toString())], metadata: { action: 'PREORDER', resultStr: resultArray.join(', ') } };

  yield { id: `pre-${node.id}-left`, action: 'PREORDER(TREE->LEFT)', description: `Node ${node.value} visited. Branching LEFT...`, activeNodes: [node.id], visitedNodes: [...resultArray.map(v => v.toString())], metadata: { action: 'PREORDER', resultStr: resultArray.join(', ') } };
  yield* preorderGenerator(node.left, resultArray);

  yield { id: `pre-${node.id}-right`, action: 'PREORDER(TREE->RIGHT)', description: `Returned to ${node.value}. Branching RIGHT...`, activeNodes: [node.id], visitedNodes: [...resultArray.map(v => v.toString())], metadata: { action: 'PREORDER', resultStr: resultArray.join(', ') } };
  yield* preorderGenerator(node.right, resultArray);
}

export function* postorderGenerator(node: BSTNode | null, resultArray: number[] = []): AlgorithmGenerator {
  if (!node) return;

  yield { id: `post-${node.id}-left`, action: 'POSTORDER(TREE->LEFT)', description: `Processing node ${node.value}. Branching LEFT...`, activeNodes: [node.id], visitedNodes: [...resultArray.map(v => v.toString())], metadata: { action: 'POSTORDER', resultStr: resultArray.join(', ') } };
  yield* postorderGenerator(node.left, resultArray);

  yield { id: `post-${node.id}-right`, action: 'POSTORDER(TREE->RIGHT)', description: `Returned to ${node.value}. Branching RIGHT...`, activeNodes: [node.id], visitedNodes: [...resultArray.map(v => v.toString())], metadata: { action: 'POSTORDER', resultStr: resultArray.join(', ') } };
  yield* postorderGenerator(node.right, resultArray);

  resultArray.push(node.value);
  yield { id: `post-${node.id}-visit`, action: 'Write TREE->INFO', description: `Visiting node ${node.value}.`, activeNodes: [node.id], visitedNodes: [...resultArray.map(v => v.toString())], metadata: { action: 'POSTORDER', resultStr: resultArray.join(', ') } };
}
