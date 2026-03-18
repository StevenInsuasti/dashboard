"use client";

export default function PaymentGoalCard() {
  return (
    <div className="flex flex-col gap-5">

      {/* Card 1: Payment Goal + VISA */}
      <div className="bg-white rounded-[24px] p-7 flex flex-col gap-6 shadow-[0_8px_24px_rgba(0,0,0,0.04)]">
        <div className="flex justify-between items-start">
          <div>
            <p className="font-semibold text-[15px] text-[#1F2937]">Payment Goal</p>
            <p className="text-[12px] text-[#9CA3AF] mt-1.5">Total amount goal</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-[#F3F4F6] flex items-center justify-center shrink-0">
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
              <path d="M7 17L17 7M17 7H7M17 7v10" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        {/* VISA sub-card */}
        <div
          className="rounded-[18px] text-white flex flex-col justify-between"
          style={{
            background: "linear-gradient(140deg, #2F7D57 0%, #3a9468 100%)",
            padding: "20px 22px",
            minHeight: "175px",
          }}
        >
          <div className="flex justify-between items-start">
            <span className="font-bold text-[17px] tracking-wide">VISA</span>
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" style={{ opacity: 0.75 }}>
              <path d="M8.5 17a9 9 0 0 1 0-10" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
              <path d="M11.5 14.5a4.5 4.5 0 0 1 0-5" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
              <path d="M14.2 12.8a1.5 1.5 0 0 1 0-1.6" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>

          <p className="text-[12px] mt-3" style={{ color: "rgba(255,255,255,0.72)" }}>Credit Card</p>

          <p className="text-[26px] font-bold mt-2 tracking-tight">$ 78,989.09</p>

          <div className="flex justify-between items-center mt-5">
            <span className="text-[12px] tracking-[1.5px]" style={{ color: "rgba(255,255,255,0.78)" }}>
              •••• 909090
            </span>
            <span className="text-[12px]" style={{ color: "rgba(255,255,255,0.78)" }}>
              EXP 09/26
            </span>
          </div>
        </div>
      </div>

      {/* Card 2: Weekly Revenue */}
      <div className="bg-white rounded-[24px] px-7 py-5 flex items-center justify-between shadow-[0_8px_24px_rgba(0,0,0,0.04)]">
        <div>
          <p className="text-[12px] text-[#9CA3AF] mb-1.5">Weekly Revenue</p>
          <p className="text-[22px] font-semibold text-[#1F2937]">+3,945 USD</p>
        </div>
        <span className="text-white text-[12px] font-semibold px-4 py-2 rounded-[999px] bg-[#2F7D57]">
          +12.8%
        </span>
      </div>

    </div>
  );
}
