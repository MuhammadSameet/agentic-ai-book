---
sidebar_label: Kinematics
---

# Kinematics in Humanoid Robotics

## Overview

Kinematics is the study of motion without considering the forces that cause it. In humanoid robotics, kinematics provides the mathematical foundation for understanding and controlling the relationship between joint angles and the position and orientation of the robot's limbs and end-effectors. This section covers both forward and inverse kinematics, essential concepts for humanoid robot control.

## Fundamental Concepts

### Rigid Body Transformations

#### Coordinate Frames
Every link in a humanoid robot has an associated coordinate frame:

- **Base Frame**: Fixed to the robot's torso or world
- **Joint Frames**: Attached to each joint
- **End-Effector Frame**: At the hand or foot
- **World Frame**: Global reference frame

#### Homogeneous Transformations
Homogeneous transformation matrices represent both rotation and translation:

```
T = [R  p]
    [0  1]
```

Where:
- R is a 3×3 rotation matrix
- p is a 3×1 position vector
- T is a 4×4 homogeneous transformation matrix

#### Rotation Representations

**Rotation Matrices:**
- 3×3 orthogonal matrices
- 9 parameters with 6 constraints
- Easy to compose (matrix multiplication)
- No singularities

**Euler Angles:**
- Three sequential rotations (e.g., roll-pitch-yaw)
- Intuitive for humans
- Suffer from gimbal lock
- Multiple conventions exist

**Quaternions:**
- 4 parameters for 3D rotation
- No singularities
- Efficient composition
- Essential for smooth interpolation

**Axis-Angle:**
- Rotation axis and angle
- 4 parameters (3 for axis, 1 for angle)
- Intuitive representation
- Used in exponential coordinates

### Denavit-Hartenberg (DH) Parameters

The DH convention provides a systematic way to describe robot kinematics:

#### Four DH Parameters

1. **Link Length (a)**: Distance along x-axis
2. **Link Twist (α)**: Rotation about x-axis
3. **Link Offset (d)**: Distance along z-axis
4. **Joint Angle (θ)**: Rotation about z-axis

#### DH Transformation Matrix

```
T = Rot(z,θ) · Trans(z,d) · Trans(x,a) · Rot(x,α)
```

#### Modified DH Parameters
Alternative convention with different parameter assignment:
- Often more intuitive for complex robots
- Better for branched kinematic chains
- Commonly used in humanoid robotics

## Forward Kinematics

### Problem Definition

**Given:**
- Joint angles θ = [θ₁, θ₂, ..., θₙ]
- Robot kinematic parameters (DH parameters)

**Find:**
- End-effector pose (position and orientation)
- Typically as a homogeneous transformation matrix

### Solution Approach

#### Chain Rule
The transformation from base to end-effector is the product of individual joint transformations:

```
T_base_ee = T₁ · T₂ · T₃ · ... · Tₙ
```

Where each Tᵢ is the transformation across joint i.

#### Computational Implementation

```python
def forward_kinematics(joint_angles, dh_params):
    T = identity_matrix()
    for i, (theta, d, a, alpha) in enumerate(dh_params):
        T_i = dh_transform(theta + joint_angles[i], d, a, alpha)
        T = T @ T_i
    return T
```

### Example: Humanoid Arm

Consider a 7-DoF humanoid arm (shoulder, elbow, wrist):

**Joint Configuration:**
1. Shoulder pitch (θ₁)
2. Shoulder roll (θ₂)
3. Shoulder yaw (θ₃)
4. Elbow pitch (θ₄)
5. Wrist pitch (θ₅)
6. Wrist roll (θ₆)
7. Wrist yaw (θ₇)

**Forward Kinematics:**
- Compute transformation for each joint
- Multiply transformations in sequence
- Result: Hand position and orientation in base frame

### Kinematic Chains in Humanoids

#### Serial Chains
- Open kinematic chains
- Each link connected to at most two others
- Examples: Arms, legs (when not in contact)

**Properties:**
- Simple forward kinematics
- Unique solution always exists
- Computationally efficient

#### Parallel Chains
- Closed kinematic loops
- Multiple paths between links
- Example: Both feet on ground during standing

**Properties:**
- More complex analysis
- Higher stiffness and load capacity
- Constrained motion

#### Tree Structures
- Branched kinematic chains
- Common in humanoid robots
- Base (torso) with multiple branches

**Humanoid Tree Structure:**
```
        Torso (root)
       /    |    \
     Head  Arm   Arm
            |
           Leg
            |
           Leg
```

## Inverse Kinematics

### Problem Definition

**Given:**
- Desired end-effector pose (position and orientation)
- Robot kinematic parameters

**Find:**
- Joint angles θ = [θ₁, θ₂, ..., θₙ] that achieve the pose

### Challenges

#### Multiple Solutions
- Same end-effector pose achievable with different joint configurations
- Example: Elbow-up vs elbow-down configurations
- Need criteria for solution selection

#### Redundancy
- Humanoid arms often have 7+ DoF
- 6 DoF needed for arbitrary pose (3 position + 3 orientation)
- Extra DoF provides flexibility
- Infinite solutions possible

#### Singularities
- Configurations where robot loses degrees of freedom
- Jacobian matrix becomes singular
- Some directions become unreachable
- Must be avoided in planning

#### Joint Limits
- Physical constraints on joint angles
- Some poses may be unreachable
- Must check feasibility of solutions

### Analytical Solutions

#### Geometric Approach
For simple kinematic chains (≤ 6 DoF):

**Steps:**
1. Decompose into position and orientation
2. Use geometry to solve for joint angles
3. Apply trigonometric relationships
4. Handle multiple solution branches

**Example: 3-DoF Planar Arm**
```
Given: End-effector position (x, y)
Find: Joint angles (θ₁, θ₂, θ₃)

Solution:
- Use law of cosines for θ₂
- Use atan2 for θ₁ and θ₃
- Handle elbow-up/elbow-down cases
```

#### Algebraic Approach
- Convert to polynomial equations
- Solve using algebraic methods
- Complex for chains > 3 DoF
- Rarely used for humanoids

### Numerical Solutions

#### Jacobian-Based Methods

**The Jacobian Matrix:**
Relates joint velocities to end-effector velocities:

```
v = J(θ) · θ_dot
```

Where:
- v is end-effector velocity (linear and angular)
- J is the Jacobian matrix (6×n for n DoF)
- θ_dot is joint velocity vector

**Jacobian Computation:**
```
J = [J₁  J₂  ...  Jₙ]
```

Where each column Jᵢ corresponds to joint i's contribution.

#### Jacobian Inverse Method

**Basic Update Rule:**
```
θ_new = θ_old + J⁻¹ · Δx
```

Where:
- Δx is the desired end-effector displacement
- J⁻¹ is the inverse Jacobian

**Limitations:**
- Requires square, non-singular Jacobian
- Fails at singularities
- May not converge

#### Jacobian Pseudoinverse

For redundant robots (n > 6):

```
J⁺ = Jᵀ(J·Jᵀ)⁻¹
```

**Update Rule:**
```
θ_new = θ_old + J⁺ · Δx
```

**Properties:**
- Works for redundant robots
- Minimizes joint velocity norm
- Still fails at singularities

#### Damped Least Squares (DLS)

Also known as Levenberg-Marquardt method:

```
J* = Jᵀ(J·Jᵀ + λ²I)⁻¹
```

Where:
- λ is the damping factor
- I is the identity matrix

**Advantages:**
- Handles singularities gracefully
- Continuous behavior near singularities
- Trade-off between accuracy and stability

#### Null Space Projection

For redundant robots, exploit null space:

```
θ_dot = J⁺ · v + (I - J⁺·J) · v_null
```

Where:
- First term achieves primary task
- Second term is in null space (doesn't affect end-effector)
- v_null can optimize secondary objectives

**Secondary Objectives:**
- Joint limit avoidance
- Singularity avoidance
- Energy minimization
- Obstacle avoidance

### Optimization-Based IK

#### Formulation as Optimization

**Objective Function:**
```
minimize: ||f(θ) - x_desired||² + regularization
```

**Constraints:**
- Joint limits: θ_min ≤ θ ≤ θ_max
- Collision avoidance
- Task constraints

#### Methods

**Gradient Descent:**
- Simple to implement
- May converge slowly
- Can get stuck in local minima

**Sequential Quadratic Programming (SQP):**
- Handles constraints well
- Faster convergence
- More complex implementation

**Interior Point Methods:**
- Efficient for large problems
- Good constraint handling
- Requires good initialization

## Whole-Body Kinematics

### Multiple End-Effectors

Humanoids often control multiple end-effectors simultaneously:

**Example Tasks:**
- Both hands manipulating an object
- Feet maintaining balance while reaching
- Hand-foot coordination in climbing

### Task-Priority Framework

#### Hierarchical Tasks

**Priority Levels:**
1. **High Priority**: Balance, collision avoidance
2. **Medium Priority**: Primary manipulation tasks
3. **Low Priority**: Secondary objectives (comfort, aesthetics)

**Implementation:**
- Solve highest priority task first
- Project lower priority tasks into null space
- Ensure higher priority tasks are not compromised

#### Quadratic Programming (QP)

**Formulation:**
```
minimize: ½·xᵀ·H·x + cᵀ·x
subject to: A·x ≤ b
            A_eq·x = b_eq
```

**Advantages:**
- Handles multiple objectives
- Enforces hard constraints
- Efficient solvers available
- Standard in humanoid control

### Center of Mass (CoM) Control

#### CoM Kinematics

The Center of Mass is critical for balance:

```
CoM = (Σ mᵢ·rᵢ) / (Σ mᵢ)
```

Where:
- mᵢ is the mass of link i
- rᵢ is the position of link i's center of mass

#### CoM Jacobian

Relates joint velocities to CoM velocity:

```
v_CoM = J_CoM · θ_dot
```

Used in balance control and walking pattern generation.

## Differential Kinematics

### Velocity Relationships

#### End-Effector Velocity

Linear and angular velocity of end-effector:

```
[v]   [J_v]
[ω] = [J_ω] · θ_dot
```

Where:
- v is linear velocity
- ω is angular velocity
- J_v is linear velocity Jacobian
- J_ω is angular velocity Jacobian

#### Acceleration

End-effector acceleration:

```
a = J · θ_double_dot + J_dot · θ_dot
```

Important for dynamic control and force computation.

### Manipulability

#### Manipulability Ellipsoid

Describes robot's ability to move in different directions:

```
Manipulability measure: w = sqrt(det(J·Jᵀ))
```

**Properties:**
- Higher values indicate better manipulability
- Zero at singularities
- Varies with configuration

#### Manipulability Optimization

Use redundancy to improve manipulability:

```
maximize: w(θ)
subject to: End-effector task
            Joint limits
```

## Practical Considerations

### Computational Efficiency

#### Real-Time Requirements
- Control loops: 1-10 ms
- IK solutions needed every cycle
- Efficient algorithms critical

#### Optimization Techniques
- Warm start from previous solution
- Exploit robot structure
- Parallel computation
- Lookup tables for common poses

### Robustness

#### Handling Failures
- Detect non-convergence
- Fallback strategies
- Graceful degradation
- User feedback

#### Numerical Stability
- Avoid singularities
- Handle joint limits
- Regularization techniques
- Proper scaling

### Software Libraries

#### Popular Libraries

**KDL (Kinematics and Dynamics Library):**
- Part of ROS
- Comprehensive kinematics/dynamics
- Well-tested and documented

**Pinocchio:**
- Fast analytical derivatives
- Optimized for legged robots
- Growing adoption

**DART (Dynamic Animation and Robotics Toolkit):**
- Full physics simulation
- Good for testing
- Python bindings

**RoboDK:**
- Commercial solution
- User-friendly interface
- Good for industrial applications

## Summary

Kinematics provides the mathematical foundation for controlling humanoid robots. Forward kinematics enables prediction of end-effector positions from joint angles, while inverse kinematics solves the more challenging problem of finding joint configurations for desired poses. Understanding both analytical and numerical approaches, as well as whole-body kinematics for multi-end-effector tasks, is essential for effective humanoid robot control.

## Further Reading

- "Robotics: Modelling, Planning and Control" by Siciliano et al.
- "Modern Robotics: Mechanics, Planning, and Control" by Lynch and Park
- "Introduction to Robotics" by Craig
- IEEE Transactions on Robotics
