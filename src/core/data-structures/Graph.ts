export interface GraphNode {
  id: string;
  label: string;
  x: number;
  y: number;
}

export interface GraphEdge {
  source: string;
  target: string;
  weight?: number;
}

export class Graph {
  nodes: GraphNode[] = [];
  edges: GraphEdge[] = [];
  isDirected: boolean = false;

  addNode(id: string, label?: string) {
    if (this.nodes.some(n => n.id === id)) return;
    this.nodes.push({
      id,
      label: label || id,
      x: 0,
      y: 0
    });
  }

  addEdge(source: string, target: string, weight?: number) {
    // Check if both nodes exist
    if (!this.nodes.some(n => n.id === source) || !this.nodes.some(n => n.id === target)) {
      return;
    }
    // Check if edge already exists
    const edgeExists = this.edges.some(e => 
      (e.source === source && e.target === target) ||
      (!this.isDirected && e.source === target && e.target === source)
    );
    if (edgeExists) return;

    this.edges.push({ source, target, weight });
  }

  removeNode(id: string) {
    this.nodes = this.nodes.filter(n => n.id !== id);
    this.edges = this.edges.filter(e => e.source !== id && e.target !== id);
  }

  removeEdge(source: string, target: string) {
    this.edges = this.edges.filter(e => 
      !(e.source === source && e.target === target) &&
      (this.isDirected || !(e.source === target && e.target === source))
    );
  }

  getNeighbors(nodeId: string): string[] {
    const neighbors: string[] = [];
    this.edges.forEach(e => {
      if (e.source === nodeId) {
        neighbors.push(e.target);
      } else if (!this.isDirected && e.target === nodeId) {
        neighbors.push(e.source);
      }
    });
    return neighbors;
  }

  getNeighborsWithWeights(nodeId: string): { id: string; weight: number }[] {
    const neighbors: { id: string; weight: number }[] = [];
    this.edges.forEach(e => {
      if (e.source === nodeId) {
        neighbors.push({ id: e.target, weight: e.weight ?? 1 });
      } else if (!this.isDirected && e.target === nodeId) {
        neighbors.push({ id: e.source, weight: e.weight ?? 1 });
      }
    });
    return neighbors;
  }

  calculateLayout(width: number, height: number) {
    if (this.nodes.length === 0) return;
    
    const centerX = width / 2;
    const centerY = height / 2 - 20;
    // Position nodes in a circle based on minimum container dimension
    const radius = Math.min(width, height) * 0.35; 
    
    this.nodes.forEach((node, index) => {
      // Calculate angle for circular layout
      const angle = (2 * Math.PI * index) / this.nodes.length - Math.PI / 2;
      node.x = centerX + radius * Math.cos(angle);
      node.y = centerY + radius * Math.sin(angle);
    });
  }

  clone(): Graph {
    const g = new Graph();
    g.isDirected = this.isDirected;
    g.nodes = this.nodes.map(n => ({ ...n }));
    g.edges = this.edges.map(e => ({ ...e }));
    return g;
  }
}
