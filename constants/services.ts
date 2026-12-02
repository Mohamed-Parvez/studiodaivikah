import type { ServiceItem } from "@/types";

/** Core architectural services displayed in the primary section. */
export const PRIMARY_SERVICES: ServiceItem[] = [
  {
    id: "architectural-design",
    title: "Architectural Design",
    content:
      "Our architectural design services focus on creating innovative and functional spaces that reflect your vision. We combine creativity with technical expertise to deliver designs that are both aesthetically pleasing and structurally sound.",
  },
  {
    id: "3d-modeling",
    title: "3D Modeling & Visualization",
    content:
      "Transform your ideas into stunning visual representations with our advanced 3D modeling and visualization services. We create photorealistic renders that help you visualize your project before construction begins.",
  },
  {
    id: "interior-design",
    title: "Interior Design",
    content:
      "Our interior design services create harmonious and functional living spaces that reflect your personality and lifestyle. We focus on optimizing space utilization while maintaining aesthetic appeal.",
  },
  {
    id: "urban-planning",
    title: "Urban Planning",
    content:
      "We provide comprehensive urban planning solutions that consider environmental impact, community needs, and sustainable development practices to create livable and thriving urban spaces.",
  },
];

/** Execution and specialized spatial services displayed in the middle section. */
export const ADDITIONAL_SERVICES: ServiceItem[] = [
  {
    id: "project-management",
    title: "Project Management",
    content:
      "Our project management services ensure your architectural projects are completed on time, within budget, and to the highest quality standards. We coordinate all aspects of construction and design implementation.",
  },
  {
    id: "interior-architecture",
    title: "Interior Architecture",
    content:
      "Specializing in the structural and spatial aspects of interior spaces, we create functional and beautiful environments that seamlessly integrate with the overall architectural design.",
  },
  {
    id: "3d-visualization",
    title: "3D Visualization",
    content:
      "Our cutting-edge 3D visualization services bring your architectural concepts to life with stunning detail and accuracy, helping stakeholders understand and approve design concepts.",
  },
];

/** Design ethos and sustainability pillars displayed in the third section. */
export const DESIGN_SERVICES: ServiceItem[] = [
  {
    id: "design-excellence",
    title: "Design Excellence",
    content:
      "We are committed to delivering design excellence through innovative approaches, attention to detail, and a deep understanding of our clients' needs and aspirations.",
  },
  {
    id: "sustainable-architecture",
    title: "Sustainable Architecture",
    content:
      "Our sustainable architecture practices focus on creating environmentally responsible buildings that minimize energy consumption and reduce environmental impact while maintaining comfort and functionality.",
  },
  {
    id: "spatial-planning",
    title: "Spatial Planning",
    content:
      "Expert spatial planning services that optimize the use of available space, ensuring efficient flow, functionality, and aesthetic appeal in every project we undertake.",
  },
];

/** Catalog items rendered inside Schema.org OfferCatalog on /services. */
export const SERVICES_SCHEMA_OFFERS = [
  {
    name: "Architectural Design",
    description:
      "Innovative and functional space planning combined with structural excellence.",
  },
  {
    name: "3D Modeling & Visualization",
    description: "Photorealistic 3D renders and architectural visualization.",
  },
  {
    name: "Interior Architecture",
    description:
      "Harmonious and functional interior spaces tailored to client lifestyle.",
  },
  {
    name: "Project Management",
    description:
      "End-to-end architectural project management, budget control, and quality assurance.",
  },
] as const;
