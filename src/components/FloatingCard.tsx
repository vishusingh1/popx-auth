import type { ReactNode } from "react";

export default function FloatingCard({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="mx-4 mt-8 bg-white rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.08)] p-6">
      {children}
    </div>
  );
}
