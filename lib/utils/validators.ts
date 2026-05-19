import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const registerSchema = z.object({
  full_name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  phone: z
    .string()
    .min(10, "Please enter a valid phone number")
    .optional(),
  role: z.enum(["buyer", "vendor", "creator"]).default("buyer"),
});

export const productSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().optional(),
  price: z.number().positive("Price must be greater than 0"),
  compare_at_price: z.number().positive().optional(),
  category: z.string().optional(),
  subcategory: z.string().optional(),
  gender: z.enum(["men", "women", "unisex", "kids"]).optional(),
  sizes: z.array(z.string()).optional(),
  colors: z.array(z.string()).optional(),
  images: z.array(z.string()).min(1, "At least one image is required"),
  inventory_count: z.number().int().min(0).default(1),
});

export const shippingAddressSchema = z.object({
  street: z.string().min(5, "Please enter a valid street address"),
  city: z.string().min(2, "Please enter a valid city"),
  state: z.string().min(2, "Please enter a valid state"),
  phone: z.string().min(10, "Please enter a valid phone number"),
});

export const orderSchema = z.object({
  items: z
    .array(
      z.object({
        product_id: z.string().uuid(),
        quantity: z.number().int().positive(),
        creator_id: z.string().uuid().optional(),
      })
    )
    .min(1, "Cart cannot be empty"),
  shipping_address: shippingAddressSchema,
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type ProductInput = z.infer<typeof productSchema>;
export type OrderInput = z.infer<typeof orderSchema>;
