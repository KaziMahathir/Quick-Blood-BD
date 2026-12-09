import { z } from "zod";
import { BLOOD_GROUPS } from "@/lib/blood/blood-groups";
import { isBdMobile, normalizeBdMobile } from "@/lib/phone";
import { URGENCY_OPTIONS } from "../types";

export const MAX_UNITS = 10;

export const createBloodRequestSchema = z.object({
  bloodGroup: z.enum(BLOOD_GROUPS, { message: "Choose a blood group." }),
  units: z.coerce.number().int().min(1, "At least 1 bag.").max(MAX_UNITS, `At most ${MAX_UNITS} bags.`),
  hospital: z.string().trim().min(3, "Enter the hospital name.").max(120, "Keep the hospital name under 120 characters."),
  urgency: z.enum(URGENCY_OPTIONS, { message: "Choose when the blood is needed." }),
  phone: z
    .string()
    .trim()
    .refine(isBdMobile, "Enter a Bangladeshi mobile number, e.g. 01712 345 678.")
    .transform(normalizeBdMobile),
  details: z
    .string()
    .trim()
    .max(500, "Keep details under 500 characters.")
    .transform((value) => (value === "" ? null : value)),
});

export type CreateBloodRequestInput = z.infer<typeof createBloodRequestSchema>;
