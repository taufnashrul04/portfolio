import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Journey from "@/components/Journey";
import Projects from "@/components/Projects";
import Content from "@/components/Content";
import Stats from "@/components/Stats";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";

export default function Home() {
  return (
    <main className="relative z-10">
      <ScrollProgress />
      <Nav />
      <Hero />
      <About />
      <Journey />
      <Projects />
      <Content />
      <Stats />
      <Contact />
      <Footer />
    </main>
  );
}
