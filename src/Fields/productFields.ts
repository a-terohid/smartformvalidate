import { weightFieldSchema } from "./personal/weight";
import { brandFieldSchema } from "./product/brand";
import { categoryFieldSchema } from "./product/category";
import { colorFieldSchema } from "./product/color";
import { deliveryTimeFieldSchema } from "./product/deliveryTime";
import { dimensionsFieldSchema } from "./product/dimensions";
import { expireDateFieldSchema } from "./product/expireDate";
import { manufacturingDateFieldSchema } from "./product/manufacturingDate";
import { maxOrderFieldSchema } from "./product/maxOrder";
import { minOrderFieldSchema } from "./product/minOrder";
import { priceFieldSchema } from "./product/price";
import { productNameFieldSchema } from "./product/productName";
import { productSlugFieldSchema } from "./product/productSlug";
import { quantityFieldSchema } from "./product/quantity";
import { shippingMethodFieldSchema } from "./product/shippingMethod";
import { sizeFieldSchema } from "./product/size";
import { skuFieldSchema } from "./product/sku";
import { stockStatusFieldSchema } from "./product/stockStatus";
import { supplierFieldSchema } from "./product/supplier";
import { warrantyFieldSchema } from "./product/warranty";

export const productFields = { 
    productName: productNameFieldSchema ,
    productSlug: productSlugFieldSchema ,
    sku: skuFieldSchema ,
    quantity: quantityFieldSchema ,
    stockStatus: stockStatusFieldSchema ,
    category: categoryFieldSchema ,
    brand:brandFieldSchema ,
    color: colorFieldSchema ,
    size: sizeFieldSchema,
    weight: weightFieldSchema ,
    dimensions: dimensionsFieldSchema ,
    warranty: warrantyFieldSchema ,
    manufacturingDate: manufacturingDateFieldSchema ,
    expireDate: expireDateFieldSchema ,
    supplier: supplierFieldSchema ,
    price: priceFieldSchema ,
    minOrder: minOrderFieldSchema ,
    maxOrder: maxOrderFieldSchema ,
    shippingMethod: shippingMethodFieldSchema ,
    deliveryTime: deliveryTimeFieldSchema ,
}