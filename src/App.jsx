import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingEnquiry from "./components/FloatingEnquiry";
import Home from "./pages/Home";
import { EnquiryProvider } from "./context/EnquiryContext";

export default function App() {
  return (
    <EnquiryProvider>
      <a href="#main-content" className="fixed left-3 top-3 z-[100] -translate-y-[160%] rounded-full bg-gold px-5 py-3 text-[0.8rem] font-semibold tracking-[0.04em] text-dark-maroon transition-transform duration-200 focus:translate-y-0">
        Skip to content
      </a>

      <Header />

      <main id="main-content">
        <Home />
      </main>

      <Footer />
      <FloatingEnquiry />
    </EnquiryProvider>
  );
}
