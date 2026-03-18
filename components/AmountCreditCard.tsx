"use client";

const avatars = [
  { color: "#F59E0B", initial: "S" },
  { color: "#D1A87A", initial: "M" },
  { color: "#E07B5A", initial: "A" },
  { color: "#5B8FD4", initial: "R" },
];

export default function AmountCreditCard() {
  return (
    <div className="bg-white rounded-[24px] p-5 shadow-[0_8px_24px_rgba(0,0,0,0.04)] flex flex-col gap-4">

      {/* Header row */}
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-full bg-[#F3F4F6] flex items-center justify-center shrink-0">
          <svg width="17" height="17" fill="none" viewBox="0 0 24 24">
            <rect x="2" y="6" width="20" height="14" rx="2" stroke="#6B7280" strokeWidth="1.5"/>
            <path d="M2 10h20" stroke="#6B7280" strokeWidth="1.5"/>
            <rect x="5" y="13" width="4" height="2" rx="0.5" fill="#6B7280"/>
          </svg>
        </div>
        <div>
          <p className="font-semibold text-[14px] text-[#1F2937]">Amount of credit</p>
          <p className="text-[12px] text-[#9CA3AF] mt-0.5">Total refund amount with fee</p>
        </div>
      </div>

      {/* Value + green badge */}
      <div className="flex items-center gap-3 px-1">
        <p className="text-[28px] font-bold text-[#1F2937] leading-none">$8,945.89</p>
        <span className="bg-[#2F7D57] text-white text-[11px] font-semibold px-3 py-1.5 rounded-[999px] shrink-0">
          +12.8%
        </span>
      </div>

      {/* Mandatory Payments — grey inner panel */}
      <div className="bg-[#F6F7F9] rounded-[18px] p-4 flex flex-col gap-3">
        <div className="flex justify-between items-start">
          <div>
            <p className="font-semibold text-[13px] text-[#1F2937]">Mandatory Payments</p>
            <p className="text-[11px] text-[#9CA3AF] mt-0.5">Recent payments</p>
          </div>
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0 shadow-[0_2px_6px_rgba(0,0,0,0.06)]">
            <svg width="13" height="13" fill="none" viewBox="0 0 24 24">
              <path d="M7 17L17 7M17 7H7M17 7v10" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        <div className="flex items-center">
          {avatars.map((av, i) => (
            <div
              key={i}
              className="w-11 h-11 rounded-full border-[2.5px] border-white flex items-center justify-center text-white font-semibold text-[13px]"
              style={{
                backgroundColor: av.color,
                marginLeft: i === 0 ? "0" : "-10px",
                zIndex: avatars.length - i,
                position: "relative",
              }}
            >
              {av.initial}
            </div>
          ))}
          <div
            className="w-11 h-11 rounded-full border-[2.5px] border-white bg-[#2F7D57] flex items-center justify-center text-white font-bold text-[13px]"
            style={{ marginLeft: "-10px", position: "relative", zIndex: 0 }}
          >
            +2
          </div>
        </div>
      </div>

    </div>
  );
}
