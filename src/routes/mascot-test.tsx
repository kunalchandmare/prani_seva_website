import { createFileRoute } from "@tanstack/react-router";
import { NettiMascot } from "@/components/NettiMascot";

export const Route = createFileRoute("/mascot-test")({
  component: function MascotTest() {
    return (
      <div className="min-h-screen p-8 bg-[#f6f1e8] text-[#3a312a]">
        <h1 className="text-3xl font-bold mb-4">Netti Rive Test</h1>
        <p className="mb-8">Move mouse · hover · click · scroll the page.</p>
        <p className="text-sm opacity-70">
          Place your <code>netti.riv</code> in <code>public/mascot/</code> then refresh.
        </p>
        <div style={{ height: "150vh" }} />
        <NettiMascot src="/mascot/netti.riv" />
      </div>
    );
  },
});
