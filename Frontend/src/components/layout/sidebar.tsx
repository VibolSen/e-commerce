"use client"
import {useState} from "react";
import Link from "next/link";
import { MenuItem, Menu, Sidebar } from "react-pro-sidebar";
import {
  FaGaugeHigh,
  FaClipboardList,
  FaBox,
  FaBorderAll,
  FaUsers,
  FaFileLines,
  FaSliders,
  FaInbox,
  FaHeadset,
  FaAward,
  FaEnvelope,
  FaUserShield,
  FaMicrochip
} from "react-icons/fa6";

export default function SideBar({menu}:{menu:{href:string;label:string;iconKey:string}[]}){
     const [collapsed] = useState(false);

     const getSidebarIcon = (key: string) => {
       switch (key) {
         case "dashboard":
           return <FaGaugeHigh className="h-[22px] w-[22px]" />;
         case "orders":
           return <FaClipboardList className="h-[22px] w-[22px]" />;
         case "product":
           return <FaBox className="h-[22px] w-[22px]" />;
         case "categories":
           return <FaBorderAll className="h-[22px] w-[22px]" />;
         case "customers":
           return <FaUsers className="h-[22px] w-[22px]" />;
         case "draft":
           return <FaFileLines className="h-[22px] w-[22px]" />;
         case "settings":
           return <FaSliders className="h-[22px] w-[22px]" />;
         case "inbox":
           return <FaInbox className="h-[22px] w-[22px]" />;
         case "customer-service":
           return <FaHeadset className="h-[22px] w-[22px]" />;
         case "membership":
           return <FaAward className="h-[22px] w-[22px]" />;
         case "contact":
           return <FaEnvelope className="h-[22px] w-[22px]" />;
         case "team":
           return <FaUserShield className="h-[22px] w-[22px]" />;
         default:
           return <FaGaugeHigh className="h-[22px] w-[22px]" />;
       }
     };

    return (
        <>
        <Sidebar
          width="252px !important"
          collapsedWidth="80px !important"
          collapsed={collapsed}
          className="flex h-screen flex-col overflow-auto py-[30px]"
        >
          <div className="flex items-center gap-2 mb-[25px] mt-1 px-4">
            <div className="flex items-center justify-center bg-indigo-600 rounded-lg p-2 text-white h-9 w-9">
              <FaMicrochip className="h-5 w-5" />
            </div>
            <span className="font-bold text-xl bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              TECHNESS
            </span>
          </div>
          <Menu
            menuItemStyles={{
              button: {
                padding: "5px",
                gap: "23px",
                color: "#b1b1b1",
                fontWeight: 500,
                fontSize: "18px",
                [`&:hover, &.ps-active`]: { color: "#2d60ff" },
              },
            }}
            rootStyles={{ ["&>ul"]: { gap: "15px" } }}
            className=" flex w-full flex-col items-center self-stretch"
          >
            {menu.map((item)=>(
              <MenuItem
                key={item.href}
                icon={getSidebarIcon(item.iconKey)}
                component={<Link href={item.href} />}
              >
                {item.label}
              </MenuItem>
            ))}
          </Menu>
          
        </Sidebar>
        </>
    )
} 