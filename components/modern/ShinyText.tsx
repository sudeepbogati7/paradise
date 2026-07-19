import React, { type CSSProperties } from "react";

interface ShinyTextProps {
  text: string;
  /** turn the animation off (still renders the gradient fill) */
  disabled?: boolean;
  /** seconds for one sweep */
  speed?: number;
  className?: string;
  /** the base (non-highlight) text colour */
  color?: string;
  /** the highlight/sheen colour that sweeps across */
  shineColor?: string;
  /** gradient angle in degrees */
  spread?: number;
  /** stagger the sweep start */
  delay?: number;
  as?: "span" | "h1" | "h2" | "h3" | "p" | "div";
}

/**
 * ShinyText — a light sweeps across gilded text. Pure CSS (no motion
 * dependency): a bg-clipped gradient animated via the `text-shine` keyframe
 * in globals.css. Renders on the server; `color`/`shineColor` map to the CSS
 * custom properties the keyframe reads.
 */
const ShinyText: React.FC<ShinyTextProps> = ({
  text,
  disabled = false,
  speed = 4.5,
  className = "",
  color,
  shineColor = "#ffffff",
  spread = 110,
  delay = 0,
  as: Tag = "span",
}) => {
  const style: CSSProperties = {
    backgroundImage: `linear-gradient(${spread}deg, var(--shine-base) 0%, var(--shine-base) 38%, var(--shine-hi) 50%, var(--shine-base) 62%, var(--shine-base) 100%)`,
    ...({
      "--shine-base": color ?? "currentColor",
      "--shine-hi": shineColor,
      "--shine-speed": `${speed}s`,
    } as Record<string, string>),
    backgroundSize: "200% auto",
    backgroundClip: "text",
    WebkitBackgroundClip: "text",
    color: "transparent",
    WebkitTextFillColor: "transparent",
    animationDelay: delay ? `${delay}s` : undefined,
  };

  return (
    <Tag className={`inline-block ${disabled ? "" : "shine"} ${className}`} style={style}>
      {text}
    </Tag>
  );
};

export default ShinyText;
