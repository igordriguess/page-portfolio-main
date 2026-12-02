import Icon from "./Icon";

// Lime sticker with text running around a circle; the ring spins slowly unless motion is reduced
export default function OrbitBadge({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div aria-hidden="true" className={`grid h-24 w-24 place-items-center rounded-full bg-lime text-ground shadow-[0_18px_40px_-14px_rgba(0,0,0,0.8)] sm:h-32 sm:w-32 ${className || "relative"}`}>
      <svg viewBox="0 0 120 120" className="orbit-ring absolute inset-0 h-full w-full">
        <defs>
          <path id="orbit-path" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
        </defs>
        <text className="fill-current font-mono text-[9px] font-medium">
          <textPath href="#orbit-path" textLength="280" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <Icon name="cloud" className="h-8 w-8" />
    </div>
  );
}
