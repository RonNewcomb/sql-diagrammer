import { ReactFlowProvider } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { LayoutFlow } from "./LayoutFlow";

export default function App() {
  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <ReactFlowProvider>
        <LayoutFlow />
      </ReactFlowProvider>
    </div>
  );
}
