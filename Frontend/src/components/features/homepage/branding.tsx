import {Heading,Button} from "../../ui"
export default function Branding(){
   const brands = ["Apple", "Samsung", "Sony", "Bose", "Asus", "MSI", "Dell", "Oppo"];
   return ( <div className="w-full p-7 sm:p-5 bg-white-A700 rounded-[10px]">
                <div className="flex flex-col mb-[11px] gap-[21px]">
                  <div className="flex justify-between gap-5">
                    <div className="flex">
                      <Heading size="3xl" as="h6" className="self-start uppercase">
                        featured brands
                      </Heading>
                    </div>
                    <Button color="blue_gray_50" size="lg" className="min-w-[67px] rounded-[15px]">
                      View All
                    </Button>
                  </div>
                  <div className="grid grid-cols-4 sm:grid-cols-2 gap-4 p-2.5">
                    {brands.map((brand) => (
                      <div 
                        key={brand} 
                        className="flex justify-center items-center py-4 px-2 bg-gray-50 border border-gray-100 rounded-lg text-lg font-bold text-gray-700 hover:bg-gray-100 hover:text-blue-600 transition-all cursor-pointer shadow-sm"
                      >
                        {brand}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
     )
}