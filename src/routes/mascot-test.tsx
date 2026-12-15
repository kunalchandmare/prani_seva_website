import { createFileRoute } from "@tanstack/react-router";
import { NettiMascot } from "@/components/NettiMascot";

export const Route = createFileRoute("/mascot-test")({
  component: function MascotTest() {
    return (
      <div className="min-h-screen p-8 bg-[#f6f1e8] text-[#3a312a]">
        <h1 className="text-3xl font-bold mb-4">Netti Mascot</h1>
        <p className="mb-8">Scroll to walk · click for hello.</p>
        <div style={{ height: "150vh" }} />
        <NettiMascot src="/mascot/netti.riv" />
      </div>
    );
  },
});
