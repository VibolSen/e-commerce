"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { NAVLINK } from "@/constants/link";
import { usePathname } from "next/navigation";
import { useAppSelector, useAppDispatch } from '@/redux/hooks';
import { useLogoutMutation } from '@/redux/features/authApiSlice';
import { logout as setLogout } from '@/redux/features/authSlice';
import { useRetrieveUserQuery } from '@/redux/features/authApiSlice';
import { CloseSVG } from "@/assets/images";
import { Heading, Img, Input, Text } from "@/components/ui";
import { FaMagnifyingGlass, FaMapPin, FaBox, FaHeart, FaCartShopping, FaMicrochip } from "react-icons/fa6";

export default function Header() {
  const { data: userData } = useRetrieveUserQuery();
  const dispatch = useAppDispatch();
  const [logout] = useLogoutMutation();
  const { isAuthenticated } = useAppSelector(state => state.auth);
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = () => {
    logout(undefined)
      .unwrap()
      .then(() => {
        dispatch(setLogout());
      });
  };

  const [searchBarValue, setSearchBarValue] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [isSignIn, setIsSignIn] = useState(true); // Track initial sign-in state

  const handleButtonClick = () => {
    if (isAuthenticated) {
       setMenuOpen(!menuOpen);

    } else {
      router.push("/auth-user/login"); // Redirect to login
    }
  };

  const handleSignIn = () => {
    if (isAuthenticated) {
      setIsSignIn(false); // After signing in, change state to show menu
    }
  };

  const getNavIcon = (key?: string) => {
    switch (key) {
      case "package":
        return <FaBox className="h-[20px] w-[20px] text-indigo-500" />;
      case "heart":
        return <FaHeart className="h-[20px] w-[20px] text-red-500" />;
      case "cart":
        return <FaCartShopping className="h-[20px] w-[20px] text-teal-600" />;
      default:
        return null;
    }
  };

  return (
    <header className="flex flex-col items-center justify-center border-2 border-solid border-fuchsia-600 bg-white-A700 rounded-lg h-[100px]">
      <div className="flex md:flex-col items-center w-[99%] md:w-full gap-[43px]">
        <div className="flex items-center gap-[6px]">
          <div className="flex items-center justify-center bg-indigo-600 rounded-lg p-2 text-white h-10 w-10">
            <FaMicrochip className="h-6 w-6" />
          </div>
          <div>
            <h5
              className="!text-transparent font-bold font-poppins text-2xl bg-gradient1 bg-clip-text sm:1xl"
            >
              TECHNESS@
            </h5>
          </div>
        </div>
        <Input
          size="md"
          name="search"
          placeholder={``}
          value={searchBarValue}
          onChange={(e:any) => {
            router.push("/search");
            setSearchBarValue(e.target.value);
          }}
          prefix={<FaMagnifyingGlass className="cursor-pointer text-gray-400 h-5 w-5" />}
          suffix={
            searchBarValue.length > 0 ? (
              <CloseSVG onClick={() => setSearchBarValue("")} height={24} width={24} fillColor="#b0b9beff" />
            ) : null
          }
          className="gap-2 sm:pr-5 !text-blue_gray-900_01 tracking-[-0.08px] border-2 border-sky-500 flex-grow rounded-[15px]"
        />
        <div className="relative">
          <button
            onClick={handleButtonClick}
            // onMouseEnter={() => isAuthenticated && setMenuOpen(true)}
            className="rounded-lg"
          >
            {isAuthenticated ? (
              userData?.image ? (
                <img src={userData.image} className="h-[40px] w-[40px] rounded-full object-cover"/>
              ) : (
                <div className="flex items-center justify-center bg-indigo-100 text-indigo-700 font-bold h-[40px] w-[40px] rounded-full border border-indigo-200">
                  {userData?.first_name ? userData.first_name[0].toUpperCase() : 'U'}
                </div>
              )
            ) : (
              <span className="bg-gray-200 px-4 p-2 font-medium rounded-lg"> Sign In</span>
            )}
          </button>
          {menuOpen && isAuthenticated && (
            <div className="absolute right-0 mt-2 w-48 bg-orange-200 border-gray-300 shadow-lg z-10">
              <Link href="/user-account/personal-information" className="px-4 py-2 "><span className="hover:bg-orange-300">Personal Information</span></Link>
              <button onClick={handleLogout} className="w-full text-left px-4 py-2"><span className="hover:bg-orange-300">Logout</span></button>
            </div>
          )}
        </div>
      </div>
      <div className="w-[100%] border-[1.5px] sm:hidden"></div>
      <div className="flex md:flex-col justify-between items-center w-[97%] sm:hidden md:w-full">
        <div className="flex px-2">
          <div className="flex items-center gap-2">
            <a href="https://www.google.com/maps/search/Cambodia%2Frupp/@11.5677402,104.8886219,17z/data=!3m1!4b1?entry=ttu" target="_blank" className="flex items-center gap-2">
              <FaMapPin className="h-[20px] w-[20px] text-gray-700" />
              <p className="text-gray-700 text-lg">Cambodia</p>
            </a>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-x-0 w-[85%] md:w-full">
          {NAVLINK.map((link) => (
            <Link key={link.key} href={link.href} className="px-2 self-center sm:ml-0 rounded">
              <div className="flex items-center gap-2 sm:ml-0 text-sm">
                {link.iconKey ? getNavIcon(link.iconKey) : null}
                <Heading
                  size="2xl"
                  as="h6"
                  className={
                    pathname === link.href
                      ? "border-b-4 border-indigo-500 font-sans hover:font-serif text-center"
                      : "font-sans hover:font-serif text-center"
                  }
                >
                  {link.label}
                </Heading>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
