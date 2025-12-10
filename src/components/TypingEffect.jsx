import { useEffect, useState } from "react";

export default function TypingEffect() {
  const text = "bring your ideas to life";
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [speed, setSpeed] = useState(100);

  useEffect(() => {
    let i = 0;

    const typing = () => {
      if (!isDeleting) {
        setDisplayText(text.substring(0, displayText.length + 1));

        if (displayText.length + 1 === text.length) {
          setTimeout(() => setIsDeleting(true), 1500); // pause before deleting
        }
      } else {
        setDisplayText(text.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
        }
      }
    };

    const timer = setTimeout(typing, speed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting]);

  return (
    <h1 className="text-4xl font-bold text-white">
      {displayText}
      <span className="border-r-4 border-orange-400 ml-1 animate-pulse"></span>
    </h1>
  );
}
