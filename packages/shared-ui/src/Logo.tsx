import { Sparkles } from "lucide-react";

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="logo">
      <span className="logo-mark">
        <Sparkles size={18} strokeWidth={2.4} />
      </span>
      {!compact && (
        <span>
          <strong>Sparkle</strong>
          <small>auto tech</small>
        </span>
      )}
    </div>
  );
}

export default Logo;
