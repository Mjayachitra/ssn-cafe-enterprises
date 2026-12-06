import { CalendarDays, Coffee, Container, PackageOpen, Utensils } from "lucide-react";
import brandFilm from "../assets/images/hero.mp4";
import corporate from "../assets/images/hero-filter-coffee.jpg";
import machine from "../assets/images/machine-bean-to-cup.jpg";
import wholesale from "../assets/images/tea-masala-chai.jpg";
import canteen from "../assets/images/soup-tomato.jpg";
import events from "../assets/images/events-banquet.jpg";

export const heroScenes = [
  {
    id: "corporate",
    name: "Corporate Coffee & Tea Management",
    icon: Coffee,
    image: corporate,
    poster: corporate,
    video: brandFilm,
    duration: 8,
    description: "Managed coffee and tea service for workplaces.",
    target: "#products",
    position: "60% 48%",
    camera: "push",
  },
  {
    id: "rental",
    name: "Beverage Machine Rental",
    icon: Container,
    image: machine,
    poster: machine,
    video: null,
    duration: 7,
    description: "Commercial beverage machines, consumables and equipment support.",
    target: "#machines",
    position: "60% 49%",
    camera: "push",
  },
  {
    id: "distribution",
    name: "Wholesale Distribution",
    icon: PackageOpen,
    image: wholesale,
    poster: wholesale,
    video: null,
    duration: 7,
    description: "Coffee, tea and consumable supply for businesses.",
    target: "#products",
    position: "63% 48%",
    camera: "pan",
  },
  {
    id: "canteen",
    name: "Canteen Management",
    icon: Utensils,
    image: canteen,
    poster: canteen,
    video: null,
    duration: 7,
    description: "Managed food and beverage service for workplace canteens.",
    target: "#contact",
    position: "62% 46%",
    camera: "push",
  },
  {
    id: "events",
    name: "Events & Catering",
    icon: CalendarDays,
    image: events,
    poster: events,
    video: null,
    duration: 8,
    description: "Coordinated hospitality and beverage service for events.",
    target: "#events",
    position: "65% 50%",
    camera: "pan",
  },
];
