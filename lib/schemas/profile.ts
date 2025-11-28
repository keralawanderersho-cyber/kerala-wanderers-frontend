import { z } from "zod";

export const getAgeGroup = (dob: string) => {
  const birth = new Date(dob);
  const age = new Date().getFullYear() - birth.getFullYear();

  if (age <= 12) return "U12";
  if (age <= 14) return "U14";
  if (age <= 16) return "U16";
  if (age <= 18) return "U18";
  return "Open";
};

// ------------------ Player Registration ---------------------------
export const playerRegistrationSchema = z
  .object({
    playerName: z
      .string()
      .min(3, { message: "Player name must be at least 3 characters" })
      .max(50, { message: "Player name cannot exceed 50 characters" }),

    gender: z.enum(["Male", "Female"], {
      message: "Please select a valid gender",
    }),

    dob: z
      .string()
      .min(1, { message: "Date of birth is required" })
      .refine(
        (value) => {
          const date = new Date(value);
          return !isNaN(date.getTime());
        },
        { message: "Invalid date format" }
      ),

    bodyType: z
      .string()
      .min(2, { message: "Body type must be at least 2 characters" })
      .max(30, { message: "Body type cannot exceed 30 characters" }),

    height: z.coerce
      .number()
      .refine((val) => !isNaN(val), {
        message: "Height must be a valid number",
      })
      .min(100, { message: "Height must be at least 100 cm" })
      .max(250, { message: "Height cannot exceed 250 cm" }),
  })
  .transform((data) => ({
    ...data,
    ageGroup: getAgeGroup(data.dob),
  }));

// 🌟 Type for form input (base schema)
export type PlayerRegistrationFormInput = z.input<
  typeof playerRegistrationSchema
>;

// ----------------Player Preference ---------------------
export const playerPreferencesSchema = z.object({
  positions: z
    .object({
      defender: z.boolean(),
      goalkeeper: z.boolean(),
      midfielder: z.boolean(),
      forward: z.boolean(),
    })
    .refine(
      (val) => Object.values(val).some((v) => v),
      "At least one position must be selected"
    ),
  footDominance: z.enum(["left", "right", "both"], {
    message: "Please select a foot dominance",
  }),
});

export type PlayerPreferencesFormInput = z.infer<
  typeof playerPreferencesSchema
>;

// ----------------- Club registration ---------------------
export const clubRegistrationSchema = z.object({
  clubName: z
    .string()
    .min(1, "Club Name is required")
    .max(100, "Club Name is too long"),

  state: z.string().min(1, "State is required"),

  district: z.string().min(1, "District is required"),

  managerName: z
    .string()
    .min(1, "Manager Name is required")
    .max(100, "Manager Name is too long"),
});

export type ClubRegistrationSchema = z.infer<typeof clubRegistrationSchema>;

// -------------------- Club Address -----------------------------
export const clubAddressSchema = z.object({
  location: z.string().min(1, "Location is required"),

  city: z.string().min(1, "City is required"),

  pinCode: z
    .string()
    .min(1, "Pin Code is required")
    .regex(/^[0-9]{6}$/, "Pin Code must be 6 digits"),
});

export type ClubAddressSchema = z.infer<typeof clubAddressSchema>;

// -------------- Club Upload -----------------

export const clubUploadSchema = z.object({
  facilities: z
    .array(z.string().min(1, "Facility cannot be empty"))
    .min(1, "At least one facility is required"),
});

export type ClubUploadSchema = z.infer<typeof clubUploadSchema>;

//------------------- Coach Registration ----------------------
export const coachRegistrationSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, "Full name is required")
    .min(3, "Full name must be at least 3 characters"),

  dob: z
    .string()
    .min(1, { message: "Date of birth is required" })
    .refine(
      (value) => {
        const date = new Date(value);
        return !isNaN(date.getTime());
      },
      { message: "Invalid date format" }
    ),

  gender: z
    .enum(["Male", "Female"])
    .or(z.literal("")) // allow empty initially
    .refine((val) => val !== "", "Gender is required"),
});

export type CoachRegistrationInput = z.infer<typeof coachRegistrationSchema>;

//------------------------- Coach Professional Details -------------------------

export const coachProfessionalSchema = z
  .object({
    coachingLevel: z.enum(
      ["D License", "C License", "B License", "A License"],
      {
        message: "Please select a coaching level",
      }
    ),

    yearsOfExperience: z
      .string()
      .min(1, "Experience is required")
      .refine((val) => !isNaN(Number(val)), {
        message: "Experience must be a number",
      })
      .refine((val) => Number(val) >= 0, {
        message: "Experience cannot be negative",
      })
      .refine((val) => Number(val) <= 50, {
        message: "Enter a valid experience (0–50 years)",
      }),

    preferredAgeGroups: z
      .array(z.enum(["U10", "U14", "U18", "U20"]))
      .min(1, "Select at least one age group"),

    linkedClub: z.string().optional(),

    noClub: z.boolean().optional(),
  })
  .refine(
    (data) => {
      // If "No Club" is checked → club should not be selected
      if (data.noClub) return !data.linkedClub || data.linkedClub === "";
      return true;
    },
    {
      message: "Cannot select a club when 'No Club' is checked",
      path: ["linkedClub"],
    }
  )
  .refine(
    (data) => {
      // If "No Club" NOT checked → linkedClub must be selected
      if (!data.noClub) return !!data.linkedClub && data.linkedClub !== "";
      return true;
    },
    {
      message: "Please select a club or choose 'No Club'",
      path: ["linkedClub"],
    }
  );

export type CoachProfessionalInput = z.infer<typeof coachProfessionalSchema>;

// --------------------- Coach Location -------------------------
export const coachLocationSchema = z.object({
  state: z.string().min(1, "State is required"),

  district: z.string().min(1, "District is required"),

  city: z
    .string()
    .min(1, "City / Village is required")
    .max(50, "City name too long"),
});

export type CoachLocationInput = z.infer<typeof coachLocationSchema>;
