const projects = [
  [
    "automate",
    "Robot safety at Automate 2026",
    "Robotics",
    "Yaskawa HC-10 · RGB-D sensing",
    "A live demonstration of vision-based safety monitoring on a Yaskawa HC-10 collaborative robot.",
    "Yaskawa Motoman sponsored this demonstration at Automate 2026 in Chicago. The video shows a participant reaching toward the moving arm while a nearby screen displays the monitored workspace.",
    "The system combines RGB-D sensing with a Unity digital twin to estimate the separation between people and the robot in real time."
  ],
  [
    "lab",
    "Multimodal robotics testbed",
    "Robotics",
    "RGB-D sensing · Vicon · Unity",
    "A synchronized testbed combines motion capture, depth cameras and robot telemetry to evaluate human–robot separation estimates.",
    "The testbed synchronizes RGB-D cameras, time-of-flight sensors, Vicon motion capture and robot controllers. A Unitree G1 humanoid contributes lidar, inertial and joint measurements. Researchers can compare depth-based tracking against motion capture on a shared timeline.",
    "The work included leading digital twin integration, optimizing camera placement for multiple people and robots, and deploying a speed and separation monitoring pilot at a Yaskawa facility. Related hardware integration experience includes the FANUC CRX-10iA and ER-4iA arms."
  ],
  [
    "vr",
    "Arm and hand teleoperation",
    "Robotics",
    "Meta Quest 3 · Real-time control",
    "Six hours of continuous live operation with zero downtime at the AI + Robotics Summit.",
    "A full-scale virtual model maps an operator’s bare-hand motion to a Neuromeka IndyRP2v2 robot arm. Opening and closing the hand controls an Inspire RH56E2 dexterous hand mounted at the tool center point.",
    "The integration synchronizes the headset, industrial PC, arm controller and robotic hand. The system ran for six hours without interruption during the Cincinnati demonstration."
  ],
  [
    "fastener",
    "Autonomous fastener removal",
    "Robotics",
    "3D vision · Force control",
    "A Yaskawa HC-10 locates and removes screws without a precise CAD model of the workpiece.",
    "The end effector combines an RGB-D camera, a six-axis force/torque sensor and an industrial screwdriver. The vision pipeline combines segmentation, structured-light point clouds and geometric registration to estimate each fastener’s position and orientation in six degrees of freedom.",
    "The controller converts each pose into an approach trajectory. Visual refinement and force feedback guide tool engagement and screw removal, a useful capability for disassembling products with incomplete drawings."
  ],
  [
    "humanoid",
    "Humanoid simulation",
    "Robotics",
    "3D Gaussian splatting · Simulation",
    "A virtual Linyu TA2 generates RGB and depth views and joint measurements in a reconstructed robotics lab.",
    "The simulation places a humanoid in a 3D Gaussian splat reconstruction of the teaching lab. Outputs include color images, depth maps, joint angles and motor torques.",
    "Repeatable virtual trials could support perception dataset generation, control policy comparisons and training before hardware testing."
  ],
  [
    "twin",
    "Interactive CNC digital twin",
    "Robotics",
    "Mixed reality · Digital twins",
    "A virtual robot mirrors physical arm motion in real time alongside an interactive CNC machine.",
    "The mixed reality environment pairs a Neuromeka IndyRP2v2 with a virtual CNC machine. An operator can open the simulated doors and inspect the robot’s motion relative to the enclosure.",
    "Engineers could use the system to compare workcell layouts, check reach and clearance, or rehearse remote machine tending before installation."
  ],
  [
    "gravity",
    "Adaptive gravity compensation",
    "Robotics",
    "Robot dynamics · Hand guiding",
    "A Rebot B601-RS holds a 1.5 lb tool in place while remaining responsive to hand guidance.",
    "The gripper and linear ball screw add approximately 1.5 lb to the arm. Adaptive payload sensing compensates for the added load so the arm holds its position when released.",
    "This capability could simplify manual waypoint teaching when operators change tools between assembly tasks."
  ],
  [
    "tracking",
    "Compliant target tracking",
    "Robotics",
    "Impedance control · Motion planning",
    "Smoothed reference commands limit abrupt changes in motion as the arm follows a moving target.",
    "The controller updates the robot’s reference trajectory as the target moves. Command smoothing moderates sudden changes in the requested motion. Impedance control allows the arm to respond compliantly to interaction forces.",
    "Potential applications include tracking a handheld inspection target and assisting with tool positioning during assembly."
  ],
  [
    "game",
    "Gesture recognition and control",
    "Robotics",
    "Computer vision · Dexterous hands",
    "A robotic hand plays rock, paper, scissors using real-time gesture recognition.",
    "An RGB-D camera captures the player’s hand. A vision model classifies the gesture, and the controller commands the robotic fingers to form the selected response.",
    "The three gestures provide a visible test of the complete path from image acquisition through classification to finger actuation."
  ],
  [
    "fea",
    "Package deformation prediction",
    "Industrial AI",
    "Deep learning · Abaqus",
    "100× faster inference than Abaqus finite element analysis, with prediction error below 2 mm.",
    "At Procter & Gamble, repeated finite element simulations slowed the evaluation of packaging designs. A deep learning surrogate learned to predict deformation from high-dimensional 3D simulation data.",
    "The work included a distributed multi-GPU pipeline for training and evaluation. In benchmark tests, the model achieved 100× faster inference than Abaqus with less than 2 mm prediction error.",
    "The bottle illustration is conceptual and does not depict a P&G product or measured stress field."
  ],
  [
    "wafer",
    "Semiconductor fault detection",
    "Industrial AI",
    "Transfer learning · Time series",
    "A reusable software library for comparing process traces across semiconductor chambers and recipes.",
    "Changes in chamber hardware and process recipes can shift the timing of sensor signals. Research funded by Applied Materials investigated how to transfer fault detection across these operating conditions.",
    "Converting a dynamic time warping prototype into a modular library separated data processing, configuration and transfer logic. Engineers can now repeat experiments with different process settings without rewriting the underlying pipeline."
  ],
  [
    "ocular",
    "Ocular drug transport modeling",
    "Industrial AI",
    "Physics-informed AI · Neural operators",
    "Computation time fell from 60–90 to 15–20 minutes per case at comparable prediction accuracy.",
    "This scientific machine learning project at USC modeled how a drug spreads through the eye after an intravitreal injection. Blender and OpenCV pipelines generated synthetic eye models and reconstructed patient-specific regions of liquefaction from ultrasound images.",
    "Pretraining and fine-tuning a Fourier neural operator reduced the time required to simulate each case. The approach makes it practical to compare more eye geometries within a fixed computing budget."
  ]
];
const $=s=>document.querySelector(s), dialog=$('dialog');
function artwork(id){
 if(id==='wafer') return '<svg viewBox="0 0 480 270" role="img" aria-label="Illustration of a patterned silicon wafer"><defs><linearGradient id="w" x2="1" y2=".5"><stop stop-color="#112c6c"/><stop offset=".32" stop-color="#6286de"/><stop offset=".52" stop-color="#a4f4ff"/><stop offset=".61" stop-color="#9297fa"/><stop offset=".8" stop-color="#344397"/><stop offset="1" stop-color="#061842"/></linearGradient><pattern id="d" width="29" height="34" patternUnits="userSpaceOnUse"><path fill="none" stroke="#061940" stroke-width="2" d="M0 0H29V34H0Z"/><path fill="#101852" opacity=".4" d="M3 3H20V22H3ZM22 3H26V31H22ZM3 24H20V31H3Z"/></pattern></defs><rect width="480" height="270" fill="#081630"/><g transform="translate(240 146) rotate(-22) scale(1 .63)"><circle cy="9" r="214" fill="#596fa8"/><circle r="214" fill="url(#w)" stroke="#cedcff" stroke-width="3"/><circle r="209" fill="url(#d)" transform="rotate(7)"/></g></svg>';
 if(id==='fea')return '<img src="media/fea.jpg" alt="Conceptual illustration of a plastic bottle with a deformation mesh">';
 return '<img loading="lazy" src="media/'+id+'.jpg" alt="">';
}
const isDemo=id=>!['wafer','fea'].includes(id);
function openProject([id,name,cat,tags,summary,...body]){
 $('#category').textContent=tags;
 $('#title').textContent=name;
 $('#details').innerHTML=body.map(p=>'<p>'+p+'</p>').join('');
 $('#media').innerHTML=isDemo(id)?'<video autoplay muted controls playsinline poster="media/'+id+'.jpg" src="media/'+id+'.mp4" aria-label="'+name+' demonstration"></video>':artwork(id);
 dialog.showModal();dialog.scrollTop=0;
}
$('#close').onclick=()=>dialog.close();
dialog.onclose=()=>$('#media').replaceChildren();
dialog.onclick=e=>{if(e.target===dialog){
 const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
}};
for(const [id,label] of [['robotics','Robotics'],['industrial-ai','Industrial AI']]){
 const section=document.createElement('section');
 section.id=id;
 section.innerHTML='<h3>'+label+'</h3><div class="grid"></div>';
 $('#cards').append(section);
 for(const project of projects.filter(item=>item[2]===label)){
  const [key,name,,tags,summary]=project;
  const card=document.createElement('button');
  card.className='card';
  card.innerHTML='<div class="cover">'+artwork(key)+(isDemo(key)?'<span class="play" aria-hidden="true"></span>':'')+'</div><small>'+tags+'</small><h4>'+name+' <span>↗</span></h4><p>'+summary+'</p>';
  card.onclick=()=>openProject(project);
  section.lastChild.append(card);
 }
}
