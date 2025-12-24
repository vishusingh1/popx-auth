// // src/layouts/MobileLayout.tsx
// import type { ReactNode } from "react";
// import BottomNav from "../components/BottomNav";

// type Props = {
//   children: ReactNode;
//   step: number;
// };

// export default function MobileLayout({ children, step }: Props) {
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-[#F7F8F9]">
//       <div className="w-[375px] min-h-[720px] flex flex-col items-center justify-between py-6">
        
//         {/* MAIN CARD */}
//         <div className="w-full bg-white rounded-[24px] shadow-md px-6 py-8">
//           {children}
//         </div>

//         {/* BOTTOM NAV (OUTSIDE CARD) */}
//         <BottomNav step={step} />
//       </div>
//      </div>
//   );
// }
