import { producttype } from "@/types/common.type";
import ProductDetails from "../Productdeatails";
import { fetchProducts } from "@/utils/api";

export const dynamic = 'force-dynamic';

async function getproduct(): Promise<producttype[]> {
  try {
    return await fetchProducts();
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

export default async function Product({ params }: { params: { id: string } }) {
  const products: producttype[] = await getproduct();
  let Product: producttype | undefined = products.find((item) => item.id === Number(params.id));
  if (!Product) {
    Product = {
      id: 0,
      src: "no",
      subtitle: "no",
      title: "no",
      price: 0,
      qty: 1,
      discription: ""
    };
  }
  return (
    <>
      <ProductDetails product={Product} />
    </>
  );
}
