
import { z } from "zod";

const objectIdSchema = z
  .string()
  .regex(/^[0-9a-fA-F]{24}$/, "Invalid room ID");

const roomBodySchema = z.object({
  name: z.string().trim().min(2).max(100),
  slug: z.string().trim().min(2).max(120)
    .regex(/^[a-z0-9-]+$/),
  category: z.enum(["standard", "premium", "luxury"]),
  description: z.string().trim().max(2000).optional(),
  listedInventoryCount: z.number().int().min(0),
  guestReadyCount: z.number().int().min(0).nullable().optional(),
  vacantCount: z.number().int().min(0).nullable().optional(),
  areaSqFt: z.number().positive(),
  amenities: z.array(z.string().trim()).optional(),
  airConditioningOptions: z.array(
    z.enum(["AC", "Non-AC"])
  ).optional(),
  pricePerNight: z.number().min(0).nullable().optional(),
  weekdayPrice: z.number().min(0).nullable().optional(),
  weekendPrice: z.number().min(0).nullable().optional(),
  maxGuests: z.number().int().min(1).nullable().optional(),
  bedConfiguration: z.string().trim().optional(),
  images: z.array(z.string().trim()).optional(),
  inventoryVerified: z.boolean().optional(),
  status: z.enum([
    "operational",
    "in-progress",
    "planned",
    "not-available",
  ]).optional(),
  isActive: z.boolean().optional(),
  sortOrder: z.number().int().min(0).optional(),
}).strict();

export const createRoomSchema = z.object({
  body: roomBodySchema,
  params: z.object({}),
  query: z.object({}),
});

export const updateRoomSchema = z.object({
  body: roomBodySchema.partial().refine(
    (data) => Object.keys(data).length > 0,
    "At least one field is required"
  ),
  params: z.object({
    id: objectIdSchema,
  }),
  query: z.object({}),
});

export const roomIdSchema = z.object({
  body: z.object({}),
  params: z.object({
    id: objectIdSchema,
  }),
  query: z.object({}),
});

export const updateRoomAvailabilitySchema = z.object({
  body: z.object({
    vacantCount: z.number().int().min(0),
  }).strict(),
  params: z.object({
    id: objectIdSchema,
  }),
  query: z.object({}),
});
