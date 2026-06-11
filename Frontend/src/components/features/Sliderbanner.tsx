"use client"
import {useRouter} from "next/navigation";
import React from "react";
import {Img,Heading,Button} from "../ui"
import {Slider } from "./slider";
import { FaHeadphones } from "react-icons/fa6";
import AliceCarousel, { EventObject } from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
export default function NotFound(){
      const [sliderState, setSliderState] = React.useState(0);
      const sliderRef = React.useRef<AliceCarousel>(null);
      const router = useRouter();
    return (
     
              <Slider
                autoPlay
                autoPlayInterval={2000}
                responsive={{ "0": { items: 1 }, "550": { items: 1 }, "1050": { items: 1 } }}
                disableDotsControls
                activeIndex={sliderState}
                onSlideChanged={(e: EventObject) => {
                  setSliderState(e?.item);
                }}
                ref={sliderRef}
                items={[...Array(3)].map((_, idx) => (
                  < React.Fragment key={idx}>
                    <div className="mx-2.5 flex w-full flex-col items-center justify-center h-[310px] bg-gradient-to-r from-violet-800 via-indigo-900 to-slate-900 relative overflow-hidden md:gap-[1px] md:p-10 sm:gap-[1px] rounded-[15px] p-8">
                      <div className="absolute right-12 top-1/2 -translate-y-1/2 opacity-20">
                        <FaHeadphones className="w-44 h-44 text-violet-400 animate-bounce" style={{ animationDuration: '6s' }} />
                      </div>
                      <div className="self-start flex w-[90%] gap-[20px] flex-col md:w-full z-10">
                        <Heading size="2xl" as="h2" className="tracking-[-0.11px] !text-white leading-tight">
                          Noise Cancelling Headphone<br/>
                          Boso Over-Ear Headphone<br/>
                          Wifi, Voice Assistant,<br/>
                          Low latency game mode     <br/>  
                        </Heading>
                        <Button className="self-start rounded-[10px] !font-bold bg-white text-indigo-950 hover:bg-teal-300 transition-colors" onClick={()=>router.push("/store")}>
                          Buy Now
                        </Button>
                      </div>
                    </div>
                  </React.Fragment>
                ))}
              />
     
       
    )
}