import type { ModuleContent } from '../../types/content';

export const dijkstraContent: ModuleContent = {
  id: 'dijkstra',
  title: "Dijkstra's Algorithm",
  chapterReference: 'Chapter 11: Graphs',
  theory: {
    definition: "Dijkstra's Algorithm finds the shortest path from a source vertex to all other vertices in a weighted graph with non-negative edge weights. The idea is to maintain a distance array dist[] initialized to infinity for all vertices and 0 for the source. At every step, the algorithm picks the unfinalized vertex with the minimum distance, then updates the distances of its adjacent vertices if a shorter path through it is found.",
    representation: "The algorithm uses a Priority Queue (min-heap) that always selects the node with the smallest current distance, ensuring that we explore the shortest paths first. Two sets are maintained: one contains vertices whose shortest distance is finalized, the other contains vertices not yet finalized. An adjacency list with weights is used to represent the graph.",
    operations: [
      { name: 'Initialize', description: 'Create a dist[] array of size V, set all values to ∞, set dist[source] = 0, and insert the source into the priority queue.' },
      { name: 'Extract Min', description: 'Remove the vertex with the smallest distance from the priority queue.' },
      { name: 'Relax Edges', description: 'For each neighbor v of the extracted vertex u, check if dist[u] + weight(u,v) < dist[v]. If so, update dist[v] and push the new entry into the priority queue.' },
      { name: 'Finalize', description: 'Once a vertex is extracted from the priority queue, its shortest distance is finalized and it will not be processed again.' }
    ]
  },
  complexity: {
    time: {
      best: 'O((V+E) log V)',
      average: 'O((V+E) log V)',
      worst: 'O((V+E) log V)'
    },
    space: 'O(V + E) - adjacency list, dist array, and priority queue'
  },
  applications: [
    'GPS Navigation: Finding the shortest driving route between two locations.',
    'Network Routing Protocols (OSPF): Finding optimal paths for data packets.',
    'Social Networks: Finding the closest connection or shortest interaction chain.',
    'Airline Routing: Finding cheapest or shortest flight paths.',
    'Robotics: Path planning for robots in weighted grid environments.'
  ],
  algorithms: {
    dijkstra: {
      name: "Dijkstra's Shortest Path",
      pseudocode: [
        'Step 1: Create dist[] of size V, set all to ∞',
        'Step 2: SET dist[source] = 0',
        'Step 3: Insert (0, source) into Priority Queue PQ',
        'Step 4: Repeat while PQ is not empty',
        '            (d, u) = Extract-Min from PQ',
        '            IF d > dist[u]',
        '                CONTINUE (stale entry)',
        '            [END OF IF]',
        '            Mark u as finalized',
        '            For each neighbor v of u with weight w',
        '                IF dist[u] + w < dist[v]',
        '                    SET dist[v] = dist[u] + w',
        '                    Insert (dist[v], v) into PQ',
        '                [END OF IF]',
        '            [END OF LOOP]',
        '        [END OF LOOP]',
        'Step 5: dist[] contains shortest distances',
        'Step 6: EXIT'
      ]
    }
  },
  interviewQuestions: [
    { question: "Why doesn't Dijkstra's work with negative edge weights?", answer: "Dijkstra's assumes that once a vertex is extracted from the priority queue, its shortest distance is finalized. With negative weights, a later path through another vertex could yield a smaller total distance, invalidating this assumption." },
    { question: "What is the time complexity of Dijkstra's with a binary heap?", answer: "O((V + E) log V). Each vertex is extracted from the heap at most once (O(V log V)), and each edge relaxation involves a heap insertion (O(E log V))." },
    { question: "How does the priority queue help in Dijkstra's?", answer: "The priority queue always selects the node with the smallest current distance, ensuring that we explore the shortest paths first and avoid unnecessary processing of longer paths." },
    { question: "Can Dijkstra's handle disconnected graphs?", answer: "Yes. Unreachable vertices will simply retain their initial distance of ∞ when the algorithm terminates." }
  ],
  challengeQuestions: [
    { title: 'Network Delay Time', description: 'There are N network nodes. Given times (a list of travel times as directed edges), find the time it takes for all nodes to receive a signal sent from node K.', difficulty: 'Medium' },
    { title: 'Path With Minimum Effort', description: 'You are given a 2D grid of heights. Find the path from top-left to bottom-right that minimizes the maximum absolute difference in heights between consecutive cells.', difficulty: 'Medium' },
    { title: 'Cheapest Flights Within K Stops', description: 'Find the cheapest price from src to dst with at most K stops. If there is no such route, return -1.', difficulty: 'Hard' }
  ]
};
