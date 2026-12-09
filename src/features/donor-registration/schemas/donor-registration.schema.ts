import { z } from "zod";
import { BLOOD_GROUPS } from "@/lib/blood/blood-groups";
import { isDistrict } from "@/lib/geo/bangladesh";
import { isBdMobile, normalizeBdMobile } from "@/lib/phone";

export const donorRegistrationSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(80, "Keep your name under 80 characters."),
  phone: z
    .string()
    .trim()
    .refine(isBdMobile, "Enter a Bangladeshi mobile number, e.g. 01712 345 678.")
    .transform(normalizeBdMobile),
  bloodGroup: z.enum(BLOOD_GROUPS, { message: "Choose your blood group." }),
  district: z.string().refine(isDistrict, "Choose your district."),
  lastDonation: z
    .string()
    .trim()
    .transform((value, ctx) => {
      if (value === "") return null;
      const date = new Date(`${value}T00:00:00+06:00`);
      if (Number.isNaN(date.getTime()) || date.getTime() > Date.now()) {
        ctx.addIssue({ code: "custom", message: "Enter a date in the past, or leave it empty." });
        return z.NEVER;
      }
      return date;
    }),
  available: z.enum(["true", "false"]).transform((value) => value === "true"),
});

export type DonorRegistrationInput = z.infer<typeof donorRegistrationSchema>;
