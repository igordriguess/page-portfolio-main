import ToolLogo from "./ToolLogo";

export default function ToolList({ tools }: { tools: string[] }) {
  return (
    <ul className="tool-list mt-8 gap-2 border-t border-paper/8 pt-6">
      {tools.map((tool) => (
        <ToolLogo key={tool} name={tool} />
      ))}
    </ul>
  );
}
