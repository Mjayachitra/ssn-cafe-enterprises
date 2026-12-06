import { ENQUIRY_SERVICES } from "../utils/constants";
import {
  Building2, CalendarDays, Coffee, ConciergeBell, Container, Factory,
  GraduationCap, Hospital, PackageOpen, Settings2, ShoppingCart, Store, Users, Wine,
} from "lucide-react";
import officesImage from "../assets/images/hero-filter-coffee.jpg";
import coworkingImage from "../assets/images/coffee-cappuccino.jpg";
import showroomImage from "../assets/images/machine-bean-to-cup.jpg";
import healthcareImage from "../assets/images/about-davara.jpg";
import educationImage from "../assets/images/soup-tomato.jpg";
import campusesImage from "../assets/images/about-brass-cups.jpg";
import retailImage from "../assets/images/tea-masala-chai.jpg";
import eventsImage from "../assets/images/events-banquet.jpg";

const services = {
  corporate: {
    title: "Corporate Coffee & Tea Management", icon: Coffee,
    href: "#service-corporate-title", enquiryType: ENQUIRY_SERVICES.corporate,
  },
  rental: {
    title: "Beverage Machine Rental", icon: Container,
    href: "#service-rental-title", enquiryType: ENQUIRY_SERVICES.rental,
  },
  rentalWithSupply: {
    title: "Beverage Machine Rental with Consumable Supply", icon: Container,
    href: "#service-rental-title", enquiryType: ENQUIRY_SERVICES.rental,
  },
  equipment: {
    title: "Bean-to-Cup Machines or other suitable beverage machines", icon: Settings2,
    href: "#machines", enquiryType: ENQUIRY_SERVICES.rental,
  },
  canteen: {
    title: "Canteen Management", icon: ConciergeBell,
    href: "#service-canteen-title", enquiryType: ENQUIRY_SERVICES.canteen,
  },
  wholesale: {
    title: "Wholesale Distribution of Beverages & Snacks", icon: PackageOpen,
    href: "#service-wholesale-title", enquiryType: ENQUIRY_SERVICES.wholesale,
  },
  events: {
    title: "Events & Catering", icon: Wine,
    href: "#events", enquiryType: ENQUIRY_SERVICES.events,
  },
};

export const industries = [
  {
    id: "offices",
    label: "Corporate Offices & IT Parks",
    title: "Corporate Offices & IT Parks",
    description: "Daily employee and visitor coffee or tea service.",
    icon: Building2,
    image: officesImage,
    services: [services.corporate, services.rental],
  },
  {
    id: "coworking",
    label: "Co-working Spaces & Business Hubs",
    title: "Co-working Spaces & Business Hubs",
    description: "Beverage facilities for staff, members and visitors.",
    icon: Users,
    image: coworkingImage,
    services: [services.corporate, services.equipment],
  },
  {
    id: "showrooms",
    label: "Showrooms & Retail Chains",
    title: "Jewellery & Automobile Showrooms and Retail Chains",
    description: "Coffee or tea service for customers and staff.",
    icon: Store,
    image: showroomImage,
    services: [services.rentalWithSupply],
  },
  {
    id: "healthcare",
    label: "Hospitals, Clinics & Pharmacies",
    title: "Hospitals, Clinics & Pharmacies",
    description: "Beverage machine access, canteen service or event catering.",
    icon: Hospital,
    image: healthcareImage,
    services: [services.rental, services.canteen, services.events],
  },
  {
    id: "education",
    label: "Schools, Colleges & Universities",
    title: "Schools, Colleges & Universities",
    description: "Institutional canteen operations and event service.",
    icon: GraduationCap,
    image: educationImage,
    services: [services.canteen, services.events],
  },
  {
    id: "campuses",
    label: "Factories & Large Campuses",
    title: "Factories & Large Campuses",
    description: "Workforce food service and beverage operations.",
    icon: Factory,
    image: campusesImage,
    services: [services.canteen, services.corporate],
  },
  {
    id: "retail",
    label: "Retail Shops & Supermarkets",
    title: "Retail Shops, Supermarkets & Kirana Stores",
    description: "Wholesale beverage and snack products.",
    icon: ShoppingCart,
    image: retailImage,
    services: [services.wholesale],
  },
  {
    id: "events",
    label: "Event Organisers & Private Customers",
    title: "Corporate Event Organisers & Private Customers",
    description: "Food, beverage, staffing and event coordination.",
    icon: CalendarDays,
    image: eventsImage,
    services: [services.events],
  },
];

