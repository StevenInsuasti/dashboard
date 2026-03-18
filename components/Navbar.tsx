"use client";

const navItems = ["Dashboard", "Reports", "Documents", "History", "Contacts"];

export default function Navbar() {
  return (
    <header className="w-full bg-white px-8 h-[64px] flex items-center justify-between rounded-[999px] shadow-[0_2px_12px_rgba(0,0,0,0.06)]">

      {/* Logo */}
      <div className="flex items-center gap-2.5 min-w-[140px]">
        <div className="w-8 h-8 bg-[#2F7D57] rounded-xl flex items-center justify-center">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <circle cx="5.5" cy="5.5" r="1.8" fill="white"/>
            <circle cx="12" cy="5.5" r="1.8" fill="white"/>
            <circle cx="18.5" cy="5.5" r="1.8" fill="white"/>
            <circle cx="5.5" cy="12" r="1.8" fill="white"/>
            <circle cx="12" cy="12" r="1.8" fill="white"/>
            <circle cx="18.5" cy="12" r="1.8" fill="white"/>
            <circle cx="5.5" cy="18.5" r="1.8" fill="white"/>
            <circle cx="12" cy="18.5" r="1.8" fill="white"/>
            <circle cx="18.5" cy="18.5" r="1.8" fill="white"/>
          </svg>
        </div>
        <span className="font-semibold text-[15px] text-[#1F2937]">Quixotic</span>
      </div>

      {/* Nav pill container — grey capsule with white active item */}
      <div className="flex items-center bg-[#F3F4F6] rounded-[999px] p-1 gap-0.5">
        {navItems.map((item) => (
          <button
            key={item}
            className={`px-5 py-1.5 rounded-[999px] border-none cursor-pointer text-[13px] transition-all ${
              item === "Dashboard"
                ? "bg-white text-[#1F2937] font-semibold shadow-[0_1px_4px_rgba(0,0,0,0.08)]"
                : "bg-transparent text-[#9CA3AF] font-normal hover:text-[#6B7280]"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Right side icons */}
      <div className="flex items-center gap-4 min-w-[140px] justify-end">
        <button className="bg-transparent border-none cursor-pointer text-[#9CA3AF] hover:text-[#6B7280] transition-colors">
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M16.5 16.5l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>
        <button className="bg-transparent border-none cursor-pointer text-[#9CA3AF] hover:text-[#6B7280] transition-colors">
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0" stroke="currentColor" strokeWidth="1.5"/>
          </svg>
        </button>
        <div className="flex items-center gap-1.5">
          <div className="w-8 h-8 rounded-full bg-[#E5E7EB] flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="8" r="4" fill="#9CA3AF"/>
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" fill="#9CA3AF"/>
            </svg>
          </div>
          <svg width="12" height="12" fill="none" viewBox="0 0 24 24">
            <path d="M6 9l6 6 6-6" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>
      </div>

    </header>
  );
}
