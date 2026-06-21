import type { ModuleContent } from '../../types/content';

export const bfsContent: ModuleContent = {
  id: 'bfs',
  title: 'Breadth First Search (BFS)',
  chapterReference: 'Chapter 11: Graphs',
  theory: {
    definition: 'Breadth First Search (BFS) is a graph traversal algorithm that starts from a source node and explores the graph level by level. First, it visits all nodes directly adjacent to the source. Then, it moves on to visit the adjacent nodes of those nodes, and this process continues until all reachable nodes are visited. Closest vertices are visited before others, traversing vertices level by level.',
    representation: 'Graphs can be represented using an Adjacency Matrix (a 2D array of size V x V) or an Adjacency List (an array of lists where each list describes the neighbors of a vertex). BFS uses an auxiliary Queue data structure to keep track of vertices to be explored, and a Visited array or set to avoid visiting the same node multiple times.',
    operations: [
      { name: 'Queue Initialization', description: 'Initialize the queue with the starting source node and mark it as visited.' },
      { name: 'Dequeue & Visit', description: 'Pop the front element from the queue and add it to the traversal list.' },
      { name: 'Neighbor Exploration', description: 'For each adjacent neighbor of the dequeued node, if it is unvisited, mark it as visited and enqueue it.' }
    ]
  },
  complexity: {
    time: {
      best: 'O(V + E)',
      average: 'O(V + E)',
      worst: 'O(V + E)'
    },
    space: 'O(V) - for the queue and visited set'
  },
  applications: [
    'Shortest Path in an Unweighted Graph: BFS finds the path with the minimum number of edges.',
    'Cycle Detection: Can detect cycles in both directed and undirected graphs.',
    'Connected Components: Finds all reachable nodes in a graph component.',
    'Web Crawlers: Crawling pages link by link to index pages.',
    'Routing Algorithms: Used in peer-to-peer networks to find neighbor nodes.'
  ],
  algorithms: {
    bfs: {
      name: 'Breadth First Search',
      pseudocode: [
        'Step 1: IF GRAPH is Empty',
        '            RETURN',
        '        [END OF IF]',
        'Step 2: Initialize QUEUE Q and VISITED set/array',
        'Step 3: Enqueue START_NODE into Q, and mark START_NODE as VISITED',
        'Step 4: Repeat while Q is not empty',
        '            SET CURR = Dequeue from Q',
        '            Write CURR->INFO (Visit node)',
        '            For each neighbor NEIGH of CURR',
        '                IF NEIGH is not in VISITED',
        '                    Mark NEIGH as VISITED',
        '                    Enqueue NEIGH into Q',
        '                [END OF IF]',
        '            [END OF LOOP]',
        '        [END OF LOOP]',
        'Step 5: EXIT'
      ]
    }
  },
  interviewQuestions: [
    { question: 'What is the main difference between BFS and DFS?', answer: 'BFS explores the graph level-by-level (using a Queue), visiting all vertices closest to the starting node first. DFS explores as deep as possible along each branch (using a Stack or Recursion) before backtracking.' },
    { question: 'Why does BFS find the shortest path in an unweighted graph?', answer: 'Since BFS explores level by level, when it first reaches any node, it must have traveled the minimum number of edges from the source node.' },
    { question: 'What is the space complexity of BFS?', answer: 'O(V), where V is the number of vertices. In the worst case, the queue may hold all vertices (e.g., in a star graph where one node is connected to all other nodes).' }
  ],
  challengeQuestions: [
    { title: 'Find Shortest Path in Unweighted Graph', description: 'Given an undirected graph and a starting node, find the length of the shortest path to all other nodes.', difficulty: 'Easy' },
    { title: 'Word Ladder', description: 'Given two words (beginWord and endWord), and a dictionary wordList, find the length of the shortest transformation sequence from beginWord to endWord.', difficulty: 'Hard' }
  ]
};
