/**
 * @typedef {{
 *   id: string,
 *   title: string,
 *   summary: string,
 *   category: string,
 *   image: { src: string, alt: string, width: number, height: number },
 *   content: string[]
 * }} BlogPost
 */

export const blogPosts = [
  {
    id: 'replace-an-old-door',
    title: 'Replacing an Old Wooden Door Without Breaking the Wall',
    category: 'Door Replacement',
    summary:
      'A careful inspection and accurate measurements can help you understand whether a new door can use the existing opening.',
    image: {
      src: '/images/blog/door-retrofit-guide.png',
      alt: 'Installers positioning a new steel door beside an existing doorway.',
      width: 1150,
      height: 600,
    },
    content: [
      'Replacing an old door starts with checking the existing frame, opening, floor level, and surrounding wall. The condition and dimensions of these parts help determine what kind of replacement is practical.',
      'Measure the opening at several points and have an experienced installer confirm the measurements before ordering. Reusing an existing frame may reduce wall work, but it is not suitable in every home; damaged or unsuitable frames may need repair or replacement.',
      'Ask for a site inspection, a clear installation plan, and a written estimate that explains any frame or masonry work. This helps avoid surprises and ensures the replacement fits and operates properly.',
    ],
  },
  {
    id: 'steel-door-installation-guide',
    title: 'Steel Doors: A Complete Guide from Measurement to Installation',
    category: 'Buying Guide',
    summary:
      'Understand the key steps to choosing a door, checking measurements, preparing the opening, and planning installation.',
    image: {
      src: '/images/blog/steel-door-installation-guide.png',
      alt: 'A customer measuring a steel door while reviewing preparation and installation steps.',
      width: 1150,
      height: 600,
    },
    content: [
      'Start by considering where the door will be installed, how it will be used, and which style and finish suit the space. Compare the available designs and ask what construction and hardware details are included with each option.',
      'Accurate measurements are essential. Have the opening checked at multiple points, including its width, height, depth, and floor clearance. A trained installer can identify uneven walls or frame issues that may affect the final fit.',
      'Before installation, confirm the delivery, preparation, fitting, finishing, and after-installation support with the supplier. Keep the product details and care instructions for future reference.',
    ],
  },
  {
    id: 'durability-and-door-technology',
    title: 'Durability Meets Innovation: Technology in Steel Door Design',
    category: 'Design & Technology',
    summary:
      'A door’s long-term performance depends on its materials, finish, fit, hardware, and the care it receives.',
    image: {
      src: '/images/blog/steel-door-technology.png',
      alt: 'Modern wood-finish steel door shown alongside design and technology symbols.',
      width: 1150,
      height: 600,
    },
    content: [
      'Good door design balances appearance with everyday use. When comparing options, ask about the door construction, surface finish, frame, hinges, locking hardware, and the maintenance recommended by the manufacturer.',
      'Technology can add convenience when it is included in a specific model. Confirm the exact features, compatibility requirements, warranty, and service arrangements rather than assuming every door includes electronic or app-based controls.',
      'A correct fit and professional installation matter too. Ask the supplier to explain the product specifications and installation requirements so you can compare models using clear, verifiable information.',
    ],
  },
  {
    id: 'smart-access-door-options',
    title: 'Steel Doors with App Control: What to Check Before You Choose',
    category: 'Smart Access',
    summary:
      'If you are considering app-enabled access, check compatibility, backup entry options, privacy, and ongoing support.',
    image: {
      src: '/images/blog/smart-door-app-control.png',
      alt: 'A steel entrance door shown with a smartphone interface for app-based access.',
      width: 1150,
      height: 600,
    },
    content: [
      'App-based access is an option on some door and lock configurations, but it is not included with every steel door. Ask the supplier to identify the compatible model and explain what equipment or network connection is required.',
      'Before choosing a smart lock, check how access works during a power or connectivity interruption, whether a mechanical backup is available, and how user permissions can be managed. Read the manufacturer’s privacy and security guidance as well.',
      'Confirm who provides setup and after-sales support, and whether replacement parts or software support are available. These details help you decide whether connected access suits your household.',
    ],
  },
  {
    id: 'steel-doors-modern-architecture',
    title: 'From Industrial to Elegant: Steel Doors in Modern Architecture',
    category: 'Architecture & Design',
    summary:
      'Steel doors now come in a range of finishes and patterns that can complement both contemporary and traditional spaces.',
    image: {
      src: '/images/blog/steel-door-modern-architecture.png',
      alt: 'Decorative steel entrance door illustrating the evolution of steel door design.',
      width: 1200,
      height: 600,
    },
    content: [
      'Steel doors can be selected to complement the materials and proportions of a building. A clean-lined design can suit a modern facade, while a decorative pattern or warm finish can add contrast to a more traditional entrance.',
      'When comparing finishes, consider the door alongside the surrounding walls, lighting, and other exterior details. If possible, view a sample or showroom display in person, since colours and textures can look different on a screen.',
      'Appearance is only one part of the decision. Check the dimensions, frame, hardware, care requirements, and installation details to make sure the chosen style also fits the needs of the space.',
    ],
  },
  {
    id: 'ai-and-home-security',
    title: 'AI Home Security and the Next Generation of Steel Doors',
    category: 'Home Security',
    summary:
      'Connected security tools can complement a well-fitted entrance, but they are separate options that need careful evaluation.',
    image: {
      src: '/images/blog/ai-home-security.png',
      alt: 'A modern steel door shown with conceptual smart-home security features.',
      width: 1200,
      height: 600,
    },
    content: [
      'A secure entrance begins with a suitable door, frame, lock, and professional installation. Smart cameras, sensors, and access systems may add monitoring or convenience, but they are separate devices and do not replace sound physical security.',
      'If you are considering connected features, check which functions are supported by the selected equipment, how alerts and access are managed, and what happens if power or internet service is interrupted. Review privacy settings and keep devices updated according to the manufacturer’s guidance.',
      'Not every steel door includes AI or smart-home technology. Ask the supplier to confirm the specifications of the exact model and any compatible accessories before making a decision.',
    ],
  },
];
