import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import AOS from "aos";

export default function PageWrapper({ children }) {
  const { pathname } = useLocation();

  useEffect(() => {
    AOS.refresh();
  }, [pathname]);

  return (
    <div data-aos="fade-up" data-aos-delay="150">
      {children}
    </div>
  );
}