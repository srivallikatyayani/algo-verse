export class AVLNode {
  value: number;
  id: string;
  left: AVLNode | null = null;
  right: AVLNode | null = null;
  height: number = 1;
  x: number = 0;
  y: number = 0;

  constructor(value: number) {
    this.value = value;
    this.id = Math.random().toString(36).substr(2, 9);
  }

  get balanceFactor(): number {
    const leftHeight = this.left ? this.left.height : 0;
    const rightHeight = this.right ? this.right.height : 0;
    return leftHeight - rightHeight;
  }
}

export class AVLTree {
  root: AVLNode | null = null;

  // Recalculates height of a single node based on children
  updateHeight(node: AVLNode) {
    const leftHeight = node.left ? node.left.height : 0;
    const rightHeight = node.right ? node.right.height : 0;
    node.height = Math.max(leftHeight, rightHeight) + 1;
  }

  // Purely for layout calculation, mirroring the BST layout logic
  calculateLayout(width: number, startY: number = 40, levelHeight: number = 80) {
    if (!this.root) return;
    this._calculatePositions(this.root, width / 2, startY, width / 4, levelHeight);
  }

  private _calculatePositions(node: AVLNode, x: number, y: number, offset: number, levelHeight: number) {
    node.x = x;
    node.y = y;
    const effectiveOffset = Math.max(offset, 40); 
    if (node.left) this._calculatePositions(node.left, x - effectiveOffset, y + levelHeight, offset / 2, levelHeight);
    if (node.right) this._calculatePositions(node.right, x + effectiveOffset, y + levelHeight, offset / 2, levelHeight);
  }

  getNodes(): AVLNode[] {
    const nodes: AVLNode[] = [];
    const traverse = (node: AVLNode | null) => {
      if (!node) return;
      nodes.push(node);
      traverse(node.left);
      traverse(node.right);
    };
    traverse(this.root);
    return nodes;
  }

  getEdges(): { source: AVLNode, target: AVLNode }[] {
    const edges: { source: AVLNode, target: AVLNode }[] = [];
    const traverse = (node: AVLNode | null) => {
      if (!node) return;
      if (node.left) {
        edges.push({ source: node, target: node.left });
        traverse(node.left);
      }
      if (node.right) {
        edges.push({ source: node, target: node.right });
        traverse(node.right);
      }
    };
    traverse(this.root);
    return edges;
  }

  clone(): AVLTree {
    const newTree = new AVLTree();
    if (!this.root) return newTree;
    
    const cloneNode = (node: AVLNode): AVLNode => {
      const n = new AVLNode(node.value);
      n.id = node.id;
      n.height = node.height;
      n.x = node.x;
      n.y = node.y;
      if (node.left) n.left = cloneNode(node.left);
      if (node.right) n.right = cloneNode(node.right);
      return n;
    };
    newTree.root = cloneNode(this.root);
    return newTree;
  }
}
