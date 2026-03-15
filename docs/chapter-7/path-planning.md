---
sidebar_label: Path Planning
---

# Chapter 7: Navigation & Mobility - Path Planning

## Overview

Path planning is a fundamental aspect of robotic navigation, determining how a robot moves from its current location to a desired destination while avoiding obstacles. This chapter explores various path planning algorithms, techniques, and their applications in mobile robotics and autonomous systems.

## Fundamentals of Path Planning

### Problem Definition
Core elements of the path planning problem:

- **Configuration Space (C-Space)**: Representation of robot's possible states
  - **Position Coordinates**: X, Y, Z position of robot
  - **Orientation Angles**: Roll, pitch, yaw angles
  - **Joint Angles**: For articulated robots
  - **Obstacle Space**: Forbidden regions in C-space
  - **Free Space**: Navigable regions in C-space

- **Start and Goal States**: Initial and desired robot configurations
  - **Start Configuration**: Initial position and orientation
  - **Goal Configuration**: Desired final position and orientation
  - **Configuration Space**: All possible robot states
  - **Path**: Continuous sequence of configurations connecting start and goal
  - **Collision-Free**: Path must not intersect obstacles

- **Constraints and Requirements**: Factors affecting path planning
  - **Kinematic Constraints**: Motion limitations (e.g., differential drive)
  - **Dynamic Constraints**: Acceleration and force limits
  - **Environmental Constraints**: Obstacles and forbidden areas
  - **Temporal Constraints**: Time bounds and deadlines
  - **Optimality Criteria**: Cost functions to minimize (distance, time, energy)

### Types of Path Planning

#### Global Path Planning
Planning with complete environmental knowledge:

- **Map-Based Planning**: Using pre-built maps
  - **Topological Maps**: Graph representations of navigable space
  - **Metric Maps**: Precise geometric representations
  - **Grid Maps**: Discretized space representations
  - **Feature Maps**: Landmark-based representations
  - **Hybrid Maps**: Combinations of different map types

- **Static Environments**: Unchanging obstacle configuration
  - **Offline Planning**: Paths computed before execution
  - **Optimal Solutions**: Guaranteed optimal path computation
  - **Complete Algorithms**: Will find solution if one exists
  - **Preprocessing**: Path computation can be done in advance
  - **Reusability**: Same path can be reused multiple times

#### Local Path Planning
Planning with limited environmental knowledge:

- **Reactive Planning**: Immediate response to sensed environment
  - **Obstacle Avoidance**: Real-time obstacle detection and avoidance
  - **Sensor-Based**: Depends on current sensor readings
  - **Local Optima**: Risk of getting trapped in local minima
  - **Real-Time**: Immediate computation required
  - **Adaptability**: Adjusts to changing environment

- **Dynamic Environments**: Moving obstacles and changing conditions
  - **Moving Obstacles**: Avoidance of dynamic obstacles
  - **Uncertain Information**: Handling uncertain sensor data
  - **Prediction**: Predicting future obstacle positions
  - **Replanning**: Continuous path updates
  - **Temporal Planning**: Time-dependent obstacle trajectories

## Classical Path Planning Algorithms

### Graph-Based Algorithms

#### Dijkstra's Algorithm
Finding shortest paths in weighted graphs:

- **Algorithm Principle**: Systematic exploration of nodes
  - **Initialization**: Set distances to infinity except start (0)
  - **Priority Queue**: Process nodes in order of distance
  - **Relaxation**: Update neighbor distances if shorter path found
  - **Visited Set**: Track processed nodes
  - **Termination**: Stop when goal is reached

- **Characteristics**: Properties and behavior
  - **Completeness**: Guaranteed to find path if one exists
  - **Optimality**: Finds shortest path in weighted graphs
  - **Time Complexity**: O((V + E) log V) with binary heap
  - **Space Complexity**: O(V) for storing distances
  - **Positive Weights**: Requires non-negative edge weights

- **Applications**: Where Dijkstra is most effective
  - **Grid Maps**: Pathfinding on discrete grids
  - **Road Networks**: Vehicle navigation systems
  - **Network Routing**: Data packet routing
  - **Game AI**: NPC movement in games
  - **Robot Navigation**: Indoor robot path planning

#### A* Algorithm
Heuristic-guided shortest path search:

- **Algorithm Enhancement**: Dijkstra with heuristic function
  - **Heuristic Function**: Estimate distance to goal
  - **Evaluation Function**: f(n) = g(n) + h(n)
  - **g(n)**: Actual cost from start to node
  - **h(n)**: Estimated cost from node to goal
  - **Admissible Heuristic**: Never overestimates actual cost

- **Heuristic Functions**: Common distance estimations
  - **Euclidean Distance**: Straight-line distance
  - **Manhattan Distance**: Sum of absolute coordinate differences
  - **Chebyshev Distance**: Maximum coordinate difference
  - **Octile Distance**: Combination of Manhattan and diagonal movement
  - **Custom Heuristics**: Domain-specific optimizations

- **Characteristics**: Performance and properties
  - **Completeness**: Guaranteed to find solution if exists
  - **Optimality**: Finds optimal path with admissible heuristic
  - **Efficiency**: More efficient than Dijkstra with good heuristic
  - **Time Complexity**: Depends on heuristic quality
  - **Space Complexity**: O(b^d) where b is branching factor

- **Applications**: Practical uses
  - **GPS Navigation**: Route planning in road networks
  - **Game Development**: Character pathfinding
  - **Robotics**: Mobile robot navigation
  - **Network Routing**: Communication network paths
  - **Puzzle Solving**: Solution path discovery

### Sampling-Based Algorithms

#### Rapidly-exploring Random Trees (RRT)
Probabilistically complete path planning:

- **Algorithm Concept**: Incremental tree growth
  - **Random Sampling**: Sample random configurations
  - **Nearest Node**: Find closest node in existing tree
  - **Steering**: Extend tree toward sample
  - **Collision Checking**: Verify extension is collision-free
  - **Iteration**: Repeat until goal is reached

- **Variants and Improvements**: RRT enhancements
  - **RRT-Connect**: Bidirectional RRT with two trees
  - **RRT* (RRT-star)**: Asymptotically optimal version
  - **Informed RRT***: Optimal planning with search space restriction
  - **Anytime RRT**: Continuous improvement of solution
  - **Multi-Query RRT**: Multiple path planning from same roadmap

- **Characteristics**: Strengths and limitations
  - **Probabilistic Completeness**: Solution probability approaches 1 over time
  - **High-Dimensional Spaces**: Effective in high-dimensional C-spaces
  - **Kinodynamic Constraints**: Can handle differential constraints
  - **Anytime Algorithm**: Can return solution at any time
  - **No Optimality**: Basic RRT doesn't guarantee optimality

- **Applications**: Where RRT excels
  - **Articulated Robots**: High-DOF manipulator planning
  - **Kinodynamic Planning**: Non-holonomic vehicle planning
  - **Complex Environments**: Narrow passages and high dimensionality
  - **Real-Time Planning**: Online path planning applications
  - **Multi-Robot Systems**: Coordinated path planning

#### Probabilistic Roadmaps (PRM)
Pre-computed roadmap approach:

- **Algorithm Structure**: Two-phase approach
  - **Roadmap Construction**: Pre-compute connectivity graph
  - **Path Query**: Find path using pre-computed graph
  - **Random Sampling**: Sample free configurations
  - **Local Planning**: Connect nearby samples
  - **Path Extraction**: Find path using graph search

- **Implementation Details**: Construction and query phases
  - **Sampling Strategy**: Uniform, adaptive, or biased sampling
  - **Connection Radius**: Distance for connecting samples
  - **Local Planner**: Method for connecting configurations
  - **Collision Detection**: Verification of connections
  - **Query Processing**: Start/goal connection and path search

- **Characteristics**: Performance properties
  - **Multi-Query Capability**: Efficient for multiple queries
  - **Preprocessing**: Time-consuming construction phase
  - **Memory Usage**: Stores roadmap graph
  - **Scalability**: Good for complex static environments
  - **Probabilistic Completeness**: Approaches completeness with more samples

- **Applications**: Suitable scenarios
  - **Fixed Environments**: Static obstacle configurations
  - **Multi-Query Planning**: Many start-goal pairs
  - **Precomputed Maps**: Navigation in known environments
  - **Multi-Robot Planning**: Coordination in shared space
  - **Assembly Planning**: Complex manipulation planning

## Grid-Based Algorithms

### A* on Grids
Adaptation of A* for grid-based environments:

- **Grid Representation**: Discrete space modeling
  - **Cell Decomposition**: Divide space into discrete cells
  - **Connectivity**: Define adjacency relationships
  - **Cost Assignment**: Assign costs to traversing cells
  - **Obstacle Marking**: Mark occupied cells
  - **Heuristic Calculation**: Distance estimation in grid

- **Implementation Details**: Grid-specific considerations
  - **8-Connected vs 4-Connected**: Diagonal movement options
  - **Diagonal Movement Cost**: Square root of 2 for diagonals
  - **Any-Angle Path**: Post-processing for smoother paths
  - **Jump Point Search**: Optimization for uniform-cost grids
  - **Theta* Algorithm**: Any-angle path planning on grids

- **Optimizations**: Performance improvements
  - **Hierarchical Grids**: Multi-resolution grid representation
  - **Visibility Graphs**: Precompute line-of-sight connections
  - **Navigation Meshes**: Convex polygon-based representation
  - **Cache Optimization**: Memory access pattern improvements
  - **Parallel Processing**: Multi-threaded algorithm variants

### Dynamic Programming Methods
Sequential optimization approaches:

- **Value Iteration**: Bellman equation-based approach
  - **State Values**: Expected cost-to-go for each state
  - **Policy Iteration**: Iteratively improve action policy
  - **Discount Factor**: Trade-off between immediate and future costs
  - **Convergence**: Iterative improvement until convergence
  - **Optimality**: Guarantees optimal policy

- **D*-Lite**: Incremental replanning for dynamic environments
  - **Incremental Updates**: Update path when environment changes
  - **Replanning Efficiency**: Reuse previous computations
  - **Dynamic Obstacles**: Handle moving obstacles
  - **Real-Time Performance**: Efficient for online planning
  - **Optimality Preservation**: Maintains optimal solutions

## Motion Planning Algorithms

### Potential Field Methods
Force-based navigation:

- **Concept**: Robot moves under artificial force fields
  - **Attractive Field**: Pulls toward goal
  - **Repulsive Field**: Pushes away from obstacles
  - **Resultant Force**: Combined attractive and repulsive forces
  - **Gradient Descent**: Move along negative gradient
  - **Local Minima**: Robot can get trapped in local minima

- **Variants and Improvements**: Addressing limitations
  - **Virtual Force Fields**: Additional forces for better behavior
  - **Fuzzy Potential Fields**: Uncertainty handling
  - **Neural Network Fields**: Learned potential functions
  - **Hybrid Approaches**: Combine with other methods
  - **Random Walks**: Escape local minima with random moves

- **Applications**: Suitable scenarios
  - **Real-Time Navigation**: Fast response to sensor data
  - **Sensor-Based Planning**: Reactive to immediate environment
  - **Multi-Robot Systems**: Distributed coordination
  - **Simple Environments**: Few local minima
  - **Obstacle Avoidance**: Local obstacle avoidance

### Visibility Graph
Exact planning for polygonal obstacles:

- **Construction**: Create visibility graph
  - **Vertices**: Start, goal, and obstacle corner vertices
  - **Edges**: Connect mutually visible vertices
  - **Visibility Check**: Verify line-of-sight between vertices
  - **Graph Completion**: Complete visibility graph
  - **Path Finding**: Apply shortest path algorithm

- **Characteristics**: Properties and limitations
  - **Exact Solution**: Guarantees optimal path
  - **Polygonal Obstacles**: Works with polygonal geometry
  - **O(n³) Complexity**: Cubic time complexity
  - **Complete Algorithm**: Finds solution if one exists
  - **Memory Usage**: Stores complete visibility graph

- **Variants**: Extended visibility methods
  - **Reduced Visibility Graph**: Fewer edges for efficiency
  - **Tangent Graph**: Tangent lines between convex obstacles
  - **Sweep-Line Algorithm**: Efficient visibility computation
  - **Generalized Visibility**: Curved obstacle handling
  - **Dynamic Visibility**: Moving obstacle handling

## Advanced Path Planning Techniques

### Multi-Modal Path Planning
Handling multiple motion modes:

- **Mode Switching**: Different motion capabilities
  - **Driving Mode**: Forward/backward movement
  - **Turning Mode**: Rotation in place
  - **Parking Mode**: Precise positioning
  - **Transition Costs**: Costs for mode switching
  - **Hybrid Automata**: Mathematical framework

- **Applications**: Complex vehicle planning
  - **Car-Like Robots**: Ackermann steering constraints
  - **Differential Drive**: Rotation and translation modes
  - **Legged Robots**: Walking, crawling, climbing modes
  - **Aerial Vehicles**: Hovering, forward flight modes
  - **Marine Vehicles**: Surface and underwater modes

### Time-Dependent Path Planning
Dynamic environment planning:

- **Temporal Constraints**: Time-varying elements
  - **Moving Obstacles**: Predicted future positions
  - **Traffic Lights**: Synchronization with traffic signals
  - **Schedule Constraints**: Time windows for destinations
  - **Weather Changes**: Environmental condition changes
  - **Human Activity**: Predicted human movement patterns

- **4D Planning**: Space and time dimensions
  - **Spatio-Temporal Graphs**: Space-time representation
  - **Velocity Profiles**: Time-dependent speed planning
  - **Conflict Resolution**: Avoiding temporal collisions
  - **Schedule Optimization**: Minimizing delays
  - **Uncertainty Handling**: Probabilistic temporal planning

## Multi-Robot Path Planning

### Centralized Approaches
Coordinated planning for multiple robots:

- **Configuration Space**: Joint configuration space approach
  - **Joint Configuration**: Combined state of all robots
  - **Joint Obstacles**: Collision configurations
  - **Joint Path**: Path through joint configuration space
  - **Exponential Growth**: Complexity grows exponentially with robots
  - **Optimality**: Can achieve globally optimal solutions

- **Prioritized Planning**: Sequential planning with priorities
  - **Priority Assignment**: Order of robot planning
  - **Reservation**: Reserve space/time for planned robots
  - **Replanning**: Adjust plans when conflicts arise
  - **Efficiency**: More efficient than joint planning
  - **Suboptimality**: May not find globally optimal solution

### Decentralized Approaches
Distributed planning methods:

- **Conflict-Based Search (CBS)**: Hierarchical conflict resolution
  - **High-Level Search**: Resolve conflicts between agents
  - **Low-Level Search**: Find individual paths
  - **Constraint Propagation**: Share conflict information
  - **Optimality**: Maintains optimality of individual paths
  - **Scalability**: Better scalability than centralized methods

- **Prioritized Scheduling**: Time-based coordination
  - **Schedule Negotiation**: Coordinate robot schedules
  - **Resource Allocation**: Allocate space-time resources
  - **Deadlock Avoidance**: Prevent system deadlocks
  - **Communication**: Coordination between robots
  - **Flexibility**: Adapt to changing conditions

## Implementation Considerations

### Computational Complexity
Performance factors in path planning:

- **Time Complexity**: Computation time requirements
  - **Polynomial Time**: Efficient for real-time applications
  - **Exponential Time**: Suitable for offline planning
  - **Anytime Algorithms**: Return solution at any time
  - **Approximation**: Trade accuracy for speed
  - **Parallel Processing**: Multi-core optimization

- **Space Complexity**: Memory requirements
  - **Graph Storage**: Store connectivity information
  - **Search Trees**: Maintain search data structures
  - **Precomputed Data**: Store lookup tables and indices
  - **Real-Time Constraints**: Limited memory systems
  - **Embedded Systems**: Memory-constrained environments

### Real-World Challenges
Practical implementation issues:

- **Sensor Uncertainty**: Imperfect environmental knowledge
  - **Probabilistic Maps**: Represent uncertain information
  - **Robust Planning**: Account for sensor errors
  - **Replanning**: Update plans with new information
  - **Information Gathering**: Active sensing for better knowledge
  - **Bayesian Framework**: Update beliefs with observations

- **Dynamic Environments**: Moving obstacles and changing conditions
  - **Predictive Models**: Forecast future states
  - **Reactive Planning**: Adjust to unexpected changes
  - **Safe Regions**: Maintain safe buffer zones
  - **Emergency Stops**: Collision avoidance protocols
  - **Uncertainty Propagation**: Track prediction uncertainty

### Optimization Criteria
Multiple objectives in path planning:

- **Multi-Objective Planning**: Balancing competing goals
  - **Pareto Optimality**: Trade-off between objectives
  - **Weighted Sum**: Combine objectives with weights
  - **Lexicographic Ordering**: Priority-based objectives
  - **Constrained Optimization**: Constraint-based approach
  - **Preference Modeling**: User preference incorporation

- **Common Objectives**: Typical optimization goals
  - **Path Length**: Minimize distance traveled
  - **Travel Time**: Minimize time to goal
  - **Energy Consumption**: Minimize power usage
  - **Safety**: Maximize distance from obstacles
  - **Comfort**: Minimize acceleration/jerk

## Future Trends

### Machine Learning Integration
AI-enhanced path planning:

- **Learning from Demonstration**: Imitation learning approaches
  - **Behavior Cloning**: Learn from expert demonstrations
  - **Inverse Reinforcement Learning**: Learn reward functions
  - **Generative Models**: Generate diverse path examples
  - **Transfer Learning**: Apply learned policies to new environments
  - **Meta-Learning**: Learn to adapt quickly to new tasks

- **Deep Reinforcement Learning**: End-to-end learning approaches
  - **Deep Q-Networks**: Value-based learning
  - **Actor-Critic Methods**: Policy and value learning
  - **Continuous Control**: Handle continuous action spaces
  - **Multi-Agent Learning**: Coordinated multi-robot learning
  - **Curriculum Learning**: Progressive difficulty increase

### Advanced Algorithms
Emerging path planning techniques:

- **Topological Path Planning**: High-level route planning
  - **Topological Maps**: Place-based navigation
  - **Homology Theory**: Topological space characterization
  - **Persistent Homology**: Robust topological features
  - **Topological Persistence**: Stable path homology
  - **Coordinate-Free**: Topology-based navigation

- **Bio-Inspired Methods**: Nature-inspired algorithms
  - **Ant Colony Optimization**: Pheromone-based path selection
  - **Particle Swarm Optimization**: Collective intelligence
  - **Genetic Algorithms**: Evolutionary optimization
  - **Neural Networks**: Brain-inspired path planning
  - **Swarm Intelligence**: Collective behavior algorithms

This chapter has explored the fundamental concepts and algorithms of path planning for robotic navigation. The next chapter will examine localization techniques for determining robot position in the environment.