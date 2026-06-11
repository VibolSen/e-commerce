"use client"
import {useState} from "react";
import { CloseSVG } from "@/assets/images";
import { Heading, SelectBox, Input } from "@/components/ui";
import { FaBullhorn, FaMagnifyingGlass, FaBell, FaGlobe, FaChevronDown } from "react-icons/fa6";

const dropDownOptions = [
  { label: "Option1", value: "option1" },
  { label: "Option2", value: "option2" },
  { label: "Option3", value: "option3" },
];
interface Props {
  className?: string;
}

export default function AdminTopbar({ ...props }: Props) {
  const [searchBarValue, setSearchBarValue] = useState("");

  return (
    <header {...props}>
      <div className="flex w-full items-center justify-between gap-5  p-[13px] md:flex-col">
        <div className="ml-[17px] flex w-[38%] items-center justify-center gap-6 md:ml-0 md:w-full sm:flex-col">
          <FaBullhorn className="h-[25px] w-[24px] text-indigo-400 sm:w-full" />
          <Input
                name="Group 8"
                placeholder={`Search for something`}
                value={searchBarValue}
                onChange={(e: string) => setSearchBarValue(e)}
                prefix={
                  <FaMagnifyingGlass className="h-[20px] w-[20px] text-indigo-300 cursor-pointer" />
                }
                suffix={
                  searchBarValue?.length > 0 ? (
                    <CloseSVG onClick={() => setSearchBarValue("")} fillColor="#718ebfff" />
                  ) : null
                }
                className="gap-[15px] text-indigo-200_01 sm:px-5"
              />
        </div>
        <div className="mr-[17px] flex w-[33%] items-center justify-center md:mr-0 md:w-full sm:flex-col">
          <div className="relative mt-[5px] h-[31px] w-[10%] self-start sm:w-full flex items-center justify-center">
            <FaBell className="h-[25px] w-[24px] text-indigo-400" />
            <div className="absolute right-[-4px] top-[-4px] h-[18px] w-[18px] rounded-[9px] bg-red-A200_1a_02 p-px">
              <div className="absolute bottom-0 left-0 right-0 top-0 m-auto h-[16px] w-[16px] rounded-lg bg-red-A200_03" />
              <Heading
                size="xs"
                as="p"
                className="absolute bottom-0 left-0 right-0 top-0 m-auto h-max w-max !font-bold text-white text-[10px] flex items-center justify-center"
              >
                6
              </Heading>
            </div>
          </div>
          <div className="ml-[25px] flex rounded-[5px] bg-blue_gray-100_15 sm:ml-0 p-1 items-center justify-center">
            <FaGlobe className="h-[24px] w-[24px] text-indigo-400" />
          </div>
          <SelectBox
            shape="square"
            indicator={<FaChevronDown className="h-[12px] w-[12px] text-indigo-300" />}
            name="language"
            placeholder={`English`}
            options={dropDownOptions}
            className="mb-[9px] ml-4 w-[22%] gap-px self-end font-nunitosans font-semibold text-blue_gray-50_13 sm:ml-0 sm:w-full"
          />
          <div className="ml-[26px] flex items-center sm:ml-0">
            <div className="h-[44px] w-[44px] rounded-full bg-indigo-600 border border-indigo-700 flex items-center justify-center text-white font-bold">
              MR
            </div>
            <div className="ml-5 flex flex-col items-start">
              <Heading as="p" className='text-blue_gray-900_03 font-bold'>Moni Roy</Heading>
              <Heading size="xs" as="p" className='text-blue_gray-400_07'>
                Admin
              </Heading>
            </div>
            <div className="ml-[26px] flex flex-col items-center justify-center rounded-[9px] border border-solid border-blue_gray-100_16 p-1.5 cursor-pointer hover:bg-slate-50">
              <FaChevronDown className="h-4 w-4 text-indigo-400" />
            </div>
          </div>
        </div>
      </div>
      <div className="h-px bg-[#8BA3CB] "/>
    </header>
  );
}
