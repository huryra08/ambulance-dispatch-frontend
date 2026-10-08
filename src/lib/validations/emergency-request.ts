import { z } from "zod";

export const createRequestSchema = z.object({
	patientName: z.string().min(2, "Patient name is required"),
	patientPhone: z.string().min(6, "Enter a valid phone number"),
	patientAge: z.coerce.number().int().positive().optional(),
	patientGender: z.enum(["MALE", "FEMALE", "OTHER"]).optional(),
	priority: z.enum(["CRITICAL", "HIGH", "MEDIUM", "LOW"], {
		message: "Select a priority",
	}),
	pickupAddress: z.string().min(5, "Pickup address is required"),
	pickupLat: z.coerce.number({ message: "Latitude is required" }),
	pickupLng: z.coerce.number({ message: "Longitude is required" }),
	notes: z.string().optional(),
});
export type CreateRequestValues = z.infer<typeof createRequestSchema>;

export const cancelRequestSchema = z.object({
	cancelReason: z.string().min(3, "Please provide a reason"),
});
export type CancelRequestValues = z.infer<typeof cancelRequestSchema>;
