import {Text} from "../../ui"
import { FaCircleCheck } from "react-icons/fa6";

export default function BestExperience(){
    return (
         <div className="flex md:flex-col items-center justify-evenly gap-[38px] p-5 bg-orange-A200 rounded-[10px] w-full">
                 <div className="flex items-center mt-[7px] gap-[11px] py-[7px]">
                   <FaCircleCheck className="h-5 w-5 text-white flex-shrink-0" />
                   <Text size="md" as="p" className="self-start !text-white-A700 uppercase font-semibold">
                     free shipping over $199
                   </Text>
                 </div>
                 <div className="flex items-center gap-[11px] py-2">
                   <FaCircleCheck className="h-5 w-5 text-white flex-shrink-0" />
                   <Text size="md" as="p" className="self-start !text-white-A700 uppercase font-semibold">
                     30 days money back
                   </Text>
                 </div>
                 <div className="flex items-center gap-[11px] py-[7px]">
                   <FaCircleCheck className="h-5 w-5 text-white flex-shrink-0" />
                   <Text size="md" as="p" className="self-start !text-white-A700 uppercase font-semibold">
                     100% secure payment
                   </Text>
                 </div>
                 <div className="flex items-center gap-3 py-1.5">
                   <FaCircleCheck className="h-5 w-5 text-white flex-shrink-0" />
                   <Text size="md" as="p" className="self-start !text-white-A700 uppercase font-semibold">
                     free product return
                   </Text>
                 </div>
                 <div className="flex items-center gap-[11px] py-2">
                   <FaCircleCheck className="h-5 w-5 text-white flex-shrink-0" />
                   <Text size="md" as="p" className="!text-white-A700 uppercase font-semibold">
                     24/7 online & offline support
                   </Text>
                 </div>
               </div>
    )
}