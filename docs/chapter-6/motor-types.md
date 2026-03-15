---
sidebar_label: Motor Types
---

# Chapter 6: Actuators & Manipulation - Motor Types

## Overview

Motors are the muscles of robotic systems, converting electrical energy into mechanical motion. Understanding different motor types and their characteristics is crucial for selecting the right actuator for specific robotic applications. This chapter examines various motor technologies and their applications in robotics.

## DC Motors

### Brushed DC Motors
Simple and widely used motors with brushes for commutation:

- **Construction**: Stator magnets and rotor windings
  - **Permanent Magnets**: Low power applications (PM DC motors)
  - **Electromagnets**: High power applications (series/shunt compound)
  - **Rotor Windings**: Multiple coils for smooth operation
  - **Commutator**: Mechanical switching of rotor current
  - **Brushes**: Electrical contact with rotating commutator

- **Characteristics**: Speed and torque relationships
  - **Speed-Torque Curve**: Inverse relationship
  - **Back EMF**: Counter voltage proportional to speed
  - **Starting Torque**: High torque at zero speed
  - **Speed Control**: Voltage control method
  - **Efficiency**: Lower due to brush friction and losses

- **Applications**: Common uses in robotics
  - **Wheeled Robots**: Simple drive systems
  - **Conveyor Systems**: Continuous motion applications
  - **Fans and Pumps**: Fluid handling systems
  - **Simple Manipulators**: Basic positioning tasks
  - **Educational Projects**: Easy to understand and control

- **Advantages and Disadvantages**
  - **Advantages**: Simple control, low cost, high starting torque
  - **Disadvantages**: Brush wear, maintenance requirements, EMI generation
  - **Speed Range**: Wide speed control range possible
  - **Cost**: Economical for simple applications
  - **Lifespan**: Limited by brush wear

### Brushless DC Motors (BLDC)
Electronic commutation eliminates brushes:

- **Construction**: Electronic switching system
  - **Permanent Magnet Rotor**: High power density
  - **Stationary Windings**: Three-phase stator windings
  - **Electronic Commutator**: Controller replaces mechanical brushes
  - **Position Sensors**: Hall sensors or encoders for commutation
  - **Inverter Circuit**: Electronic switching of phases

- **Characteristics**: Superior performance features
  - **High Efficiency**: No brush friction losses
  - **High Speed**: Higher speed capabilities
  - **Low Maintenance**: No brush wear issues
  - **Better Control**: Precise speed and position control
  - **Higher Power Density**: More power in smaller package

- **Control Methods**: Different commutation techniques
  - **Trapezoidal Control**: Six-step commutation
  - **Sinusoidal Control**: Smooth sine-wave drive
  - **Field-Oriented Control**: Advanced vector control
  - **Sensorless Control**: Back EMF for rotor position
  - **Closed-Loop Control**: Feedback-based positioning

- **Applications**: Advanced robotic systems
  - **Drones**: High-speed propeller drives
  - **Industrial Robots**: Precise joint control
  - **Electric Vehicles**: Wheel drives and pumps
  - **CNC Machines**: Spindle and feed drives
  - **Precision Instruments**: Laboratory equipment

## AC Motors

### Induction Motors
Rotating magnetic field in stator:

- **Construction**: Asynchronous operation
  - **Squirrel Cage Rotor**: Bars shorted at ends
  - **Wound Rotor**: External resistance control
  - **Three-Phase Stator**: Rotating magnetic field
  - **Slip**: Difference between synchronous and actual speed
  - **Air Gap**: Magnetic coupling between stator and rotor

- **Characteristics**: Inherent properties
  - **Self-Starting**: Natural starting torque
  - **Simple Construction**: Robust and reliable
  - **Low Maintenance**: No brushes or commutator
  - **Speed Control**: Variable frequency drives needed
  - **Power Factor**: Lagging power factor characteristic

- **Speed Control Methods**
  - **Variable Frequency Drive (VFD)**: Frequency control
  - **Pole Changing**: Discrete speed changes
  - **Rotor Resistance**: For wound rotor motors
  - **Slip Control**: Adjusting slip characteristics
  - **Vector Control**: Advanced torque and flux control

- **Applications**: Industrial applications
  - **Conveyor Systems**: Continuous operation
  - **Pumps and Compressors**: Fluid handling
  - **Fans**: Air circulation systems
  - **Large Industrial Equipment**: Heavy machinery
  - **Electric Vehicles**: Traction motors

### Synchronous Motors
Constant speed operation:

- **Construction**: Constant speed characteristics
  - **Permanent Magnet Rotor**: High efficiency
  - **Electromagnetic Rotor**: Adjustable field strength
  - **Synchronous Speed**: Locked to supply frequency
  - **Excitation System**: DC excitation for electromagnets
  - **Damper Windings**: Starting and stability enhancement

- **Characteristics**: Synchronous operation
  - **Constant Speed**: Independent of load (until pull-out)
  - **Power Factor Control**: Leading or lagging as required
  - **High Efficiency**: Especially at synchronous speed
  - **Starting Issues**: Requires special starting methods
  - **Complex Control**: More complex drive requirements

- **Types**: Different synchronous motor designs
  - **Permanent Magnet**: High efficiency and power density
  - **Reluctance**: Salient pole design for efficiency
  - **Hysteresis**: Smooth operation at low speeds
  - **Reluctance Synchronous**: Combination of induction and synchronous
  - **Switched Reluctance**: Electronic commutation of reluctance motor

## Servo Motors

### Standard Servo Motors
Integrated controller and feedback:

- **Construction**: Complete motion system
  - **DC Motor Core**: High-performance DC motor
  - **Gear Train**: Torque multiplication
  - **Position Sensor**: Potentiometer for position feedback
  - **Control Electronics**: Pulse-width modulation control
  - **Connector**: Standardized interface

- **Characteristics**: Standardized performance
  - **Limited Rotation**: Usually 180° or 360°
  - **Position Control**: Pulse-width command input
  - **Torque Holding**: Position holding capability
  - **Standard Interface**: Common control signal
  - **Compact Design**: Integrated solution

- **Control Signal**: PWM control method
  - **Pulse Width**: 1ms to 2ms range (1.5ms neutral)
  - **Update Rate**: 50Hz refresh rate common
  - **Dead Band**: Insensitive zone around desired position
  - **Speed Control**: Proportional to position error
  - **Torque Control**: Proportional to error magnitude

- **Specifications**: Performance parameters
  - **Torque**: Stall torque and running torque
  - **Speed**: No-load speed at rated voltage
  - **Dimensions**: Size and mounting specifications
  - **Weight**: Mass considerations
  - **Gearing**: Reduction ratio and backlash

### Continuous Rotation Servos
Modified for continuous motion:

- **Modification**: Removal of position limiting
  - **Potentiometer**: Feedback disconnected or modified
  - **Mechanical Stops**: Removed for continuous rotation
  - **Control Algorithm**: Modified for speed/position control
  - **Feedback**: Often uses encoder instead of potentiometer
  - **Applications**: Robot drive systems

- **Control Characteristics**
  - **Direction Control**: Pulse width determines direction
  - **Speed Control**: Pulse width magnitude determines speed
  - **Braking**: Pulse width for zero speed
  - **Reversibility**: Bidirectional operation capability
  - **Encoder Feedback**: Optional for precise control

## Stepper Motors

### Permanent Magnet Steppers
Simple construction with permanent magnet rotor:

- **Construction**: Permanent magnet rotor design
  - **Rotor Magnet**: Multi-pole permanent magnet
  - **Stator Poles**: Electromagnetic poles with windings
  - **Step Angle**: Fixed angle per step (commonly 7.5° or 15°)
  - **Detent Torque**: Magnetic attraction in unpowered state
  - **Simple Drive**: Basic drive electronics

- **Characteristics**: Stepping operation
  - **Open Loop Control**: Position control without feedback
  - **Holding Torque**: Torque when energized
  - **Step Accuracy**: Precise angular positioning
  - **Resonance**: Natural oscillation at specific speeds
  - **Torque vs. Speed**: Torque decreases with speed

- **Drive Methods**: Different excitation patterns
  - **Wave Drive**: One phase at a time (lowest torque)
  - **Full Step**: Two phases at a time (higher torque)
  - **Half Step**: Alternating between full and wave drive
  - **Microstepping**: Fractional step control
  - **Current Control**: Chopper drive for consistent torque

- **Applications**: Precision positioning
  - **3D Printers**: Axis positioning
  - **CNC Machines**: Tool positioning
  - **Camera Systems**: Lens focusing and zooming
  - **Robotics**: Joint positioning
  - **Laboratory Equipment**: Precision positioning

### Hybrid Steppers
Combination of PM and VR principles:

- **Construction**: Enhanced performance design
  - **Multi-Stack Rotor**: Teeth on multiple discs
  - **Fine Tooth Pitch**: Smaller step angles possible
  - **Axial Air Gap**: Magnetic flux optimization
  - **Improved Torque**: Better than PM steppers
  - **Better Speed**: Higher speed capabilities

- **Characteristics**: Superior performance
  - **Smaller Steps**: Down to 0.9° or 0.45°
  - **Higher Torque**: Better torque density
  - **Better Speed**: Higher maximum speeds
  - **Lower Resonance**: Reduced resonance issues
  - **Higher Cost**: More complex construction

- **Microstepping Capabilities**: Fine positioning
  - **Fractional Steps**: Divide steps into smaller increments
  - **Smooth Operation**: Reduced vibration and noise
  - **Higher Resolution**: Finer positioning control
  - **Reduced Torque**: Lower torque per microstep
  - **Complex Drive**: More sophisticated drive electronics

## Specialty Motors

### Linear Motors
Direct linear motion:

- **Construction**: Unrolled rotary motor
  - **Flat Linear Motor**: Rectangular design
  - **U-Channel Linear Motor**: Magnetic track with moving element
  - **Tubular Linear Motor**: Cylindrical design
  - **Primary/Secondary**: Moving and stationary parts
  - **Air Gap**: Gap between primary and secondary

- **Characteristics**: Direct linear motion
  - **No Mechanical Transmission**: Direct force application
  - **High Speed**: No mechanical limitations
  - **High Acceleration**: Direct force application
  - **High Precision**: Direct position measurement possible
  - **High Cost**: More expensive than rotary systems

- **Applications**: High-performance positioning
  - **Semiconductor Equipment**: Wafer positioning
  - **Machine Tools**: High-precision axes
  - **Transportation**: Maglev trains
  - **Robotics**: Direct drive linear actuators
  - **Automation**: High-speed pick and place

### Voice Coil Motors
Limited stroke linear motion:

- **Construction**: Speaker-like design
  - **Coil Assembly**: Moves in magnetic field
  - **Permanent Magnet**: Fixed magnetic circuit
  - **Flexures**: Precision guidance system
  - **Stroke Limit**: Limited linear travel
  - **High Bandwidth**: Fast response capability

- **Characteristics**: Fast response
  - **High Acceleration**: Direct force application
  - **Fast Response**: No mechanical resonance
  - **Precise Control**: Excellent positioning
  - **Limited Stroke**: Short travel distance
  - **No Commutation**: Simple control

- **Applications**: Precision positioning
  - **Hard Disk Drives**: Head positioning
  - **Optical Systems**: Mirror positioning
  - **Robotics**: Fine positioning actuators
  - **Metrology**: Precision measurement systems
  - **Vibration Control**: Active damping systems

## Motor Control Considerations

### Drive Electronics
Motor controller requirements:

- **H-Bridge**: Bidirectional control for DC motors
  - **Four Switches**: Control current direction
  - **PWM Control**: Speed control through duty cycle
  - **Current Limiting**: Protection against overcurrent
  - **Regenerative Braking**: Energy recovery during braking
  - **Shoot-Through Protection**: Preventing short circuits

- **Inverters**: AC motor control
  - **Power Electronics**: IGBTs or MOSFETs
  - **PWM Control**: Sinusoidal voltage generation
  - **Control Algorithms**: Vector or scalar control
  - **Protection**: Overcurrent, overvoltage, overtemperature
  - **Communication**: Interface with control system

### Feedback Systems
Position and speed measurement:

- **Encoders**: Digital position feedback
  - **Incremental**: Relative position measurement
  - **Absolute**: Absolute position information
  - **Optical**: High resolution, fragile
  - **Magnetic**: Robust, moderate resolution
  - **Resolvers**: High temperature, high vibration applications

- **Tachometers**: Speed measurement
  - **Analog Tachometers**: Voltage proportional to speed
  - **Digital Tachometers**: Pulse frequency proportional to speed
  - **Integration**: From position sensors
  - **Estimation**: From motor electrical parameters
  - **Observer**: Model-based speed estimation

### Control Algorithms
Motion control strategies:

- **PID Control**: Proportional-Integral-Derivative
  - **Proportional**: Error correction
  - **Integral**: Eliminate steady-state error
  - **Derivative**: Damping and stability
  - **Tuning**: Parameter optimization
  - **Anti-Windup**: Prevent integral saturation

- **Advanced Control**: Sophisticated algorithms
  - **Feedforward**: Model-based command enhancement
  - **Adaptive Control**: Self-tuning parameters
  - **Robust Control**: Uncertainty compensation
  - **Optimal Control**: Performance optimization
  - **Learning Control**: Iterative improvement

## Selection Criteria

### Application Requirements
Factors influencing motor choice:

- **Torque Requirements**: Starting and running torque
- **Speed Range**: Required speed range
- **Precision**: Position and speed accuracy needed
- **Power Supply**: Available voltage and current
- **Environmental**: Temperature, humidity, vibration
- **Size Constraints**: Physical space limitations
- **Cost**: Budget considerations
- **Maintenance**: Service requirements
- **Lifespan**: Expected operational life

### System Integration
Considerations for complete systems:

- **Controller Compatibility**: Drive electronics availability
- **Feedback Integration**: Sensor requirements
- **Cooling**: Thermal management needs
- **Mounting**: Mechanical attachment methods
- **Cabling**: Electrical connections
- **Safety**: Protection and emergency stops
- **Standards**: Regulatory compliance
- **EMI**: Electromagnetic compatibility
- **Certification**: Industry-specific requirements

This chapter has examined the various types of motors used in robotic applications. The next chapter will explore drive systems and transmission methods for transferring motor power to robotic mechanisms.