import { Router } from "express";
import { Product } from "../models/product.model.js";

const publicProductsRouter = Router();

publicProductsRouter.get("/latest", async (_request, response) => {
  const products = await Product.find({ status: "active" })
    .select("name price salePrice saleStartsAt saleEndsAt tags imageUrl createdAt")
    .sort({ createdAt: -1 })
    .limit(6)
    .lean();

  response.status(200).json({
    products: products.map((product) => ({
      ...product,
      tags: product.tags ?? [],
      salePrice: product.salePrice ?? null,
      saleStartsAt: product.saleStartsAt ?? null,
      saleEndsAt: product.saleEndsAt ?? null,
    })),
  });
});

export { publicProductsRouter };
