import {Heading} from "../../ui"
import { FaGamepad, FaDumbbell, FaUtensils, FaRobot, FaMobileScreenButton, FaBriefcase, FaCamera, FaLaptop, FaTv, FaHeadphones } from "react-icons/fa6";

const CATEGORIES = [
  { label: "Gaming", icon: FaGamepad, color: "text-indigo-600" },
  { label: "Sport Equip", icon: FaDumbbell, color: "text-orange-600" },
  { label: "Kitchen", icon: FaUtensils, color: "text-amber-600" },
  { label: "Robot Cleaner", icon: FaRobot, color: "text-teal-600" },
  { label: "Mobiles", icon: FaMobileScreenButton, color: "text-blue-600" },
  { label: "Office", icon: FaBriefcase, color: "text-purple-600" },
  { label: "Cameras", icon: FaCamera, color: "text-pink-600" },
  { label: "Computers", icon: FaLaptop, color: "text-cyan-600" },
  { label: "Televisions", icon: FaTv, color: "text-red-600" },
  { label: "Audios", icon: FaHeadphones, color: "text-emerald-600" },
];

export default function PopularCategories(){
    return (
      <div className="flex gap-[11px] rounded-[10px] bg-gray-100_03 py-5 px-3 md:flex-col sm:hidden w-full overflow-x-auto justify-evenly">
        {CATEGORIES.map((cat, idx) => {
          const Icon = cat.icon;
          return (
            <div key={idx} className="flex w-full flex-col items-center gap-3.5 md:p-2 min-w-[85px] group">
              <div className="flex flex-col items-center justify-center h-[90px] w-[90px] rounded-full bg-white shadow-sm border border-slate-100 hover:scale-105 hover:shadow-md transition-all duration-300 cursor-pointer">
                <Icon className={`h-10 w-10 ${cat.color} group-hover:rotate-6 transition-transform`} />
              </div>
              <Heading size="s" as="h3" className="text-center !text-black-900_02 text-xs font-semibold whitespace-nowrap">
                {cat.label}
              </Heading>
            </div>
          );
        })}
      </div>
    )
}