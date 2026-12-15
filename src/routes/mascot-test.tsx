import { createFileRoute } from "@tanstack/react-router";
import { NettiMascot } from "@/components/NettiMascot";

export const Route = createFileRoute("/mascot-test")({
  component: () => (
    <div style={{ minHeight: "200vh", padding: 40 }}>
      <h1>Netti Mascot Test</h1>
      <p>Scroll this page. The dog should appear bottom-right.</p>
      <p>If you see the dashed box + debug text, the component is mounted.</p>
      <NettiMascot />
    </div>
  ),
});
