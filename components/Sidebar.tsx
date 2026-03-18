"use client";

const group1 = [
  { label: "Reports", svg: <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="9" rx="1.5" stroke="#B0B7C3" strokeWidth="1.5"/><rect x="14" y="8" width="7" height="13" rx="1.5" stroke="#B0B7C3" strokeWidth="1.5"/><rect x="3" y="15" width="7" height="6" rx="1.5" stroke="#B0B7C3" strokeWidth="1.5"/></svg> },
  { label: "Wallet", svg: <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M4 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z" stroke="#B0B7C3" strokeWidth="1.5"/><path d="M16 3l-4 4-4-4" stroke="#B0B7C3" strokeWidth="1.5" strokeLinecap="round"/><circle cx="16" cy="13" r="1.2" fill="#B0B7C3"/></svg> },
  { label: "Sliders", svg: <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2" stroke="#B0B7C3" strokeWidth="1.5"/><path d="M8 9h8M8 12h5M8 15h3" stroke="#B0B7C3" strokeWidth="1.5" strokeLinecap="round"/></svg> },
];

const group2 = [
  { label: "Cards", svg: <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2" stroke="#B0B7C3" strokeWidth="1.5"/><path d="M2 9h20" stroke="#B0B7C3" strokeWidth="1.5"/><rect x="5" y="13" width="4" height="2" rx="0.5" fill="#B0B7C3"/></svg> },
  { label: "Mail", svg: <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2" stroke="#B0B7C3" strokeWidth="1.5"/><path d="M2 7l10 7 10-7" stroke="#B0B7C3" strokeWidth="1.5" strokeLinecap="round"/></svg> },
  { label: "Close", svg: <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" stroke="#B0B7C3" strokeWidth="1.5"/><path d="M9 9l6 6M15 9l-6 6" stroke="#B0B7C3" strokeWidth="1.5" strokeLinecap="round"/></svg> },
];

const group3 = [
  { label: "Settings", svg: <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" stroke="#B0B7C3" strokeWidth="1.5"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" stroke="#B0B7C3" strokeWidth="1.5"/></svg> },
  { label: "Logout", svg: <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" stroke="#B0B7C3" strokeWidth="1.5" strokeLinecap="round"/><polyline points="16 17 21 12 16 7" stroke="#B0B7C3" strokeWidth="1.5" strokeLinecap="round"/><line x1="21" y1="12" x2="9" y2="12" stroke="#B0B7C3" strokeWidth="1.5" strokeLinecap="round"/></svg> },
];

function CapsuleGroup({ icons }: { icons: typeof group1 }) {
  return (
    <div className="bg-white rounded-[28px] shadow-[0_4px_16px_rgba(0,0,0,0.05)] flex flex-col items-center py-3 px-2 gap-0.5">
      {icons.map((icon) => (
        <button
          key={icon.label}
          title={icon.label}
          className="w-11 h-11 flex items-center justify-center rounded-xl bg-transparent border-none cursor-pointer hover:bg-[#F6F7F9] transition-colors"
        >
          {icon.svg}
        </button>
      ))}
    </div>
  );
}

export default function Sidebar() {
  return (
    <aside className="flex flex-col items-center gap-5 py-1">
      {/* Green home button */}
      <button
        title="Dashboard"
        className="w-14 h-14 rounded-[18px] bg-[#2F7D57] shadow-[0_6px_18px_rgba(47,125,87,0.28)] flex items-center justify-center border-none cursor-pointer shrink-0"
      >
        <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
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
      </button>

      <CapsuleGroup icons={group1} />
      <CapsuleGroup icons={group2} />

      <div className="flex-1" />

      <CapsuleGroup icons={group3} />
    </aside>
  );
}
