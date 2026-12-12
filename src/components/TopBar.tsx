import { SHOP } from "@/lib/data";
import { PhoneIcon } from "./Icons";

export function TopBar() {
  return (
    <div className="bg-forest-dark text-xs text-white sm:text-sm">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-5 gap-y-0 px-4 py-1.5 text-center leading-tight">
        <span>Open {SHOP.hours} · {SHOP.hoursSunday}</span>
        <span className="font-bold text-amber">Home delivery available</span>
        <a href={`tel:${SHOP.phoneTel}`} className="inline-flex items-center gap-1 font-bold hover:text-amber">
          <PhoneIcon className="h-3.5 w-3.5" /> {SHOP.phoneDisplay}
        </a>
      </div>
    </div>
  );
}
