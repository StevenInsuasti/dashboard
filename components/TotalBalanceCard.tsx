"use client";

import { AreaChart, Area, ResponsiveContainer, Tooltip } from "recharts";

const data = [
  { v: 28000 }, { v: 30000 }, { v: 27000 }, { v: 32000 },
  { v: 29000 }, { v: 33000 }, { v: 31000 }, { v: 34000 }, { v: 32678 },
];

export default function TotalBalanceCard() {
  return (
    <div className="bg-white rounded-[24px] p-6 shadow-[0_8px_24px_rgba(0,0,0,0.04)] flex flex-col gap-4">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <p className="font-semibold text-[14px] text-[#1F2937]">Payment Goal</p>
          <p className="text-[12px] text-[#9CA3AF] mt-1">Total amount goal</p>
        </div>
        <button className="bg-transparent border-none cursor-pointer text-[#9CA3AF]">
          <svg width="15" height="15" fill="none" viewBox="0 0 24 24">
            <path d="M7 17L17 7M17 7H7M17 7v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      {/* Balance */}
      <div>
        <p className="text-[11px] text-[#9CA3AF] mb-1.5 uppercase tracking-wide">Total Balance</p>
        <p className="text-[28px] font-semibold text-[#1F2937]">$32,678.90</p>
      </div>

      {/* Mini area chart */}
      <div className="h-[68px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="balanceGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2F7D57" stopOpacity={0.15}/>
                <stop offset="95%" stopColor="#2F7D57" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <Tooltip contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.08)", fontSize: "12px" }}/>
            <Area type="monotone" dataKey="v" stroke="#2F7D57" strokeWidth={1.8} fill="url(#balanceGrad)" dot={false}/>
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Send / Receive */}
      <div className="flex gap-3">
        <button className="flex-1 py-2.5 rounded-[999px] border-none cursor-pointer bg-[#2F7D57] text-white font-semibold text-[13px] flex items-center justify-center gap-1.5">
          Send
          <svg width="13" height="13" fill="none" viewBox="0 0 24 24">
            <path d="M12 19V5M5 12l7-7 7 7" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
        <button className="flex-1 py-2.5 rounded-[999px] border border-[#E5E7EB] cursor-pointer bg-white text-[#1F2937] font-semibold text-[13px] flex items-center justify-center gap-1.5">
          Receive
          <svg width="13" height="13" fill="none" viewBox="0 0 24 24">
            <path d="M12 5v14M5 12l7 7 7-7" stroke="#1F2937" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
}
