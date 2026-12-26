/* Edit the words here. Keep the quotes and commas. Save, and the page updates. */

const INTRO = "I build robots and the software that runs them. Final-year Mechatronics and Robotics at the University of Sheffield, graduating June 2027.";

const CV_LINK = "https://drive.google.com/file/d/1qBi0B9RPwxRhglvTHcQ4mRJ5Wy_Lf37q/view";

/* Orange band: result, title, description */
const WINS = [
  ["1st prize", "Scam call detector", "Manchester hackathon, team project. A website that listens to a phone call and tells whether it is genuine or spam. It combines several voice recognition tools with neural networks."],
  ["2nd place", "Patient data app for DotPlot", "Tech Academia hackathon, 2024. I led the React front end so hospital staff could open patient records and see breast lesions on a 3D model. Picked from 83 applicants."],
];

/* Projects: big text, title, description. To add one, copy a line and change it. */
const PROJECTS = [
  ["2 motors", "Solar car electronic differential", "An ESP32 sends each rear wheel motor its own torque command over CAN bus, based on steering angle and speed. It replaces a mechanical differential."],
  ["1 min 30 s", "5-axis autonomous robot", "Designed in Fusion 360, with inverse kinematics in MATLAB and control in C++. Two grippers failed in testing. The simpler third one worked."],
  ["95% accurate", "Face recognition alarm", "A ResNet-50 network trained on over 1,000 images, a MATLAB control screen and C++ on an Arduino."],
  ["50,000 rows", "Household energy prediction", "Three models compared on smart meter and weather data. All passed an R² of 0.993, so I chose the simplest."],
  ["3D soil map", "Robot archaeology", "A MATLAB interface for a UR10e arm running ROS 2, with a layer view of the soil and photo stitching."],
  ["1,400 lines", "Battleship in C", "Runs on Windows and Linux, with a computer opponent that hunts for ships, then targets them."],
];

/* White section: heading, text */
const SKILLS = [
  ["Programming", "Python, C, C++, MATLAB, SQL, React, JavaScript"],
  ["Robotics and machine learning", "ROS 2, OpenCV, MuJoCo, Simulink, inverse kinematics, neural networks"],
  ["Hardware and design", "ESP32, Arduino, PIC, CAN bus, circuit boards and soldering, Fusion 360, 3D printing"],
  ["Languages", "English, Hindi, Gujarati"],
];

const HISTORY = [
  ["MEng Mechatronics and Robotics, Sheffield", "2023 to June 2027. Predicted First Class."],
  ["STEM tutor, Tutorful", "Since December 2023. A-level Maths, Physics and Chemistry, 86% positive feedback."],
  ["Craw Ctrl, electronics team", "2026/27. A smart trap for invasive crayfish."],
  ["Kisumu Senior Academy, Kenya", "A-levels: A* in Physics, Chemistry and Maths. Then I moved to the UK on my own to study."],
];

/* Falling parts */
const PARTS_PER_TAP = 1;
const MOST_PER_TAP = 6;
const MOST_ON_SCREEN = 120;
const GRAVITY = 1.15;
const BOUNCE = 0.5;
