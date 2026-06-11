import {Text} from "../../ui"
import { HiSparkles } from "react-icons/hi"

export default function Membership(){
    return (
        <div className="flex md:flex-col items-center justify-center h-[107px] md:h-auto gap-4 p-6 bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800 rounded-[15px] shadow-md">
              <Text size="3xl" as="p" className="!text-white-A700 text-center font-bold font-poppins">
                Members Get
              </Text>
              <HiSparkles className="h-6 w-6 text-yellow-400 fill-yellow-400 animate-pulse" />
              <Text size="3xl" as="p" className="!text-yellow-400 uppercase text-center font-extrabold tracking-wider">
                FREE SHIPPING*
              </Text>
              <Text size="3xl" as="p" className="!text-white-A700 text-center text-sm opacity-90">
                with no order minimum! *Restrictions apply
              </Text>
            </div>
    )
}