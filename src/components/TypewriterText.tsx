import { useEffect, useMemo, useState } from "react";

export function TypewriterText({ text, speed = 30 }: { text: string; speed?: number }) {
  const words = useMemo(() => text.split(" "), [text]);
  const [index, setIndex] = useState(0);
  const done = index >= words.length;

  useEffect(() => {
    if (done) {
      return;
    }

    const timeout = window.setTimeout(() => {
      setIndex((prev) => prev + 1);
    }, speed);

    return () => window.clearTimeout(timeout);
  }, [done, index, speed]);

  const displayed = words.slice(0, index).join(" ");

  return (
    <div className="text-sm leading-relaxed text-gray-700">
      {displayed}
      {!done && <span className="ml-0.5 animate-pulse text-blue-500">|</span>}
    </div>
  );
}
