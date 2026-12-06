import { Coffee, CupSoda, Leaf, Soup } from "lucide-react";
import filterImage from "../assets/images/about-brass-cups.jpg";
import coffeeImage from "../assets/images/coffee-cappuccino.jpg";
import teaImage from "../assets/images/tea-masala-chai.jpg";
import coldImage from "../assets/images/cold-coffee.jpg";
import soupImage from "../assets/images/soup-tomato.jpg";

export const beverageCategories = [
  {
    id: "coffee",
    title: "Coffee",
    icon: Coffee,
    image: filterImage,
    accentImage: coffeeImage,
    items: ["South Indian Filter Coffee", "Espresso", "Cappuccino", "Latte", "Hot Coffee", "Cold Coffee"],
  },
  {
    id: "tea",
    title: "Tea",
    icon: Leaf,
    image: teaImage,
    items: ["Assam Tea", "Masala Tea", "Cardamom Tea", "Ginger Tea", "Lemon Tea", "Green Tea", "Lemon Honey Green Tea"],
  },
  {
    id: "other-beverages",
    title: "Other Beverages",
    icon: CupSoda,
    image: coldImage,
    items: ["Iced Tea", "Cold Tea", "Cold Coffee", "Hot Milk", "Badam Milk", "Flavoured beverages on request"],
  },
  {
    id: "soups",
    title: "Soups",
    icon: Soup,
    image: soupImage,
    items: ["Tomato Soup", "Hot and Sour Soup", "Vegetable Corn Soup", "Spicy Tomato Soup"],
  },
];

