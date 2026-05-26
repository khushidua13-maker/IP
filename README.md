Smart Knee Exercise Safety Band is an IoT-based wearable rehabilitation and exercise monitoring system developed using ESP32, dual MPU6050 sensors, DHT22, Node.js, Express.js, and a React dashboard. The project is designed for physiotherapy, rehabilitation, gym workouts, sports training, injury prevention, and smart fitness monitoring. Two MPU6050 sensors are mounted on the thigh and shin to calculate accurate knee flexion angles by measuring the relative motion between both leg segments, providing much higher accuracy than a single sensor system. The system continuously tracks knee bending angle, repetition count, exercise depth, posture quality, unsafe over-bending, workout progression, temperature, humidity, hydration reminders, and overtraining conditions in real time.

Key Features:

* Dual MPU6050 based knee angle tracking
* Accurate repetition counting using real knee flexion
* Real-time exercise posture monitoring
* Exercise-specific threshold detection
* Physiotherapy and rehabilitation support
* Live React dashboard with graphs and statistics
* Temperature and humidity monitoring using DHT22
* Hydration reminders and overtraining alerts
* LED and buzzer feedback system
* WiFi based real-time IoT communication
* Risk level and exercise feedback system

Supported Exercises:

* Squats
* Lunges
* Wall Sits
* Step Ups
* Leg Raises
* Calf Raises
* Rehab Bends

Hardware Used:

* ESP32
* 2× MPU6050 Accelerometer and Gyroscope Sensors
* DHT22 Sensor
* Buzzer
* LED
* Breadboard and jumper wires

Software Stack:

* Arduino IDE
* React.js
* Node.js
* Express.js

The ESP32 reads live sensor data, processes knee biomechanics using filtering and calibration techniques, calculates knee flexion angles, detects exercise movement, counts repetitions, evaluates exercise quality, and sends real-time JSON data over WiFi to a backend server. The React dashboard displays live angle graphs, repetition counters, risk indicators, hydration alerts, workout statistics, and exercise feedback in real time.