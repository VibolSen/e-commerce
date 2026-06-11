"use client"
import React from "react";
import { CloseSVG } from "@/assets//images";
import { Input} from "@/components/ui";
import {useRouter} from "next/navigation";
import { useRetrieveUserQuery } from "@/redux/features/authApiSlice";
import { FaMagnifyingGlass, FaCommentDots, FaBell } from "react-icons/fa6";

interface Props {
  className?: string;
}

export default function SellerTopBar ({ ...props }: Props) {
  const [searchBarValue, setSearchBarValue] = React.useState("");
  const router = useRouter();
  const { data: user } = useRetrieveUserQuery();
  return (
    <header {...props}>
      <div className="flex w-full flex-col bg-slate-200 rounded-lg items-end ">
        <div className="flex self-stretch  p-5">
          <div className="mx-auto flex w-full items-center justify-between gap-5 md:flex-col">
            <h1 className ="text-[28px] text-[#343C6A] font-bold inter decoration-8">
              Overview
            </h1>
            <div className="flex items-center justify-center md:w-full sm:flex-col">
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
              <button className=" bg-indigo-500 text-[#d3fee0] ml-[35px] px-4 py-2 font-bold rounded-lg hover:bg-indigo-600 transition-colors" onClick={() => router.push("/seller/add-product")} >+ Post Product</button>
              <button className="ml-[27px] hover:scale-105 transition-transform">
                <FaCommentDots className="h-6 w-6 text-[#343C6A]" />
              </button>
              <button className="ml-[35px] hover:scale-105 transition-transform">
                <FaBell className="h-6 w-6 text-[#343C6A]" />
              </button>
              {user?.image ? (
                <img
                  src={user.image}
                  width={60}
                  height={60}
                  alt="Profile"
                  className="ml-[49px] h-[60px] w-[60px] rounded-full sm:ml-0 object-cover"
                />
              ) : (
                <div className="ml-[49px] h-[60px] w-[60px] rounded-full bg-indigo-100 border border-indigo-200 flex items-center justify-center font-bold text-indigo-700 text-xl sm:ml-0">
                  {user?.first_name ? user.first_name[0].toUpperCase() : 'U'}
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="h-px  bg-indigo-50_03" />
      </div>
    </header>
  );
}
