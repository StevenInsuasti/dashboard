"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

const data = [
  { month: "JAN", value: 1800 },
  { month: "FEB", value: 2400 },
  { month: "MAR", value: 3200 },
  { month: "APR", value: 4800 },
  { month: "MAY", value: 3600 },
  { month: "JUN", value: 3000 },
];

const CustomBar = (props: any) => {
  const { x, y, width, height, fill } = props;
  return <rect x={x} y={y} width={width} height={height} rx={12} ry={12} fill={fill} />;
};

const CustomLabel = (props: any) => {
  const { x, y, width, value } = props;
  const entry = data.find((d) => d.value === value);
  if (entry?.month !== "APR") return null;
  return (
    <text x={x + width / 2} y={y - 10} textAnchor="middle" fill="#6B7280" fontSize={11} fontWeight={500}>
      +17.8%
    </text>
  );
};

export default function EngagementRateCard() {
  return (
    <div className="bg-white rounded-[24px] p-7 shadow-[0_8px_24px_rgba(0,0,0,0.04)] flex flex-col gap-5 h-full">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#f0faf4] flex items-center justify-center">
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
              <rect x="3" y="3" width="7" height="7" rx="1.5" fill="#2F7D57"/>
              <rect x="14" y="3" width="7" height="7" rx="1.5" fill="#2F7D57"/>
              <rect x="3" y="14" width="7" height="7" rx="1.5" fill="#2F7D57"/>
              <rect x="14" y="14" width="7" height="7" rx="1.5" fill="#2F7D57"/>
            </svg>
          </div>
          <span className="font-semibold text-[14px] text-[#1F2937]">Engagement Rate</span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex bg-[#F3F4F6] rounded-[999px] p-1">
            <button className="px-4 py-1.5 rounded-[999px] border-none cursor-pointer text-[12px] font-medium bg-transparent text-[#9CA3AF]">
              Monthly
            </button>
            <button className="px-4 py-1.5 rounded-[999px] border-none cursor-pointer text-[12px] font-semibold bg-[#2F7D57] text-white">
              Annually
            </button>
          </div>
          <button className="bg-transparent border-none cursor-pointer text-[#9CA3AF]">
            <svg width="15" height="15" fill="none" viewBox="0 0 24 24">
              <path d="M7 17L17 7M17 7H7M17 7v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Chart — flex-1 so it fills remaining space */}
      <div className="flex-1 min-h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barCategoryGap="35%">
            <CartesianGrid vertical={false} stroke="#F3F4F6"/>
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#9CA3AF" }}/>
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#9CA3AF" }} tickFormatter={(v) => `${v / 1000}k`} domain={[0, 5000]} ticks={[0, 1000, 2000, 3000, 4000, 5000]}/>
            <Tooltip
              cursor={{ fill: "rgba(0,0,0,0.02)" }}
              contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 8px_24px rgba(0,0,0,0.08)", fontSize: "12px" }}
            />
            <Bar dataKey="value" shape={<CustomBar />} label={<CustomLabel />}>
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.month === "APR" ? "#2F7D57" : "#D1EAD9"}/>
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
