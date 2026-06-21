export class BSTNode {
  value: number;
  id: string;
  left: BSTNode | null = null;
  right: BSTNode | null = null;
  x: number = 0;
  y: number = 0;

  constructor(value: number) {
    this.value = value;
    this.id = Math.random().toString(36).substr(2, 9);
  }
}

export class BST {
  root: BSTNode | null = null;

  insert(value: number) {
    if (!this.root) {
      this.root = new BSTNode(value);
      return;
    }
    this._insertNode(this.root, value);
  }

  private _insertNode(node: BSTNode, value: number) {
    if (value < node.value) {
      if (!node.left) node.left = new BSTNode(value);
      else this._insertNode(node.left, value);
    } else if (value > node.value) {
      if (!node.right) node.right = new BSTNode(value);
      else this._insertNode(node.right, value);
    }
  }

  delete(value: number) {
    this.root = this._deleteNode(this.root, value);
  }

  private _deleteNode(node: BSTNode | null, value: number): BSTNode | null {
    if (!node) return null;

    if (value < node.value) {
      node.left = this._deleteNode(node.left, value);
    } else if (value > node.value) {
      node.right = this._deleteNode(node.right, value);
    } else {
      if (!node.left) return node.right;
      if (!node.right) return node.left;
      
      let minNode = this._findMin(node.right);
      node.value = minNode.value;
      // We keep the old ID so Framer Motion doesn't re-mount
      node.right = this._deleteNode(node.right, minNode.value);
    }
    return node;
  }

  private _findMin(node: BSTNode): BSTNode {
    while (node.left) node = node.left;
    return node;
  }

  search(value: number): BSTNode | null {
    let curr = this.root;
    while (curr) {
      if (value === curr.value) return curr;
      if (value < curr.value) curr = curr.left;
      else curr = curr.right;
    }
    return null;
  }
  
  calculateLayout(width: number, startY: number = 40, levelHeight: number = 80) {
    if (!this.root) return;
    this._calculatePositions(this.root, width / 2, startY, width / 4, levelHeight);
  }

  private _calculatePositions(node: BSTNode, x: number, y: number, offset: number, levelHeight: number) {
    node.x = x;
    node.y = y;
    // ensure minimum offset so nodes don't overlap
    const effectiveOffset = Math.max(offset, 40); 
    if (node.left) this._calculatePositions(node.left, x - effectiveOffset, y + levelHeight, offset / 2, levelHeight);
    if (node.right) this._calculatePositions(node.right, x + effectiveOffset, y + levelHeight, offset / 2, levelHeight);
  }
  
  getNodes(): BSTNode[] {
    const nodes: BSTNode[] = [];
    const traverse = (node: BSTNode | null) => {
      if (!node) return;
      nodes.push(node);
      traverse(node.left);
      traverse(node.right);
    };
    traverse(this.root);
    return nodes;
  }

  getEdges(): { source: BSTNode, target: BSTNode }[] {
    const edges: { source: BSTNode, target: BSTNode }[] = [];
    const traverse = (node: BSTNode | null) => {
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

  clone(): BST {
    const newBst = new BST();
    if (!this.root) return newBst;
    
    const cloneNode = (node: BSTNode): BSTNode => {
      const n = new BSTNode(node.value);
      n.id = node.id;
      n.x = node.x;
      n.y = node.y;
      if (node.left) n.left = cloneNode(node.left);
      if (node.right) n.right = cloneNode(node.right);
      return n;
    };
    newBst.root = cloneNode(this.root);
    return newBst;
  }
}
