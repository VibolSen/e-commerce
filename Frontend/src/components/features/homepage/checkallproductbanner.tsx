import {Img,Heading,Text} from "../../ui"
import { FaVolumeHigh, FaCamera, FaHeadphones, FaMicrophone } from "react-icons/fa6";

export default function CheckallProduct(){
    return(
        <div className="flex flex-col justify-center w-full gap-[30px] p-7 sm:p-5 bg-gray-100_03 rounded-[10px]">
                  <div className="flex justify-between items-center gap-5">
                    <div className="flex">
                      <Heading size="3xl" as="h6" className="uppercase">
                        Audios & Cameras
                      </Heading>
                    </div>
                    <div className="flex self-end py-px">
                      <Text size="md" as="p" className="self-start capitalize text-right">
                        View All{" "}
                      </Text>
                    </div>
                  </div>
                  <div className="rounded-[10px]">
                    <div className="flex items-start h-[190px] md:h-auto p-[30px] sm:p-5 bg-gradient-to-r from-teal-950 via-slate-900 to-indigo-950 rounded-[10px] relative overflow-hidden shadow-inner">
                      <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-20 hover:scale-105 hover:opacity-30 transition-all duration-500">
                        <FaVolumeHigh className="w-28 h-28 text-teal-400" />
                      </div>
                      <Heading as="p" className="w-[22%] mt-[3px] mb-[59px] !text-white-A700 leading-[22px] z-10">
                        <>
                          Best
                          <br />
                          Speaker
                          <br />
                          2023
                        </>
                      </Heading>
                    </div>
                  </div>
                  <div className="border-gray-500_54 border-t border-solid">
                    <div className="justify-center mt-[30px] gap-[79px] grid-cols-[repeat(auto-fill,_minmax(120px_,_1fr))] grid">
                      <div className="flex flex-col items-center w-full gap-1.5">
                        <div className="flex items-center justify-center h-[120px] w-[120px] rounded-full bg-gradient-to-tr from-teal-500 to-emerald-400 text-white shadow-md hover:scale-105 transition-transform duration-300">
                          <FaVolumeHigh className="h-12 w-12" />
                        </div>
                        <div className="flex">
                          <Heading as="p" className="self-end capitalize text-center">
                            Speaker
                          </Heading>
                        </div>
                        <div className="flex py-px">
                          <Text size="s" as="p" className="self-start text-center">
                            12 Items
                          </Text>
                        </div>
                      </div>
                      <div className="flex flex-col items-center w-full gap-1.5">
                        <div className="flex items-center justify-center h-[120px] w-[120px] rounded-full bg-gradient-to-tr from-indigo-600 to-purple-500 text-white shadow-md hover:scale-105 transition-transform duration-300">
                          <FaCamera className="h-12 w-12" />
                        </div>
                        <div className="flex">
                          <Heading as="p" className="capitalize text-center">
                            DSLR Camera
                          </Heading>
                        </div>
                        <div className="flex py-px">
                          <Text size="s" as="p" className="self-start text-center">
                            9 Items
                          </Text>
                        </div>
                      </div>
                      <div className="flex flex-col items-center w-full gap-1.5">
                        <div className="flex items-center justify-center h-[120px] w-[120px] rounded-full bg-gradient-to-tr from-pink-500 to-rose-400 text-white shadow-md hover:scale-105 transition-transform duration-300">
                          <FaHeadphones className="h-12 w-12" />
                        </div>
                        <div className="flex">
                          <Heading as="p" className="capitalize text-center">
                            Earbuds
                          </Heading>
                        </div>
                        <div className="flex py-px">
                          <Text size="s" as="p" className="self-start text-center">
                            5 Items
                          </Text>
                        </div>
                      </div>
                      <div className="flex flex-col items-center w-full gap-1.5">
                        <div className="flex items-center justify-center h-[120px] w-[120px] rounded-full bg-gradient-to-tr from-blue-600 to-cyan-500 text-white shadow-md hover:scale-105 transition-transform duration-300">
                          <FaMicrophone className="h-12 w-12" />
                        </div>
                        <div className="flex">
                          <Heading as="p" className="self-end capitalize text-center">
                            Microphone
                          </Heading>
                        </div>
                        <div className="flex py-px">
                          <Text size="s" as="p" className="self-start text-center">
                            12 Items
                          </Text>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
    )
}