// AddToCartButton.tsx
"use client";

import { useCart } from '@/context/cartcontext';
import {Button} from "../ui"
import { producttype } from "@/types/common.type";
import { FaCartShopping } from "react-icons/fa6";
interface Props {
  item:producttype
}

const AddToCartButton = ({ item }:Props) => {
  const {cartItems,setCartItems } = useCart();

  const handleAddToCart = () => {
    setCartItems([...cartItems,item]);
  };

  return (
   <Button 
          size="7xl" 
          shape="round" 
          className="border-blue_gray-100_01 border border-solid !rounded flex items-center justify-center p-2"
          onClick={handleAddToCart}
          >
            <FaCartShopping className="h-5 w-5 text-teal-900" />
          </Button>
  );
};

export default AddToCartButton;
