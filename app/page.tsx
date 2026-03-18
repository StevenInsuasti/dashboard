"use client";

import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import Header from "@/components/Header";
import PaymentGoalCard from "@/components/PaymentGoalCard";
import EngagementRateCard from "@/components/EngagementRateCard";
import TotalBalanceCard from "@/components/TotalBalanceCard";
import AmountCreditCard from "@/components/AmountCreditCard";
import PaymentHistoryTable from "@/components/PaymentHistoryTable";

export default function Dashboard() {
  return (
    <div className="flex flex-col min-h-screen w-screen bg-[#F6F7F9] box-border">

      {/* Top bar — pill shape with margin */}
      <div className="px-6 pt-4">
        <Navbar />
      </div>

      {/* Body: sidebar + main */}
      <div className="flex flex-1 gap-5 px-6 pb-6 pt-5">
        <Sidebar />

        <div className="flex flex-col flex-1 min-w-0 gap-5">
          <Header />

          {/*
            Grid layout (matches reference image):
            Col 1: PaymentGoal (row 1 only)
            Col 2: EngagementRate (row 1 only)
            Col 3: TotalBalance + AmountCredit (rows 1+2, spans full height)
            Row 2: PaymentHistory spans col 1+2
          */}
          <div
            className="grid"
            style={{
              gridTemplateColumns: "minmax(240px, 1fr) minmax(280px, 1.6fr) minmax(230px, 0.85fr)",
              gridTemplateRows: "auto auto",
              gap: "20px",
              alignItems: "start",
            }}
          >
            {/* Col 1, Row 1: Payment Goal */}
            <div style={{ gridColumn: "1", gridRow: "1" }}>
              <PaymentGoalCard />
            </div>

            {/* Col 2, Row 1: Engagement Rate */}
            <div style={{ gridColumn: "2", gridRow: "1", alignSelf: "stretch" }} className="flex flex-col">
              <EngagementRateCard />
            </div>

            {/* Col 3, Rows 1+2: right column */}
            <div className="flex flex-col gap-5" style={{ gridColumn: "3", gridRow: "1 / 3" }}>
              <TotalBalanceCard />
              <AmountCreditCard />
            </div>

            {/* Col 1+2, Row 2: Payment History — spans both left columns */}
            <div style={{ gridColumn: "1 / 3", gridRow: "2" }}>
              <PaymentHistoryTable />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
