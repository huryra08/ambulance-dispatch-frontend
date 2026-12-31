import { z } from "zod";

export const createHospitalSchema = z.object({
	name: z.string().min(2, "Name is required"),
	address: z.string().min(5, "Address is required"),
	lat: z.coerce.number({ message: "Latitude is required" }),
	lng: z.coerce.number({ message: "Longitude is required" }),
	contactNumber: z.string().min(6, "Enter a valid phone number"),
	bedCapacity: z.coerce.number({ message: "Bed capacity is required" }).int().min(0),
});
export type CreateHospitalInput = z.input<typeof createHospitalSchema>;
export type CreateHospitalValues = z.infer<typeof createHospitalSchema>;

export const createDriverSchema = z.object({
	name: z.string().min(2, "Name is required"),
	email: z.string().email("Enter a valid email"),
	password: z.string().min(6, "Password must be at least 6 characters"),
	phone: z.string().min(6, "Enter a valid phone number"),
	licenseNumber: z.string().min(2, "License number is required"),
	yearsOfExperience: z.coerce.number().int().min(0),
});
export type CreateDriverInput = z.input<typeof createDriverSchema>;
export type CreateDriverValues = z.infer<typeof createDriverSchema>;

export const updateDriverSchema = z.object({
	name: z.string().min(2, "Name is required"),
	email: z.string().email("Enter a valid email"),
	phone: z.string().min(6, "Enter a valid phone number"),
	licenseNumber: z.string().min(2, "License number is required"),
	yearsOfExperience: z.coerce.number().int().min(0),
});
export type UpdateDriverInput = z.input<typeof updateDriverSchema>;
export type UpdateDriverValues = z.infer<typeof updateDriverSchema>;

export const createAmbulanceSchema = z.object({
	plateNumber: z.string().min(2, "Plate number is required"),
	type: z.enum(["BASIC", "ADVANCED_LIFE_SUPPORT", "ICU", "NEONATAL"]),
	driverId: z.string().optional(),
	homeHospitalId: z.string().optional(),
});
export type CreateAmbulanceValues = z.infer<typeof createAmbulanceSchema>;
