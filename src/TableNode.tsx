import { Handle, Position, type Node, type NodeProps } from "@xyflow/react";

export type TableData = {
  name: string;
  columns: string[];
};

type TableNodeType = Node<TableData>;

export function TableNode({ data }: NodeProps<TableNodeType>) {
  return (
    <div
      style={{
        border: "1px solid #444",
        borderRadius: 4,
        background: "#fdfdfd",
        minWidth: 160,
        fontSize: 11,
      }}
    >
      {/* Target handle on the left */}
      <Handle type="target" position={Position.Left} style={{ top: "50%" }} />

      {/* Source handle on the right */}
      <Handle type="source" position={Position.Right} style={{ top: "50%" }} />

      <div
        style={{
          background: "#444",
          color: "#fff",
          padding: "4px 8px",
          fontWeight: "bold",
        }}
      >
        {data.name}
      </div>
      <div style={{ padding: "4px 8px" }}>
        {data.columns.map((c) => (
          <div key={c}>{c}</div>
        ))}
      </div>
    </div>
  );
}
