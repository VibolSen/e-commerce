import { Text } from "../../ui";
import { FaCreditCard } from "react-icons/fa6";

export default function Bankcard(){
    return (
           <div className="grid grid-cols-2 md:grid-cols-1 gap-5 w-full pl-[5px]">
                  <div className="flex flex-col justify-between p-6 h-[180px] rounded-[15px] bg-gradient-to-tr from-amber-600 via-orange-500 to-red-500 text-white shadow-md hover:shadow-lg transition-shadow relative overflow-hidden group">
                    <div className="absolute right-4 bottom-4 w-32 h-32 bg-white/5 rounded-full -mr-8 -mb-8 group-hover:scale-110 transition-transform duration-500" />
                    <div className="flex justify-between items-start">
                      <div className="flex flex-col">
                        <span className="text-white/80 uppercase text-[10px] tracking-widest font-semibold">Mastercard Special</span>
                        <h4 className="text-xl font-bold font-poppins mt-1">0% Installments</h4>
                      </div>
                      <FaCreditCard className="w-8 h-8 text-white/95" />
                    </div>
                    <div className="flex items-end justify-between z-10">
                      <div className="flex flex-col">
                        <span className="text-white/95 font-semibold text-sm">Up to 12 Months Plans</span>
                        <span className="text-white/70 text-xs">For all eligible tech items</span>
                      </div>
                      <div className="h-6 w-10 bg-yellow-400/80 rounded-md border border-white/20 flex items-center justify-center text-[9px] font-black text-amber-950">CHIP</div>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between p-6 h-[180px] rounded-[15px] bg-gradient-to-tr from-blue-700 via-indigo-600 to-cyan-500 text-white shadow-md hover:shadow-lg transition-shadow relative overflow-hidden group">
                    <div className="absolute right-4 bottom-4 w-32 h-32 bg-white/5 rounded-full -mr-8 -mb-8 group-hover:scale-110 transition-transform duration-500" />
                    <div className="flex justify-between items-start">
                      <div className="flex flex-col">
                        <span className="text-white/80 uppercase text-[10px] tracking-widest font-semibold">VISA Cashback</span>
                        <h4 className="text-xl font-bold font-poppins mt-1">10% Instant Refund</h4>
                      </div>
                      <FaCreditCard className="w-8 h-8 text-white/95" />
                    </div>
                    <div className="flex items-end justify-between z-10">
                      <div className="flex flex-col">
                        <span className="text-white/95 font-semibold text-sm">On Orders Over $500</span>
                        <span className="text-white/70 text-xs">Automatically applied at checkout</span>
                      </div>
                      <div className="h-6 w-10 bg-yellow-400/80 rounded-md border border-white/20 flex items-center justify-center text-[9px] font-black text-amber-950">CHIP</div>
                    </div>
                  </div>
                </div>
    )
}