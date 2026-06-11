import HeadingBanner from "@/components/layout/bannerHeading";
import {Heading,Img} from "@/components/ui";
import ProductCard from "@/components/features/ProductCard";
import Sliderbanner from "@/components/features/Sliderbanner";
import PopularCategories from "@/components/features/storepage/popularcat";
import Preorder from "@/components/features/storepage/preorder";
import BestExperience from "@/components/features/storepage/bestexp";
import BestExperienceBanner from "@/components/features/storepage/bestexpbanner";
import Categories from "@/components/features/storepage/category";
import Card from "@/components/features/storepage/card";
import { fetchProducts } from "@/utils/api";
import { producttype } from "@/types/common.type";

export const dynamic = 'force-dynamic';

export default async function Store(){
    let productsList: producttype[] = [];
    try {
      productsList = await fetchProducts();
    } catch (error) {
      console.error("Failed to fetch products on store page:", error);
    }

    return (
  <div className="flex flex-col gap-2.5">
              <div className="flex flex-col gap-[15px] pb-3">
                <HeadingBanner title="Popular Categories " link=" view all"></HeadingBanner>
                <PopularCategories/>
                
              </div>
              <div className="flex flex-col gap-5 p-[19px] bg-white-A700 rounded-[10px]">
                <div className="flex p-[9px]">
                  <Heading size="3xl" as="h6" className="self-start uppercase">
                    top cell phones & tablets
                  </Heading>
                </div>
                <div className="flex flex-row justify-center space-evenly w-[100%] md:w-full gap-2.5 md:p-5">
                   
                   <div className="static h-[310px] w-[35%] rounded-[10px] md:h-auto md:w-full">
                    <div className="h-[310px] w-full bg-gradient-to-br from-indigo-600 to-purple-800 rounded-[10px] p-6 flex flex-col justify-between text-white shadow-md relative overflow-hidden group">
                      <div className="absolute right-0 top-0 w-24 h-24 bg-white/5 rounded-full -mt-8 -mr-8" />
                      <div className="flex flex-col gap-2">
                        <span className="text-teal-300 font-bold uppercase text-xs tracking-wider">New Arrival</span>
                        <h3 className="text-2xl font-extrabold leading-tight">Super iPhone Deals</h3>
                        <p className="text-white/80 text-sm mt-1">Get the latest models with exclusive store warranties</p>
                      </div>
                      <button className="bg-white text-indigo-950 font-bold px-4 py-2 rounded-lg text-xs w-max hover:bg-teal-300 transition-colors shadow">
                        Shop iPhone
                      </button>
                    </div>
                  </div>
                   <div className="items-center h-[310px] w-[65%] md:w-full md:ml-0 ">
                     <Sliderbanner/>
                    </div>
                  
                </div>
              </div>
               <Preorder></Preorder>
              <div className="justify-center gap-[3px] grid-cols-[repeat(auto-fill,_minmax(250px_,_1fr))] grid">
                 {
                  productsList.map((item)=>(
                    <ProductCard key={item.id} {...item} items={item}  className="flex flex-col justify-center w-full p-5 bg-gray-100_03 rounded-[10px]" />
                  ))
                }
              </div>
              <BestExperienceBanner/>

              <BestExperience></BestExperience>

              <div className="flex items-center gap-[15px] md:flex-col">
                <Categories></Categories>
                <Card products={productsList}></Card>
              </div>
         </div>
       

    )
}