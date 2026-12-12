
import Link from "next/link";
import "@/styles/common/made-by-chip.css";

export default function MadeByChip() {
  return (
    <div className="made-by-chip-wrapper">
      <Link href="/" className="made-by-chip">
        <img 
          src="/assets/img/avatar.jpg" 
          alt="anandram.me" 
          className="made-by-avatar"
        />
        <span>
          Made by <span className="made-by-domain">anandram.me</span>
        </span>
      </Link>
    </div>
  );
}
