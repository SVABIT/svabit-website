export interface FounderProfile {
  id: string;
  name: string;
  initials: string;
  focusArea: string;
  bio: string;
}

export const FOUNDERS: FounderProfile[] = [
  {
    id: "sukhbir-singh-goklani",
    name: "Sukhbir Singh Goklani",
    initials: "SG",
    focusArea: "Co-Founder · Engineering & Product",
    bio: "Building proprietary software focused on simplifying complex operational workflows for modern businesses.",
  },
  {
    id: "vedant-gawali",
    name: "Vedant Gawali",
    initials: "VG",
    focusArea: "Co-Founder · Engineering & Product",
    bio: "Passionate about reliable systems engineering, thoughtful product architecture, and practical automation.",
  },
  {
    id: "aditya-agrahari",
    name: "Aditya Agrahari",
    initials: "AA",
    focusArea: "Co-Founder · Engineering & Product",
    bio: "Focused on bridging customer discovery with maintainable software design and scalable execution.",
  },
  {
    id: "bhumik-gianani",
    name: "Bhumik Gianani",
    initials: "BG",
    focusArea: "Co-Founder · Engineering & Product",
    bio: "Dedicated to crafting intuitive product experiences and applying intelligence only where it creates clear value.",
  },
];
