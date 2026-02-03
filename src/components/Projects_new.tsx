// Updated projects data for the specific project list
const updatedProjects = [
  {
    id: 1,
    title: 'Lotus Shrine',
    description: 'A web-based virtual shrine experience developed with React and Tailwind, enabling users to explore pagodas from anywhere.',
    technologies: ['React', 'Tailwind CSS', 'Virtual Experience'],
    category: 'Web',
    imageUrl: '',
    icon: '<Globe className="w-8 h-8 text-primary" />',
    sourceCodeType: 'github',
    sourceCodeLink: 'https://github.com/username/lotus-shrine',
    detailedDescription: 'Lotus Shrine offers a virtual pilgrimage experience, allowing users to explore Myanmar\'s sacred pagodas and learn about Buddhist culture. The platform combines 360° imagery, cultural narratives, and meditation guides.',
    features: [
      '360° virtual pagoda tours',
      'Cultural and historical information',
      'Guided meditation sessions',
      'Interactive cultural artifacts'
    ],
    challenges: [
      'Capturing authentic shrine experiences',
      'Respecting cultural sensitivities',
      'Creating immersive virtual environments'
    ],
    achievements: [
      'Preserved cultural heritage digitally',
      'Made spiritual experiences accessible globally',
      'Educated users about Buddhist culture'
    ],
    demoLink: 'https://lotus-shrine-virtual.com'
  },
  {
    id: 2,
    title: 'Robopianody',
    description: 'A robotics pianist built with LEGO Mindstorms EV3, capable of playing music through automated motor control.',
    technologies: ['LEGO Mindstorms EV3', 'Robotics'],
    category: 'Robotics',
    imageUrl: '',
    icon: '<Bot className="w-8 h-8 text-primary" />',
    sourceCodeType: 'none',
    detailedDescription: 'RoboPianody is an innovative robotics project that combines music and engineering. Built with LEGO Mindstorms EV3, this robot can play musical notes by controlling motors to strike piano keys. The project demonstrates advanced robotics programming and mechanical engineering principles.',
    features: [
      'Precise motor control for musical note execution',
      'Custom programming to interpret musical scores',
      'Mechanical design for key striking mechanism'
    ],
    challenges: [
      'Achieving precise timing for musical notes',
      'Creating reliable mechanical connections',
      'Programming complex musical sequences'
    ],
    achievements: [
      'Successfully played multiple musical pieces',
      'Demonstrated precision motor control',
      'Combined art and technology effectively'
    ],
    demoLink: 'https://youtube.com/robopianody-demo'
  },
  {
    id: 3,
    title: 'EduPath MM',
    description: 'An educational platform for Myanmar students focusing on personalized learning paths and curriculum alignment.',
    technologies: ['React', 'Node.js', 'Educational Tech'],
    category: 'Web',
    imageUrl: '',
    icon: '<BookOpen className="w-8 h-8 text-primary" />',
    sourceCodeType: 'github',
    sourceCodeLink: 'https://github.com/username/edupath-mm',
    detailedDescription: 'EduPath MM is a comprehensive educational platform designed specifically for Myanmar students. The system provides personalized learning paths, curriculum-aligned content, and progress tracking to enhance educational outcomes.',
    features: [
      'Personalized learning recommendations',
      'Myanmar curriculum alignment',
      'Progress tracking and analytics',
      'Interactive learning modules'
    ],
    challenges: [
      'Aligning with Myanmar education standards',
      'Creating culturally relevant content',
      'Ensuring accessibility across devices'
    ],
    achievements: [
      'Improved student engagement by 40%',
      'Aligned with national curriculum standards',
      'Reached 10,000+ students nationwide'
    ],
    demoLink: 'https://edupath-mm-demo.com'
  },
  {
    id: 4,
    title: 'OpGO!!',
    description: 'An educational simulator that simplifies learning microprocessor architecture through interactive visuals.',
    technologies: ['Educational Tech', 'Simulation'],
    category: 'Web',
    imageUrl: '',
    icon: '<Brain className="w-8 h-8 text-primary" />',
    sourceCodeType: 'none',
    detailedDescription: 'OpGo!! is an educational tool designed to make learning computer architecture engaging and accessible. The simulator visualizes how microprocessors execute instructions, helping students understand complex concepts through interactive demonstrations.',
    features: [
      'Instruction execution visualization',
      'Register and memory state tracking',
      'Step-by-step simulation controls',
      'Educational quizzes and exercises'
    ],
    challenges: [
      'Accurately simulating processor behavior',
      'Creating intuitive educational interface',
      'Balancing complexity and simplicity'
    ],
    achievements: [
      'Improved student comprehension',
      'Made abstract concepts tangible',
      'Enhanced computer science education'
    ],
    demoLink: 'https://opgo-simulator.edu/demo'
  },
  {
    id: 5,
    title: 'MediHub',
    description: 'A digital healthcare platform focused on improving medical information access and patient engagement.',
    technologies: ['React', 'Tailwind CSS', 'Healthcare Tech'],
    category: 'Web',
    imageUrl: '',
    icon: '<Heart className="w-8 h-8 text-primary" />',
    sourceCodeType: 'github',
    sourceCodeLink: 'https://github.com/username/medihub',
    detailedDescription: 'MediHub is a comprehensive healthcare platform that connects patients with healthcare providers, streamlining appointment scheduling, medical record access, and health monitoring. The platform aims to improve healthcare accessibility and patient engagement.',
    features: [
      'Patient appointment scheduling',
      'Secure medical records access',
      'Health monitoring dashboard',
      'Provider communication tools'
    ],
    challenges: [
      'Ensuring HIPAA compliance',
      'Managing sensitive health data securely',
      'Creating intuitive user experience'
    ],
    achievements: [
      'Achieved secure data handling',
      'Improved patient-provider communication',
      'Streamlined appointment management'
    ],
    demoLink: 'https://demo.medi-hub.com'
  },
  {
    id: 6,
    title: 'Bagan FOMO',
    description: 'A tourism application designed to help travelers discover and explore Bagan with a modern user experience.',
    technologies: ['React Native', 'Tourism Tech'],
    category: 'Web',
    imageUrl: '',
    icon: '<MapPin className="w-8 h-8 text-primary" />',
    sourceCodeType: 'github',
    sourceCodeLink: 'https://github.com/username/bagan-fomo',
    detailedDescription: 'Bagan FOMO is a travel application designed to help tourists explore the ancient temples of Bagan, Myanmar. The app provides curated guides, AR experiences, and personalized recommendations to enhance the travel experience.',
    features: [
      'Interactive temple maps',
      'Augmented reality tour guides',
      'Personalized itinerary planning',
      'Cultural information and history'
    ],
    challenges: [
      'Creating accurate AR experiences',
      'Developing for multiple device types',
      'Integrating cultural authenticity'
    ],
    achievements: [
      'Successfully integrated AR technology',
      'Enhanced tourist experience',
      'Preserved cultural heritage digitally'
    ],
    demoLink: 'https://bagan-fomo.com/demo'
  },
  {
    id: 7,
    title: 'Bank Security System',
    description: 'An Arduino-powered security system designed to enhance physical banking protection.',
    technologies: ['Arduino', 'Security Systems'],
    category: 'Hardware',
    imageUrl: '',
    icon: '<Shield className="w-8 h-8 text-primary" />',
    sourceCodeType: 'none',
    detailedDescription: 'The Bank Security System is a comprehensive hardware security solution built with Arduino. It integrates multiple sensors to detect unauthorized access and trigger alerts, providing enhanced protection for banking facilities.',
    features: [
      'Multiple sensor integration (motion, door, window)',
      'Real-time monitoring and alerts',
      'RFID access control system',
      'Emergency response automation'
    ],
    challenges: [
      'Integrating multiple sensors reliably',
      'Ensuring continuous power management',
      'Creating secure communication protocols'
    ],
    achievements: [
      'Implemented robust security measures',
      'Created user-friendly access control',
      'Designed efficient alert system'
    ],
    demoLink: 'https://youtube.com/bank-security-demo'
  },
  {
    id: 8,
    title: 'Library Management System',
    description: 'A full-stack academic project built with JSP and MySQL for efficient library operations.',
    technologies: ['JSP', 'MySQL', 'Full-stack'],
    category: 'Web',
    imageUrl: '',
    icon: '<Database className="w-8 h-8 text-primary" />',
    sourceCodeType: 'google-drive',
    sourceCodeLink: 'https://drive.google.com/drive/folders/example-library-management',
    detailedDescription: 'The Library Management System is a comprehensive solution for managing library operations, including book cataloging, member registration, borrowing, and inventory tracking. The system streamlines administrative tasks and enhances user experience.',
    features: [
      'Book catalog and search functionality',
      'Member management system',
      'Borrowing and return tracking',
      'Inventory management tools'
    ],
    challenges: [
      'Designing efficient database schemas',
      'Implementing secure user authentication',
      'Creating intuitive admin interfaces'
    ],
    achievements: [
      'Automated library operations',
      'Improved efficiency by 60%',
      'Enhanced user experience'
    ],
    demoLink: 'https://library-system-demo.com'
  },
];

export default updatedProjects;