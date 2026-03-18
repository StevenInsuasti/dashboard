"use client";

const transactions = [
  { name: "Dribbble Design", change: "+18.67%", date: "16 Jun 2025", time: "10:30 PM", status: "Successful", amount: "89,345.23 USD", icon: "D", iconBg: "#F9A8D4", iconColor: "#9D174D" },
  { name: "Google Pay",      change: "+9.34%",  date: "15 Jun 2025", time: "11:45 PM", status: "Successful", amount: "12,345.89 USD", icon: "G", iconBg: "#BFDBFE", iconColor: "#1D4ED8" },
  { name: "Amazon Shopping", change: "+12.23%", date: "14 Jun 2025", time: "10:15 PM", status: "Successful", amount: "32,123.67 USD", icon: "a", iconBg: "#FDE68A", iconColor: "#92400E" },
];

export default function PaymentHistoryTable() {
  return (
    <div className="bg-white rounded-[24px] p-7 shadow-[0_8px_24px_rgba(0,0,0,0.04)]">
      <div className="flex justify-between items-start mb-6">
        <div>
          <p className="font-semibold text-[14px] text-[#1F2937]">Payment History</p>
          <p className="text-[12px] text-[#9CA3AF] mt-1">Recent payments history</p>
        </div>
        <button className="bg-transparent border-none cursor-pointer text-[#9CA3AF]">
          <svg width="15" height="15" fill="none" viewBox="0 0 24 24">
            <path d="M7 17L17 7M17 7H7M17 7v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      <table className="w-full border-collapse">
        <thead>
          <tr>
            {["Name", "Date", "Time", "Status", "Amount"].map((col) => (
              <th key={col} className="text-left text-[11px] text-[#9CA3AF] font-medium pb-3 border-b border-[#F3F4F6] uppercase tracking-wide">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx, i) => (
            <tr key={i} className={i < transactions.length - 1 ? "border-b border-[#F9FAFB]" : ""}>
              <td className="py-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-[13px] shrink-0"
                    style={{ backgroundColor: tx.iconBg, color: tx.iconColor }}
                  >
                    {tx.icon}
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold text-[#1F2937]">{tx.name}</p>
                    <p className="text-[11px] text-[#34D399] mt-0.5">{tx.change}</p>
                  </div>
                </div>
              </td>
              <td className="py-4 text-[13px] text-[#6B7280]">{tx.date}</td>
              <td className="py-4 text-[13px] text-[#6B7280]">{tx.time}</td>
              <td className="py-4">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
                  <span className="text-[13px] text-[#6B7280]">{tx.status}</span>
                </div>
              </td>
              <td className="py-4 text-[13px] text-[#1F2937] font-medium">{tx.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
