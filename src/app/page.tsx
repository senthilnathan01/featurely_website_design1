import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AssemblyScroll from "@/components/AssemblyScroll";
import QualVsQuant from "@/components/QualVsQuant";
import NeurosymbolicExplainer from "@/components/NeurosymbolicExplainer";
import Simulations from "@/components/Simulations";
import Evidence from "@/components/Evidence";
import Team from "@/components/Team";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import ModeSwitch from "@/components/ModeSwitch";
import AgentDoc from "@/components/AgentDoc";

export default function Home() {
  return (
    <>
      <Navbar />
      <ModeSwitch
        human={
          <main>
            <Hero />
            <AssemblyScroll />
            <QualVsQuant />
            <NeurosymbolicExplainer />
            <Simulations />
            <Evidence />
            <Team />
            <CTASection />
          </main>
        }
        agent={
          <main>
            <AgentDoc />
          </main>
        }
      />
      <Footer />
    </>
  );
}
