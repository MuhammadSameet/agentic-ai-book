---
sidebar_label: Locomotion
---

# Locomotion in Humanoid Robotics

## Overview

Locomotion is one of the most fundamental and challenging capabilities in humanoid robotics. Bipedal walking, running, and navigating complex terrain require sophisticated control algorithms that coordinate multiple joints while maintaining dynamic balance. This section explores the principles, algorithms, and state-of-the-art approaches to humanoid locomotion.

## Fundamentals of Bipedal Locomotion

### The Bipedal Challenge

**Why is Bipedal Walking Hard?**

- **Inherent Instability**: Two-legged stance is naturally unstable
- **Dynamic Balance**: Must constantly adjust to maintain equilibrium
- **Hybrid Dynamics**: Alternating between single and double support phases
- **Underactuation**: Limited control authority during flight phases
- **Environmental Uncertainty**: Uneven terrain, obstacles, disturbances

### Gait Phases

#### Walking Gait Cycle

**Stance Phase (60% of cycle):**
1. **Initial Contact**: Heel strike
2. **Loading Response**: Weight transfer to leg
3. **Mid-Stance**: Body passes over foot
4. **Terminal Stance**: Heel rise
5. **Pre-Swing**: Toe-off preparation

**Swing Phase (40% of cycle):**
1. **Initial Swing**: Leg acceleration
2. **Mid-Swing**: Leg passes through
3. **Terminal Swing**: Leg deceleration for next contact

#### Running Gait Cycle

**Stance Phase (shorter than walking):**
- Single support only
- Higher forces
- Energy storage and return

**Flight Phase:**
- Both feet off ground
- Ballistic trajectory
- No ground contact forces

### Balance Concepts

#### Center of Mass (CoM)
The point where the total mass of the robot can be considered concentrated.

**CoM Dynamics:**
```
F = m · a_CoM
τ = dL/dt (rate of change of angular momentum)
```

#### Center of Pressure (CoP)
The point where the resultant ground reaction force acts.

**Properties:**
- Must lie within support polygon
- Can be measured with force plates
- Controlled through ankle torque

#### Support Polygon
The convex hull of all contact points with the ground.

**Stability Condition:**
- CoM projection should remain within support polygon (static)
- More complex for dynamic stability

#### Zero Moment Point (ZMP)

**Definition:**
The point on the ground where the moment of all active forces is zero about the horizontal axes.

**ZMP Criterion:**
For stable walking, ZMP must remain within the support polygon.

**ZMP Computation:**
```
x_ZMP = (Σ mᵢ·(zᵢ·ẍᵢ - xᵢ·z̈ᵢ + g·xᵢ)) / (Σ mᵢ·(z̈ᵢ + g))
y_ZMP = (Σ mᵢ·(zᵢ·ÿᵢ - yᵢ·z̈ᵢ + g·yᵢ)) / (Σ mᵢ·(z̈ᵢ + g))
```

## Locomotion Control Approaches

### ZMP-Based Control

#### Traditional ZMP Control

**Pipeline:**
1. Plan desired ZMP trajectory
2. Compute CoM trajectory from ZMP
3. Generate joint trajectories using inverse kinematics
4. Track trajectories with joint controllers

**Advantages:**
- Well-understood and proven
- Stable walking on flat ground
- Used in Honda ASIMO, HRP series

**Limitations:**
- Conservative (slow walking)
- Requires flat or known terrain
- Difficult for dynamic motions

#### ZMP Pattern Generation

**Linear Inverted Pendulum Model (LIPM):**

Simplified model for gait generation:

```
ẍ = (g/h) · x - (1/(m·h)) · τ
```

Where:
- x is CoM position
- h is CoM height (assumed constant)
- τ is torque at pivot point
- g is gravity

**Analytical Solution:**
```
x(t) = C₁·cosh(t/Tc) + C₂·sinh(t/Tc) + x_ZMP
```
Where Tc = √(h/g) is the time constant

**Applications:**
- Footstep planning
- CoM trajectory generation
- Real-time gait modification

### Capture Point and Divergent Component

#### Capture Point Theory

**Definition:**
The point on the ground where the robot must step to come to a stop.

**Computation (for LIPM):**
```
x_capture = x_CoM + Tc · ẋ_CoM
```

Where Tc = √(h/g)

**Applications:**
- Push recovery
- Step placement
- Stability assessment

#### Divergent Component of Motion (DCM)

**DCM Definition:**
```
ξ = x + Tc · ẋ
```

**DCM Dynamics:**
```
ξ̇ = (1/Tc) · (ξ - x_ZMP)
```

**Control Strategy:**
- Control DCM to follow desired trajectory
- DCM converges to stable limit cycle
- Enables dynamic walking

### Model Predictive Control (MPC)

#### MPC for Locomotion

**Formulation:**
```
minimize: Σ ||x_k - x_ref||²_Q + ||u_k||²_R
subject to: x_{k+1} = A·x_k + B·u_k
            ZMP constraints
            Joint limits
```

**Advantages:**
- Handles constraints explicitly
- Optimizes over future horizon
- Can incorporate terrain information
- Recovers from disturbances

**Implementation:**
- Quadratic Programming (QP) formulation
- Real-time solvers (OSQP, qpOASES)
- Update frequency: 50-200 Hz

#### Whole-Body MPC

**Extended Formulation:**
- Full robot dynamics
- Multiple contact points
- Task objectives
- Collision avoidance

**Computational Challenges:**
- High-dimensional optimization
- Real-time requirements
- Efficient formulations needed

### Orbital Energy

#### Orbital Energy Concept

**Definition:**
Conserved quantity in LIPM dynamics:

```
E_orbital = (1/2)·ẋ² - (g/(2h))·(x - x_ZMP)²
```

**Applications:**
- Stability analysis
- Step timing optimization
- Energy-efficient gait design

## Footstep Planning

### Footstep Location Selection

#### Capture Region

**Definition:**
The set of all possible capture points given robot capabilities.

**Computation:**
- Based on maximum step length
- Timing constraints
- Kinematic reachability

#### Optimization-Based Planning

**Objective:**
```
minimize: ||x_step - x_capture||² + cost_other
subject to: Kinematic constraints
            Collision avoidance
            Terrain constraints
```

**Cost Terms:**
- Distance to capture point
- Energy efficiency
- Comfort/naturalness
- Task objectives

### Footstep Timing

#### Adaptive Timing

**Considerations:**
- Current state (velocity, position)
- Terrain difficulty
- Desired walking speed
- Stability margins

**Timing Optimization:**
```
minimize: Time + α·Energy + β·Instability
subject to: Dynamic feasibility
            Contact constraints
```

### Terrain Adaptation

#### Uneven Terrain

**Challenges:**
- Unknown ground height
- Sloped surfaces
- Discrete obstacles (stairs, rocks)

**Approaches:**
- Online terrain estimation
- Adaptive foot placement
- Ankle strategy for slopes
- Step-to-step adjustment

#### Rough Terrain

**Additional Considerations:**
- Foot orientation on slopes
- Multiple contact points
- Hand contacts for support
- Reduced stability margins

**Control Strategies:**
- Conservative ZMP margins
- Slower walking speeds
- Increased sensing frequency
- Reactive adjustments

## Dynamic Locomotion

### Running

#### Running Dynamics

**Key Differences from Walking:**
- Flight phase (no ground contact)
- Higher ground reaction forces
- Energy storage in tendons/structures
- Different stability criteria

**Control Challenges:**
- Impact absorption
- Energy management
- Aerial phase control
- Landing stability

#### Running Controllers

**Spring-Loaded Inverted Pendulum (SLIP):**

Model for running dynamics:

```
E_total = (1/2)·m·v² + (1/2)·k·(l₀ - l)² + m·g·z
```

**Control Strategy:**
- Adjust leg stiffness
- Control touchdown angle
- Manage energy injection
- Handle flight phase

### Jumping

#### Jump Phases

1. **Preparation**: Crouch for energy storage
2. **Take-off**: Rapid extension for impulse
3. **Flight**: Ballistic trajectory
4. **Landing**: Impact absorption

#### Jump Control

**Take-off:**
- Optimize impulse for desired trajectory
- Coordinate all joints for maximum power
- Manage angular momentum

**Landing:**
- Prepare for impact
- Absorb energy through joints
- Regain stable configuration
- Transition to walking or next jump

### Acrobatic Motions

#### Backflips and Frontflips

**Requirements:**
- High power actuators
- Fast control loops
- Precise timing
- Angular momentum management

**Control Approach:**
- Pre-planned trajectory
- Mid-air configuration adjustment
- Landing preparation
- Recovery strategy

#### Parkour

**Boston Dynamics Atlas:**
- Demonstrated running, jumping, climbing
- Combination of planning and learning
- Real-time adaptation
- Impressive robustness

## Learning-Based Locomotion

### Reinforcement Learning for Walking

#### RL Formulation

**State:**
- Joint angles and velocities
- IMU readings
- Contact states
- Desired velocity command

**Actions:**
- Joint position/velocity/torque commands
- Foot placement targets

**Rewards:**
- Forward velocity tracking
- Energy efficiency
- Stability (no falling)
- Natural gait

#### Sim-to-Real Transfer

**Domain Randomization:**
- Randomize physical parameters
- Vary terrain properties
- Add sensor noise
- Change visual appearance

**Training:**
- Massive parallel simulation
- Millions of steps
- Diverse scenarios

**Deployment:**
- Direct policy transfer
- Minimal fine-tuning
- Robust to variations

### Imitation Learning

#### Learning from Human Motion

**Motion Capture Data:**
- Record human walking/running
- Map to robot kinematics
- Train policy to reproduce
- Adapt to robot limitations

**Advantages:**
- Natural-looking motion
- Leverages human expertise
- Faster than pure RL

**Challenges:**
- Morphology differences
- Dynamic feasibility
- Contact timing

### Hybrid Approaches

#### RL + MPC

**Combination:**
- MPC for high-level planning
- RL for low-level control
- Best of both approaches

**Architecture:**
```
Command → MPC (footstep planning) → RL (joint control) → Robot
```

#### Learning-Enhanced MPC

**Learned Components:**
- Dynamics model
- Cost function
- Terminal cost
- Disturbance prediction

## Special Locomotion Modes

### Stair Climbing

#### Challenges

- Discrete footholds
- Height variation
- Limited foot placement
- Increased stability requirements

#### Strategies

**Foot Placement:**
- Full foot contact when possible
- Heel/toe clearance
- Consistent step pattern

**Balance:**
- Slower motion
- Larger stability margins
- Hand support if available

### Backward Walking

**Applications:**
- Retreat from obstacles
- Tight space navigation
- Task requirements

**Differences:**
- Reduced visibility
- Different muscle/joint usage
- Stability challenges

### Sideways Walking

**Applications:**
- Narrow passages
- Lateral adjustments
- Dance-like motions

**Characteristics:**
- Different gait pattern
- Reduced speed
- Lateral stability focus

### Turning

**In-Place Turning:**
- Pivot on one foot
- Step turning
- Continuous rotation

**Turning While Walking:**
- Curved path
- Differential step lengths
- CoM trajectory adjustment

## Evaluation Metrics

### Performance Metrics

**Speed:**
- Maximum walking/running speed
- Acceleration capability
- Turning rate

**Efficiency:**
- Cost of transport (energy per distance)
- Battery life during locomotion
- Regenerative energy recovery

**Robustness:**
- Push recovery capability
- Terrain variation tolerance
- Failure rate

**Quality:**
- Gait naturalness
- Smoothness of motion
- Noise level

### Stability Metrics

**Margin of Stability:**
- Distance from ZMP to support polygon edge
- Time-to-fall measures
- Capture point feasibility

**Recovery:**
- Maximum recoverable push
- Recovery time
- Number of recovery steps

## Summary

Locomotion remains one of the most active research areas in humanoid robotics. From classical ZMP-based control to modern learning-based approaches, the field continues to advance rapidly. Dynamic walking, running, and even acrobatic skills are now possible, though challenges remain in terms of efficiency, robustness, and adaptability to complex real-world environments.

## Further Reading

- "Bipedal Locomotion: Stability, Analysis and Control" by Goswami
- "Legged Robots That Balance" by Raibert
- IEEE-RAS Humanoids Conference
- IEEE Transactions on Robotics
