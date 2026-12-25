import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Journey from "@/components/Journey";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import TwinChat from "@/components/TwinChat";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import { chatModel } from "@/lib/chat-config";

export default function Home() {
  return (
    <Motion>
      <div className="noise" />
      <Nav chat={!!chatModel} />
      <main className="flex-1">
        <Hero chat={!!chatModel} />
        <About />
        <Journey />
        <Skills />
        <Projects />
        {chatModel && <TwinChat model={chatModel} />}
        <Contact number={chatModel ? "06" : "05"} />
      </main>
      <Footer />
    </Motion>
  );
}
