import {Text, Heading} from "../../ui"
import { FaArrowRight, FaTrophy } from "react-icons/fa6";
import { HiSparkles } from "react-icons/hi";

export default function Discover(){
    return (
     <div className="grid grid-cols-2 md:grid-cols-1 gap-6 p-5 w-full">
        <div className="flex flex-col justify-between p-8 rounded-2xl bg-gradient-to-br from-indigo-900 via-indigo-800 to-blue-700 text-white min-h-[220px] shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group relative overflow-hidden">
          <div className="absolute right-0 bottom-0 translate-x-4 translate-y-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
            <HiSparkles className="w-48 h-48" />
          </div>
          <div className="flex flex-col gap-2 max-w-[70%]">
            <span className="text-teal-300 font-semibold tracking-wider text-xs uppercase bg-teal-950/40 px-2.5 py-1 rounded-full w-max">
              Smart Living
            </span>
            <Heading size="3xl" as="h3" className="font-bold font-poppins text-white leading-tight">
              Upgrade Your Experience
            </Heading>
            <Text as="p" className="text-indigo-100 text-sm mt-1">
              Save up to 30% on cutting-edge home assistants & entertainment setups.
            </Text>
          </div>
          <button className="flex items-center gap-2 bg-white text-indigo-900 font-bold px-5 py-2.5 rounded-xl text-sm w-max hover:bg-teal-300 hover:text-indigo-950 transition-colors duration-300 mt-4 shadow-md">
            Explore Now <FaArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="flex flex-col justify-between p-8 rounded-2xl bg-gradient-to-br from-purple-900 via-fuchsia-800 to-pink-700 text-white min-h-[220px] shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group relative overflow-hidden">
          <div className="absolute right-0 bottom-0 translate-x-4 translate-y-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
            <FaTrophy className="w-48 h-48" />
          </div>
          <div className="flex flex-col gap-2 max-w-[70%]">
            <span className="text-pink-300 font-semibold tracking-wider text-xs uppercase bg-pink-950/40 px-2.5 py-1 rounded-full w-max">
              Gaming Arena
            </span>
            <Heading size="3xl" as="h3" className="font-bold font-poppins text-white leading-tight">
              Gear Up for Victory
            </Heading>
            <Text as="p" className="text-pink-100 text-sm mt-1">
              Top tier high-refresh monitors, mechanical keys, and pro gaming audio.
            </Text>
          </div>
          <button className="flex items-center gap-2 bg-white text-purple-900 font-bold px-5 py-2.5 rounded-xl text-sm w-max hover:bg-pink-300 hover:text-purple-950 transition-colors duration-300 mt-4 shadow-md">
            Get Deal <FaArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
    </div>
    )
}