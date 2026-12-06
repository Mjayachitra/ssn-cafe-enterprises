import { Bean, Coffee, Container, CupSoda } from "lucide-react";
import manualImage from "../assets/images/machine-manual.jpg";
import beanToCupImage from "../assets/images/machine-bean-to-cup-original.webp";
import dispenserImage from "../assets/images/machine-manual-original.webp";
import coldCoffeeImage from "../assets/images/machine-cold-coffee-original.webp";

export const machineCategories = [
  {
    id: "manual-machines",
    title: "Manual Coffee Machines",
    icon: Container,
    image: manualImage,
    alt: "Commercial espresso machine with two portafilters",
    description: "Operator-controlled preparation for espresso-based drinks where preparation control matters.",
    environments: "Cafés, corporate coffee counters, premium office spaces.",
  },
  {
    id: "bean-to-cup-machines",
    title: "Bean-to-Cup Machines",
    icon: Bean,
    image: beanToCupImage,
    alt: "Automatic coffee dispenser with a bean hopper",
    description: "Automatic coffee preparation, with beans ground and brewed at the touch of a button.",
    environments: "Corporate offices, co-working spaces, reception areas, waiting lounges.",
  },
  {
    id: "traditional-tea-machines",
    title: "Traditional Indian Tea Machines",
    icon: Coffee,
    image: dispenserImage,
    alt: "Stainless-steel beverage urns with dispensing taps",
    description: "Equipment intended for Indian tea styles such as masala chai, ginger tea and filter tea.",
    environments: "Offices, canteens, hospitals, institutions and events.",
  },
  {
    id: "cold-coffee-machines",
    title: "Cold Coffee & Cold Beverage Machines",
    icon: CupSoda,
    image: coldCoffeeImage,
    alt: "Commercial cold beverage dispenser with a digital selection panel",
    description: "Equipment for chilled coffee and cold beverage service.",
    environments: "Jewellery showrooms, retail outlets, hospitals, events and college canteens.",
  },
];

