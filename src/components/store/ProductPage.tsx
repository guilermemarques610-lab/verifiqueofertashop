


















import { useProductModel } from "./product-detail/product-model";
import { ProductPageView } from "./product-detail/product-view";

export function ProductPage(props: Parameters<typeof useProductModel>[0] = {}) { const model = useProductModel(props); return <ProductPageView model={model} />; }
