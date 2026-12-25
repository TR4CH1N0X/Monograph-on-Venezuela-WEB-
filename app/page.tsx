import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import LandingView from "@/components/LandingView";

export default function HomePage() {
  return (
    <>
      <SiteHeader locale="es" />
      <main id="contenido">
        <LandingView locale="es" />
      </main>
      <Footer locale="es" />
    </>
  );
}
