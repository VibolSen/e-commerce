"use client"
import { Button, Img, Heading, Text } from "../ui";
import Link from "next/link";
import {producttype} from "@/types/common.type"
import AddToCartButton from "./addtocartbutton";
import {useCart} from "@/context/cartcontext"
import { useRouter } from "next/navigation";
import { FaArrowRight } from "react-icons/fa6";

interface Props {
  items:producttype;
  className?: string;
}

const getProductImageUrl = (src: string, title: string) => {
  if (!src || src.startsWith('/images/') || src.startsWith('images/')) {
    const t = title.toLowerCase();
    if (t.includes('phone') || t.includes('iphone') || t.includes('oppo') || t.includes('realme') || t.includes('samsong')) {
      return 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80'; // phone
    } else if (t.includes('headphone') || t.includes('head phone') || t.includes('audio') || t.includes('earbud')) {
      return 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80'; // headphones
    } else if (t.includes('keybord') || t.includes('keyboard')) {
      return 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&q=80'; // keyboard
    } else if (t.includes('watch')) {
      return 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80'; // watch
    } else if (t.includes('laptop') || t.includes('macbook') || t.includes('computer')) {
      return 'https://images.unsplash.com/photo-1496181130204-755241524eab?w=500&q=80'; // laptop
    } else if (t.includes('pc') || t.includes('desktop') || t.includes('gaming')) {
      return 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=500&q=80'; // PC gaming
    } else if (t.includes('monitor')) {
      return 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80'; // Monitor
    } else if (t.includes('speaker')) {
      return 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=500&q=80'; // Speaker
    } else if (t.includes('printer')) {
      return 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=500&q=80'; // Printer
    } else if (t.includes('projector')) {
      return 'https://images.unsplash.com/photo-1535016120720-40c646be5580?w=500&q=80'; // Projector
    } else if (t.includes('shirt') || t.includes('t-shirt') || t.includes('dress') || t.includes('pant')) {
      return 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500&q=80'; // clothes
    } else if (t.includes('skincare') || t.includes('skin') || t.includes('lip') || t.includes('beauty')) {
      return 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&q=80'; // cosmetics
    }
    return 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=500&q=80'; // generic electronics
  }
  return src;
};

export default function ProductCard({items,...props
}: Props) {
  const router = useRouter();
  const {cartItems,setCartItems } = useCart();

  const handleAddToCart = () => {
    setCartItems([...cartItems,items]);
    router.push("/cart/checkout");
  }

  const imageUrl = getProductImageUrl(items.src, items.title);

  return (
    <div {...props}>
      <Link href ={`/product/${items.id}`}>
        <img src={imageUrl} alt="image_one" className="h-[232px] w-full object-cover rounded" /> 
      </Link>
      <div className="flex flex-col self-stretch items-start pb-3 gap-[13px]">
        <Link href ={`/product/${items.id}`}>
          <div className="flex flex-col items-start mt-2">
            <Text as="p" className="!text-blue_gray-500 !font-manrope">
              {items.subtitle}
            </Text>
            <Heading as="h1" className="!text-gray-900_07">
              {items.title}
            </Heading>
          </div>
          <Heading size="7xl" as="h2" className="!text-gray-900_07 mt-1">
            ${items.price}
          </Heading>
        </Link>
        <div className="flex gap-3 mt-2">
          <AddToCartButton item ={items}></AddToCartButton>
          <Button
            color="gray_900_04"
            shape="round"
            rightIcon={<FaArrowRight className="h-4 w-4 ml-1 text-white" />}
            className="gap-2 sm:px-5 font-manrope font-semibold min-w-[142px] !rounded flex items-center justify-center bg-gray-900 text-white"
            onClick={handleAddToCart}
          >
            Buy Now
          </Button>      
        </div>
      </div>
    </div>
  );
}
