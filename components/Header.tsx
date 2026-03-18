"use client";

export default function Header() {
  return (
    <div className="flex items-center justify-between py-1">
      <h1 className="text-[30px] font-semibold text-[#1F2937] leading-snug">
        Welcome Back,{" "}
        <span className="text-[#9CA3AF] font-normal">Sujon</span>
      </h1>

      <div className="flex items-center gap-3">
        {/* Date range — flat, no heavy border */}
        <button className="flex items-center gap-2 px-4 py-2 rounded-[999px] border border-[#E5E7EB] bg-white cursor-pointer text-[12px] text-[#6B7280] font-medium">
          <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
            <rect x="3" y="4" width="18" height="18" rx="2" stroke="#9CA3AF" strokeWidth="1.5"/>
            <path d="M16 2v4M8 2v4M3 10h18" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          29 Jun, 2025 – 29 August, 2025
          <svg width="12" height="12" fill="none" viewBox="0 0 24 24">
            <path d="M6 9l6 6 6-6" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>

        {/* Add New Wallet */}
        <button className="flex items-center gap-1.5 px-4 py-2 rounded-[999px] border border-[#D1D5DB] bg-white cursor-pointer text-[12px] text-[#1F2937] font-semibold">
          <span className="text-[#2F7D57] text-[15px] leading-none">+</span>
          Add New Wallet
        </button>
      </div>
    </div>
  );
}
