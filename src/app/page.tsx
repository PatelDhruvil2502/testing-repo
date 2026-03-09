import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <main className="bg-[#121212] min-h-screen">
      {/* 
        The canvas area (ScrollyCanvas) has a height of 500vh to drive the scroll animation.
        The text overlay sits absolutely positioned on top. 
      */}
      <div className="relative w-full">
        <ScrollyCanvas />
        <Overlay />
      </div>

      {/* 
        The Projects grid appears right after the 500vh container ends,
        seamlessly continuing the experience.
      */}
      <Projects />
    </main>
  );
}
