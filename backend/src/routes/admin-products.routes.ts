import { Router } from "express";
import { z } from "zod";
import { imageUpload } from "../middleware/image-upload.js";
import { requireAdmin } from "../middleware/admin-auth.js";
import { Product } from "../models/product.model.js";
import { deleteImage, uploadImage } from "../services/cloudinary-image.service.js";

const adminProductsRouter = Router();

const productSchema = z.object({
  name: z.string().trim().min(2).max(120),
  description: z.string().trim().min(5).max(3000),
  category: z.string().trim().min(2).max(60),
  price: z.coerce.number().finite().positive(),
  stock: z.coerce.number().int().nonnegative(),
});

adminProductsRouter.use(requireAdmin);

adminProductsRouter.get("/", async (_request, response) => {
  const products = await Product.find().sort({ createdAt: -1 }).lean();
  response.status(200).json({ products });
});

adminProductsRouter.post(
  "/",
  imageUpload.single("image"),
  async (request, response) => {
    const parsed = productSchema.safeParse(request.body);
    if (!parsed.success) {
      response.status(400).json({ message: "Check the product details and try again" });
      return;
    }

    if (!request.file) {
      response.status(400).json({ message: "Choose a product image to upload" });
      return;
    }

    const uploaded = await uploadImage(request.file.buffer, "product");

    try {
      const product = await Product.create({
        ...parsed.data,
        imageUrl: uploaded.url,
        imagePublicId: uploaded.publicId,
      });

      response.status(201).json({ product });
    } catch (error) {
      try {
        await deleteImage(uploaded.publicId);
      } catch (cleanupError) {
        console.error("Failed to clean up an unused product image:", cleanupError);
      }

      throw error;
    }
  },
);

export { adminProductsRouter };
