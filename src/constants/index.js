import {
    mobile,
    backend,
    creator,
    web,
    javascript,
    typescript,
    html,
    css,
    reactjs,
    redux,
    tailwind,
    nodejs,
    mongodb,
    git,
    figma,
    docker,
    meta,
    starbucks,
    tesla,
    shopify,
    carrent,
    jobit,
    tripguide,
    threejs,
  } from "../assets";
  
  export const navLinks = [
    {
      id: "about",
      title: "About",
    },
    {
      id: "work",
      title: "Work",
    },
    {
      id: "contact",
      title: "Contact",
    },
  ];
  
  const services = [
    {
      title: "Blender Developer",
      icon: web,
    },
    {
      title: "3D Animator",
      icon: mobile,
    },
    {
      title: "Graphic Designer",
      icon: backend,
    },
    {
      title: "Video Editor",
      icon: creator,
    },
  ];
  
  const technologies = [
    {
      name: "Blender",
      icon: html,
    },
    {
      name: "Photoshop",
      icon: css,
    },
    {
      name: "JavaScript",
      icon: javascript,
    },
    {
      name: "Premiere Pro",
      icon: typescript,
    },
    {
      name: "Figma",
      icon: reactjs,
    },
    {
      name: "Aftereffects",
      icon: redux,
    },
    {
      name: "Animate",
      icon: tailwind,
    },
    {
      name: "Node JS",
      icon: nodejs,
    },
  ];
  
  const experiences = [
    {
      title: "Schooling",
      company_name: "M.E.S Indian School",
      icon: starbucks,
      iconBg: "#383E56",
      date: "Aug 2019 - April 2021",
      points: [
        "Studied Mathematics with added Informatics Practices(IP).",
        "Mathematics helped me develop logical thinking and problem-solving skills, while IP introduced me to the world of programming and data handling.",
        "Worked in groups and individually for art projects and sports activities that helped develop communication and socialising skills.",
      ],
    },
    {
      title: "Higher Studies",
      company_name: "St.Josephs University",
      icon: tesla,
      iconBg: "#E6DEDD",
      date: "July 2023 - April 2026(Expected)",
      points: [
        "Learnt core concepts like principles of photography, Grapic Designing and 3D animation.",
        "Gained hands-on experience with industry standard tools like Animate, Premiere Pro, photoshop, blender etc.",
        "Learned to Create graphic novels, create 2d and 3d animation.",
        "Participating technically with groups creating teamwork experience and helped in building communication skillset.",
      ],
    },
  ];
  
  const testimonials = [
    {
      testimonial:
        "His ability to bring concepts to life through motion and design adds a unique storytelling depth to every project.",
      name: "Sara Lee",
      designation: "CFO",
      company: "Acme Co",
      image: "https://randomuser.me/api/portraits/women/4.jpg",
    },
    {
      testimonial:
        "Detail-oriented and always open to feedback.",
      name: "Chris Brown",
      designation: "COO",
      company: "DEF Corp",
      image: "https://randomuser.me/api/portraits/men/5.jpg",
    },
    {
      testimonial:
        "meets deadlines, communicates ideas clearly, and always pushes the boundaries of visual storytelling.",
      name: "Lisa Wang",
      designation: "CTO",
      company: "456 Enterprises",
      image: "https://randomuser.me/api/portraits/women/6.jpg",
    },
  ];
  
  const projects = [
    {
      name: "AR Planets App",
      description:
        "An AR application which allows people to view planets through their camera.",
      tags: [
        {
          name: "vscode",
          color: "blue-text-gradient",
        },
        {
          name: "unity",
          color: "green-text-gradient",
        },
        {
          name: "planets",
          color: "pink-text-gradient",
        },
      ],
      image: carrent,
      source_code_link: "https://github.com/Athul231VOA43/Planet_AR_application.git",
    },
    {
      name: "AR Visiting Card",
      description:
        "A visiting card done through ar which allows playback of video.",
      tags: [
        {
          name: "visitingcard",
          color: "blue-text-gradient",
        },
        {
          name: "ar",
          color: "green-text-gradient",
        },
        {
          name: "vscode",
          color: "pink-text-gradient",
        },
      ],
      image: jobit,
      source_code_link: "https://github.com/Athul231VOA43/AR-Visiting-Card-Web.git",
    },
    {
      name: "AR in Blender",
      description:
        "AR character model made through blender",
      tags: [
        {
          name: "3dcharacter",
          color: "blue-text-gradient",
        },
        {
          name: "ar",
          color: "green-text-gradient",
        },
        {
          name: "vscode",
          color: "pink-text-gradient",
        },
      ],
      image: tripguide,
      source_code_link: "https://github.com/Athul231VOA43/AR-in-Blender.git",
    },
  ];
  
  export { services, technologies, experiences, testimonials, projects };