export const projects = [
  {
    slug: "turtlebot-autonomous-navigation",
    title: "TurtleBot Autonomous Navigation",
    category: "Stanford · CS137A · Robot Autonomy",
    year: "2026",
    role: "Developer (Course Final Project)",
    tech: ["ROS", "LiDAR", "Motion Planning", "Trajectory Tracking", "Object Detection", "Localization & Mapping"],
    image: "/images/turtlebot.svg",
    imageAlt: "Illustration of a robot in a maze, scanning with LiDAR and following a planned path to a target object",
    summary: "A full autonomy stack for a LiDAR- and camera-equipped TurtleBot that maps a maze and searches it for a specific object.",
    description: `The final project for Stanford's Principles of Robot Autonomy course: implementing a full autonomy stack for a TurtleBot equipped with LiDAR and a camera, which maps out a maze and searches it for a specific object.

The stack covers the whole pipeline: an exploration algorithm to decide where to go next, motion planning and trajectory tracking to get there, localization and mapping to know where the robot is and what the maze looks like, and object detection to recognize the target once it comes into view.`,
    links: [],
    media: [],
    sections: [],
  },
  {
    slug: "ayomide-autotune",
    title: "Ayomide: Custom Autotune Algorithm",
    category: "Signal Processing · Audio · Algorithms",
    year: "2026",
    role: "Co-Developer (with Abdul-Bazit Alamutu & Andrew Mendes)",
    tech: ["MATLAB", "DSP", "FFT", "Pitch Detection", "Sinc Interpolation", "Filtering"],
    image: "/images/ayomide.jpg",
    imageAlt: "Frequency spectrum of a sung note with detected spike regions highlighted, above its lowpassed and high-passed versions",
    summary: "Upload a song, sing along, and get your vocals back autotuned. Built on a custom frequency-domain pitch detector and formant-preserving pitch shifter.",
    description: `Ayomide lets you upload your favorite song, sing along with it, and get your performance back autotuned and ready to download.

Beyond the standard signal processing building blocks (like Hann windowing), the core pieces were designed from scratch: an O(n) spike-region detector, a harmonic scoring function that estimates the fundamental frequency of a noisy vocal signal, and a formant-preserving pitch shifter based on windowed sinc interpolation. The custom algorithms performed comparably to mainstream approaches.`,
    links: [
      { label: "Code", url: "https://github.com/sangeetsatpathy/ayomide/tree/main" },
    ],
    media: [],
    sections: [
      {
        title: "Detecting Spike Regions",
        content: `The spectrum of a sung note is a set of sharp spikes (the harmonics) on top of noise, and the first job is to find where each spike starts and ends. A lowpass filter first smooths out the jaggedness of the raw spectrum. A high-pass filter then acts as a kind of "derivative" filter: it is close to zero wherever the spectrum is flat, and swings away from zero at the edges of a spike.

A frequency is considered "dead" when the high-passed magnitude is within tau of zero, where tau is a percentage of the maximum value so the detector works for loud and soft signals alike. A two-pointer pass tracks how long the current dead zone has lasted. When the signal breaks out of the dead zone, a spike begins. The spike only ends once a sustained dead zone follows it, so brief dips don't split a spike in two. One O(n) pass finds every spike window, and records the total energy inside each one for the pitch detector.`,
      },
      {
        title: "Pitch Detection: Harmonic Scoring",
        content: `The pitch of a note is its fundamental frequency f₀, the first spike in the harmonic series. Noise spikes make that hard to read off directly, and the tallest spike often isn't the fundamental at all.

Instead, the tallest spike is treated as some harmonic of the fundamental, F = k·f₀. Dividing F by primes one at a time builds up the divisor k (÷2, then ÷2 again, gives ÷4). At each step, the best candidate is the one whose predicted harmonics best explain the observed spikes, and the search stops when dividing further no longer helps.

Each candidate f₀ = c is scored by how much spike energy its harmonic series captures, minus a penalty for predicted harmonics that have no matching spike:

Score(c) = captured energy − λ · (empty slots) · W / (number of spikes)

Here captured energy is the summed weight of matched spikes and W is the summed weight of all spikes, so the penalty scales with the signal.`,
      },
      {
        title: "Formant-Preserving Pitch Shifting",
        content: `A voice's character lives in its spectral envelope (its formants), the curve that sits over the harmonics. Shifting pitch means multiplying every harmonic's frequency by a scaling factor. Doing only that also stretches the envelope, which makes the singer sound like a different person.

To keep the voice intact, the harmonic magnitudes are treated as samples of a signal and reconstructed into a continuous envelope with windowed sinc interpolation, starting from the fundamental. The harmonics are then moved to their new frequencies, and each one's magnitude is rescaled to sit on the original envelope. The pitch changes while the vocal characteristics stay the same.`,
      },
      {
        title: "Full Write-Up",
        pdf: "/pdfs/ayomide_explained.pdf",
      },
    ],
  },
  {
    slug: "physics-based-simulation",
    title: "Physics-Based Simulation Projects",
    category: "Stanford · CS248B · Simulation",
    year: "2026",
    role: "Sole Developer",
    tech: ["JavaScript", "Continuous Collision Detection", "Inverse Kinematics", "Spline Interpolation", "Deformable Bodies", "Rigid Body Dynamics"],
    image: "/images/physics-sim.jpg",
    imageAlt: "Space-themed pinball game with flippers, asteroid obstacles, and a ring of green bumpers",
    summary: "Simulation and animation algorithms implemented from scratch in JavaScript: pinball collisions, an IK animation tool, deformable blobs, and rigid-body trick shots.",
    description: `A series of physics-based simulation and animation projects for Stanford's CS248B (Computer Graphics: Animation and Simulation), with every algorithm implemented from scratch in JavaScript.

The projects cover continuous collision detection for a pinball game, an animation tool built on inverse kinematics and spline-based keyframe interpolation, a deformable-body simulation fast enough to handle 200 colliding blobs, and an implementation of a SIGGRAPH paper for designing rigid-body trick shots. Open each project below for details and videos.`,
    links: [
      { label: "Course Page", url: "https://stanford-cs248b.github.io/autumn25/" },
      { label: "Trick Shot Paper (SIGGRAPH 2000)", url: "https://homes.cs.washington.edu/~jovan/papers/sigg00-rbedit.pdf" },
    ],
    media: [],
    sections: [
      {
        title: "Pinball: Ball-to-Ball Continuous Collision Detection",
        content: `A pinball game with continuous collision detection (CCD) and restitution forces, where every ball is a rigid body. Collisions are found with raymarching CCD, so fast-moving balls can't tunnel through obstacles between frames.

The game feels a little rough to play, because nearly all of my time went into the extension: ball-to-ball CCD. That case is much harder than ball-to-obstacle, since both objects are moving at once, not a ball against something static.

Ball-to-ball CCD also had to be much faster. To optimize it, I assumed every shape is convex (any shape can be built from convex pieces), which lets CCD run only on obstacles in the direction the ball is moving. That allows much bigger time steps in cases that would otherwise force tiny ones, like a wall running parallel to the ball's path and very close to it.`,
        media: [
          { type: "video", src: "/videos/ball_to_ball_collisions.mp4", alt: "Pinball ball-to-ball collisions" },
        ],
      },
      {
        title: "Animation Tool: IK & Keyframe Interpolation",
        content: `An animation tool that lets an animator define a character's joints (hinge joints, planar joints, and so on), then pose the character either directly through forward kinematics or by dragging it around with inverse kinematics. To make IK posing smooth, the animator can place pins that lock chosen joints in place.

Once the character is posed, the animator saves that state as a keyframe. After a few keyframes are saved, the tool interpolates between them to bring the character to life. I implemented the IK solver and several interpolation splines, including Catmull-Rom and B-spline interpolation.

As an extension, I animated a character inspired by Luffy from One Piece, who can stretch his limbs like rubber. On top of the base IK solver, I added a separate Joint Length Scaling Mode: there, IK leaves the joint angles alone and solves only for the joint lengths.`,
        media: [
          { type: "video", src: "/videos/keyframe_interpolation.mp4", alt: "Keyframe interpolation animation" },
          { type: "video", src: "/videos/animation_timelapse.mp4", alt: "Timelapse of building the animation" },
        ],
      },
      {
        title: "Attack of the Blobs: Deformable Body Simulation",
        content: `A simulation of deformable blobs that bounce off fixed spikes on the map and off each other. Each blob holds its shape through three restoring forces: a generalized spring force on each edge's length, a generalized spring force on the area the blob encloses, and a spring force on each pair of connected edges that restores the angle between them.

The assignment also required the simulation to be fast and robust enough to fit 200 blobs on screen within a fixed time budget. For that I implemented fast point-edge, edge-edge, and blob-blob continuous collision detection, with broad-phase checks that quickly home in on where collisions might happen. Finally, I implemented the restitution and penalty forces that decide how blobs react once a collision is detected.

The lesson from this one: I now understand why deformable bodies are so hard to simulate.`,
        media: [
          { type: "video", src: "/videos/attack_of_the_blobs.mp4", alt: "Attack of the Blobs simulation" },
          { type: "image", src: "/images/attack_of_the_blobs_success.png", alt: "Attack of the Blobs: 200 blobs simulated successfully" },
        ],
      },
      {
        title: "Trick Shots: Interactive Manipulation of Rigid Body Simulations",
        content: `An implementation of "Interactive Manipulation of Rigid Body Simulations" (Popović, Seitz, Erdmann, Popović, and Witkin, SIGGRAPH 2000), focused on designing trick shots. The user tweaks the object of interest so that, after bouncing through an obstacle course, it lands a trick shot: a hat trick, a bottle flip, a pinball shot, and a custom scene of my own where the object bounces 17 times before landing in the goal.

Following the paper, the whole simulation is modeled as one long forward-kinematics chain through the time steps, so the user's desired outcome can be traced back to adjustments of the initial conditions. Collisions take some extra care (see the paper for the details).`,
        media: [
          { type: "video", src: "/videos/trickshot_hat_trick.mp4", alt: "Hat trick" },
          { type: "video", src: "/videos/trickshot_bottle_flip.mp4", alt: "Bottle flip" },
          { type: "video", src: "/videos/trickshot_pinball.mp4", alt: "Pinball trick shot" },
          { type: "video", src: "/videos/trickshot_custom_scene.mp4", alt: "Custom trick shot: 17 bounces into the goal" },
        ],
      },
    ],
  },
  {
    slug: "task-agnostic-macpro",
    title: "Task-Agnostic MACPro",
    category: "Stanford · CS229 · Machine Learning",
    year: "2026",
    role: "Sole Researcher",
    tech: ["Python", "PyTorch", "QMIX", "SMAC", "CUSUM"],
    image: "/images/macpro.jpeg",
    imageAlt: "Abstract neural network visualization representing multi-agent reinforcement learning research",
    summary: "Detecting behavioral changes in opponents without pre-labeled task boundaries in multi-agent reinforcement learning.",
    description: `Multi-agent reinforcement learning systems that cooperate toward a shared goal face a core challenge in real-world deployment: opponents and environments shift unpredictably, and no one tells you when. Existing continual MARL algorithms like MACPro handle this by maintaining multiple strategy "heads" — but they assume you know when the task has changed during training.

This project proposed a CUSUM-based online drift detector as a drop-in replacement for MACPro's known boundary signal, monitoring episode reward, TD error, and trajectory embedding distance to trigger boundary declarations without pre-labeled task boundaries. The results were surprising — and revealed something more fundamental than a detection problem.`,
    links: [
      { label: "Code", url: "https://github.com/sangeetsatpathy/cs229-project" },
    ],
    media: [],
    sections: [
      {
        title: "Experiments and Findings",
        content: `I ran three experiments on the StarCraft Multi-Agent Challenge (SMAC-Hard) environment, 2s3z map, with opponents alternating between "attack nearest" and "attack weakest" scripts across 10,000 episodes. Experiment 1 tested for catastrophic forgetting in QMIX — surprisingly, training on one opponent script improved performance against the other, suggesting the two strategies may not be distinct enough to stress-test a continual learning system. Experiment 2 evaluated the CUSUM detector across a broad hyperparameter sweep; the signals were extremely noisy around the true boundary, with the FPR/FNR tradeoff proving unavoidable across all settings. Experiment 3 revealed the deeper reason: MACPro's global trajectory encoder produces unstable µ embeddings even with known boundaries, a fundamental architectural limitation independent of the detection problem. Together, these findings suggest robust task-agnostic MARL requires either more structurally distinct task definitions, a trajectory encoder decoupled from policy training, or change-point detectors that don't rely on the encoder being informative prior to detection.`,
      },
      {
        title: "Project Paper",
        pdf: "https://drive.google.com/file/d/1-4N-MtEv2wlXsY7S0dTmOkaQc-izXYUb/preview",
      },
      {
        title: "Project Poster",
        pdf: "https://drive.google.com/file/d/1XtNs_I9FLK5rydONnIuN9P4efvKu80bT/preview",
      },
    ],
  },
  {
    slug: "cs107e-laser-tag",
    title: "Distributed Laser Tag System",
    category: "Stanford · CS107E · Bare-Metal",
    year: "2026",
    role: "Lead Developer",
    tech: ["C", "Bare-Metal", "MangoPi", "IR", "RF", "SPI", "Interrupts"],
    image: "/images/107e.png",
    imageAlt: "Glowing lines of code on dark surface representing bare-metal programming",
    summary: "A fully distributed laser tag system built from scratch in bare-metal C on MangoPi hardware.",
    description: `Built a real-time multiplayer laser tag system from scratch in bare-metal C, running directly on MangoPi (RISC-V) hardware without an operating system. The project focused on low-level systems programming, hardware interfacing, and distributed communication between multiple devices.

Each player device consists of a MangoPi connected to an IR emitter (for shooting), IR receiver (for hit detection), RF transceiver, and physical trigger. When a player fires, the system emits an IR signal and simultaneously sends a wireless packet indicating a "shot" event. If another device detects the IR signal, it generates a "hit" event and communicates it back to a central controller.`,
    links: [
      { label: "Code", url: "https://github.com/sangeetsatpathy/laser-tag-distributed-system" },
    ],
    media: [
      { type: "video", src: "https://github.com/sangeetsatpathy/sangeetsatpathy.github.io/raw/refs/heads/master/cs107e_vids/IMG_5173.MOV" },
      { type: "video", src: "https://github.com/sangeetsatpathy/sangeetsatpathy.github.io/raw/refs/heads/master/cs107e_vids/IMG_5176.MOV" },
    ],
    sections: [
      {
        title: "Technical Deep Dive",
        content: `At the core of the system is an event-driven architecture built using interrupts. Hardware interrupts are used to detect IR hits and incoming RF packets, enabling low-latency responses without relying on an operating system. Each device runs a main control loop that processes asynchronous events, manages communication, and updates local state.

A central "manager" node aggregates events from all devices and determines valid hits by correlating "shot" and "hit" packets within a small time window. It maintains a live leaderboard using device IDs and timestamps, effectively acting as a lightweight distributed game server.

Working at the bare-metal level required directly interfacing with GPIO, handling communication protocols, and writing modular drivers for peripherals such as RF modules and sensors. One of the main challenges was debugging unreliable wireless communication — improved through better packet handling, testing strategies, and modular code design.

Skills demonstrated: low-level systems programming in C (no OS, direct hardware control), interrupts and event-driven design, distributed systems and real-time synchronization, hardware-software integration (GPIO, IR sensors, RF communication), and debugging complex multi-device systems.`,
      },
    ],
  },
  {
    slug: "true-random-number-generator",
    title: "Generating True Random Numbers",
    category: "Stanford · CS109 · Bare-Metal",
    year: "2026",
    role: "Sole Developer",
    tech: ["C", "Bare-Metal", "Interrupts", "Entropy", "SHA-256", "Hashing"],
    image: "/images/cs109-rng.jpg",
    imageAlt: "Fractal spirals with polyhedral dice, representing entropy and true randomness",
    summary: "A true random number generator built on bare-metal hardware, harvesting entropy from keyboard timing jitter and distilling it with a custom SHA-256-inspired hash.",
    description: `Computers are deterministic, so a standard random() call isn't actually random — it's the output of an algorithm like a Linear Congruential Generator or Linear Feedback Shift Register, both of which just cycle through a fixed, seedable sequence. This project started from that discomfort: if computers can't generate randomness from within, where does true randomness actually come from, and how would you build a system that harvests it?

Built on the bare-metal interrupt handler library developed in CS107E, this program treats the sub-millisecond variation in keyboard interrupt timings as an entropy source, then distills that noisy signal into uniform random bits using a custom hash function modeled on SHA-256's core operations.`,
    links: [
      { label: "Code", url: "https://github.com/sangeetsatpathy/cs109-rng/tree/main" },
      { label: "Demo Video", url: "https://www.youtube.com/watch?v=bGMgc3__Tus" },
    ],
    media: [],
    sections: [
      {
        title: "How It Works",
        content: `Most standard random functions aren't random at all — they're linear, deterministic patterns. An LCG repeatedly computes X_{i+1} = (aX_i + c) mod m from a starting seed, and an LFSR shifts a bit array while feeding new bits back in as a function (usually XOR) of the existing ones. Seeding a "random" function just means restarting that cycle from a known point — which is also exactly why these generators are unsafe for anything security-sensitive: enough observed outputs and the underlying pattern falls out.

True randomness has to come from outside the machine. Systems typically draw on things like radioactive decay, atmospheric static, or an internal "entropy pool" fed by interrupt timings, user input, and network jitter. This project used the last of those: since CS107E had already produced a working interrupt-driven keyboard handler, the timing deltas between keystrokes became the entropy source. Typing speed itself isn't random — people type at a fairly steady pace — but the small variations between individual keystrokes are, so the entropy pool needed a large volume of samples to accumulate enough usable randomness.

That raises the question of what "random" even means. A bitstring is random if it can't be compressed into a shorter description of itself (its Kolmogorov complexity), and entropy is a practical stand-in for that — a measure of how surprising or predictable a distribution is. Raw keyboard timing data has fairly low entropy on its own: typing has structure (common letter sequences, roughly constant pace), so it's compressible and needed to be distilled rather than used directly.

That distillation used a custom hash function inspired by SHA-256's core building blocks — XOR, bit rotation, a majority function (whichever of 3 input bits appears twice wins), and a choice function (one bit selects between the other two). Those pieces are combined so every output bit ends up depending on every input bit, producing the "avalanche effect" where flipping a single input bit cascades into a completely different output. That's precisely what an entropy-maximizing function needs to do: spread inputs as uniformly as possible across the output space, turning a low-entropy, human-patterned signal into high-entropy, effectively random numbers. A good chunk of the implementation involved pressure-testing the hash design against an AI collaborator (Google Gemini) to find and patch weaknesses before arriving at the final algorithm.`,
      },
    ],
  },
  {
    slug: "embedded-clock-circuit",
    title: "Embedded Clock Circuit",
    category: "Stanford · CS107E · Bare-Metal",
    year: "2025",
    role: "Sole Developer",
    tech: ["C", "Bare-Metal", "GPIO", "7-Segment Display", "Multiplexing", "Breadboarding"],
    image: "/images/embedded-clock.jpg",
    imageAlt: "Breadboard circuit with a glowing red four-digit seven-segment display and a five-way navigation button",
    summary: "A breadboarded clock and countdown timer driving a four-digit seven-segment display, set and controlled with a 5-directional button.",
    description: `An embedded clock circuit built on a breadboard, driving a four-digit seven-segment display. The user sets the time with a 5-directional navigation button, then the circuit counts down from that value.

The display is wired up with transistors and current-limiting resistors, and the software controls every segment and digit directly from GPIO.`,
    links: [
      { label: "Demo Video", url: "https://www.youtube.com/watch?v=otiWG88plEk" },
    ],
    media: [],
    sections: [
      {
        title: "How It Works",
        content: `The four digits of the seven-segment display share their segment lines, so only one digit can be lit at a time. Each digit's common pin is switched through a transistor, and the program cycles through the digits fast enough that persistence of vision makes all four look lit at once.

The 5-directional button is the only input. The directional presses move between digits and change their values while setting the clock, and the center press starts the countdown. Once it's running, the program decrements the time and keeps refreshing the display until it reaches zero.`,
      },
    ],
  },
  {
    slug: "neural-network-scratch",
    title: "Neural Network from Scratch",
    category: "Personal · Machine Learning · Python",
    year: "2025",
    role: "Sole Developer",
    tech: ["Python", "NumPy", "MNIST", "Batch Normalization", "Xavier Init"],
    image: "/images/nn_from_scratch.jpeg",
    imageAlt: "Neural network diagram",
    summary: "A fully-connected neural network built from scratch — no ML libraries — that classifies handwritten digits with 83% accuracy.",
    description: `Programmed and trained a working fully-connected neural network from scratch using no libraries to aid in the architecture, achieving 83% accuracy on handwritten digit classification. Ran tests on test accuracy and confidence across various activation functions and model architectures.

The only libraries imported were used to load the training dataset or aid in exporting and reading weight files. Everything else — forward pass, backpropagation, weight updates — was implemented from first principles.`,
    links: [
      { label: "Code", url: "https://github.com/sangeetsatpathy/NeuralNetworkFromScratch" },
    ],
    media: [],
    sections: [
      {
        title: "What I Learned Building It",
        content: `Throughout the process, I was debugging errors (both compiler and conceptual) in the neural network, discovering necessary architectural elements along the way — building a deep understanding of the mathematics behind neural nets.

To solve the vanishing gradient problem inherent in sigmoid activation functions, I learned to use batch normalization — helping pre-activation values stabilize, including figuring out how to implement batch normalization for inference.

In debugging why weights were not effectively learning feature recognition, I realized that equal weight initialization was hindering efficacy. After setting up random weight initialization, pre-activation variances were exploding — so I implemented Xavier initialization.

In debugging why test accuracies were decreasing across epochs, I decreased the learning rate from 0.1 to 0.001. Upon looking into why prediction probabilities lacked confidence, I realized I was feeding last-layer logits into activation functions before softmaxing, killing confidence. With these learnings — and many more — I finally achieved test accuracies of 83% with only one hidden layer of size 30.`,
      },
    ],
  },
  {
    slug: "reddit-political-classification",
    title: "Reddit Political Classification",
    category: "Personal · NLP · Machine Learning",
    year: "2025",
    role: "Sole Developer",
    tech: ["Python", "NLP", "scikit-learn", "Logistic Regression", "SVM", "Random Forest", "MLP"],
    image: "/images/reddit_classification.jpeg",
    imageAlt: "Political classification NLP project",
    summary: "Classifies political orientation as Liberal or Conservative from text, trained on Reddit posts from r/Conservative and r/Liberal.",
    description: `Classifies political orientation as either Liberal or Conservative based on a message. Trained on Reddit messages sent in r/Conservative and r/Liberal. Automated political stance classification using natural language processing and machine learning.

Built an end-to-end NLP classification pipeline that processed and cleaned Reddit text (tokenization, stop-word removal, n-gram features) to predict a person's political orientation with high precision.`,
    links: [
      { label: "Code", url: "https://github.com/sangeetsatpathy/Reddit-Political-Classification" },
    ],
    media: [],
    sections: [
      {
        title: "Pipeline & Models",
        content: `This project ingests raw Reddit text, transforms it via feature engineering, trains classification models, and evaluates performance — with a strong focus on interpretability and real-world application.

Compared model performance across several classifiers: Logistic Regressor, K-Nearest Neighbors, Support Vector Machine, Random Forest, and Multilayer Perceptron.`,
      },
    ],
  },
  {
    slug: "trashtron",
    title: "TrashTron",
    category: "Reubotics · Robotics · Computer Vision",
    year: "2023–2024",
    role: "Designer & Developer",
    tech: ["Python", "YOLOv5", "CAD", "Onshape", "Dynamixel Motors", "3D Printing"],
    image: "/images/trashtron.png",
    imageAlt: "TrashTron autonomous trash-collecting robot",
    summary: "An autonomous robot that detects, moves to, and picks up plastic trash bottles — designed, machined, and programmed from scratch.",
    description: `Designed (using Onshape CAD software), assembled, machined, and programmed a robot named TrashTron with the guidance of Robotics Subject Matter Expert Dr. Reuben Brewer at Reubotics.

TrashTron is a mobile robot with a gripper-arm that autonomously detects, moves to, and picks up plastic trash bottles lying on the ground. Built using Dynamixel AX-18A and XC-330 motors, with communication set up through the Pyserial module.`,
    links: [
      { label: "Code", url: "https://github.com/sangeetsatpathy/TrashTron-Code" },
      { label: "Reubotics", url: "https://www.reubotics.com/#/interns/" },
      { label: "Demo Video", url: "https://www.youtube.com/watch?v=8wo4DTQ7WL4" },
    ],
    media: [],
    sections: [
      {
        title: "Build Details",
        content: `Used Dynamixel AX-18A and XC-330 motors. Set up communication to motors through the Pyserial module, given the packet length, instruction packets, parity, etc.

Parts used included 8mm shafts, flanged ball bearings, clamping shaft collars, shims, and an assortment of socket head screws. Tools used included Allen wrenches, hand taps, reamers, and a hand drill. All main parts were 3D printed on a Bambu Lab X1 Carbon printer.

Stress-tested the design in Onshape CAD and calculated expected torque on the motor to make gear ratios torque-oriented.

Cut, re-lengthened, and soldered wires to fit the design. Tested power distribution using a multimeter.

Wrote a program using computer vision concepts to train a custom YOLOv5 object detection model to help TrashTron detect, move to, and pick up plastic trash bottles.`,
      },
    ],
  },
  {
    slug: "vehicle-detection",
    title: "Vehicle Detection for the Visually Impaired",
    category: "Research · Computer Vision · Accessibility",
    year: "2023–2025",
    role: "Lead Researcher",
    tech: ["Python", "OpenCV", "Object Detection", "Mobile Development"],
    image: "/images/aar.png",
    imageAlt: "Brass telescope on ancient parapet representing computer vision and detection research",
    summary: "A mobile app using computer vision to detect moving cars and alert visually impaired users about crossing safety.",
    description: `Recognizing the limitations of existing apps designed for crosswalks, this research focused on developing an innovative solution — a mobile app that utilizes computer vision to detect moving cars on the road and alerts users through vibrations about the safety of crossing.

The ultimate goal was to contribute valuable insights into the feasibility and benefits of such technology, paving the way for future advancements in assisting visually impaired individuals in crossing residential roads safely.`,
    links: [
      { label: "Research Poster", url: "https://drive.google.com/file/d/1VltIeBdj0qVDzbGFKxElvcAwcsXBNloZ/view?usp=sharing" },
      { label: "AAR Project Page", url: "https://aar.pausd.org/projects-2020/automated-detection-cars-visually-impaired-cross-roads" },
      { label: "Code", url: "https://github.com/sangeetsatpathy/AutomatedDetectionOfVehicles_ForVisuallyImpaired" },
    ],
    media: [],
    sections: [
      {
        title: "Research Details",
        content: `Built the app and tested the object detection model in different scenarios, analyzing successful detections and detection failures across a range of lighting conditions, road types, and vehicle speeds.

Accepted and presented at the Foothill College Research & Service Leadership Symposium (RSLS) May 2024: "Automated Detection of Cars for the Visually Impaired to Cross Roads."`,
      },
    ],
  },
];

export function getProjectBySlug(/** @type {string} */ slug) {
  return projects.find((p) => p.slug === slug) || null;
}
