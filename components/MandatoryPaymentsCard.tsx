"use client";

const avatars = [
  { color: "#F59E0B", initial: "S" },
  { color: "#60A5FA", initial: "M" },
  { color: "#F87171", initial: "A" },
  { color: "#34D399", initial: "R" },
];

export default function MandatoryPaymentsCard() {
  return (
    <div className="bg-white rounded-[24px] p-6 shadow-[0_8px_24px_rgba(0,0,0,0.04)] flex flex-col gap-4">
      <div className="flex justify-between items-start">
        <div>
          <p className="font-semibold text-[14px] text-[#1F2937]">Mandatory Payments</p>
          <p className="text-[11px] text-[#9CA3AF] mt-1">Recent payments</p>
        </div>
        <button className="bg-transparent border-none cursor-pointer text-[#9CA3AF]">
          <svg width="15" height="15" fill="none" viewBox="0 0 24 24">
            <path d="M7 17L17 7M17 7H7M17 7v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      <div className="flex items-center">
        {avatars.map((av, i) => (
          <div
            key={i}
            className="w-10 h-10 rounded-full border-[2.5px] border-white flex items-center justify-center text-white font-semibold text-[13px]"
            style={{ backgroundColor: av.color, marginLeft: i === 0 ? "0" : "-10px", zIndex: avatars.length - i, position: "relative" }}
          >
            {av.initial}
          </div>
        ))}
        <div
          className="w-10 h-10 rounded-full border-[2.5px] border-white bg-[#2F7D57] flex items-center justify-center text-white font-semibold text-[12px]"
          style={{ marginLeft: "-10px", position: "relative", zIndex: 0 }}
        >
          +2
        </div>
      </div>
    </div>
  );
}
