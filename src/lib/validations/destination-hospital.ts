import { z } from "zod";

const coordinate = (label: string, minimum: number, maximum: number) =>
	z
		.string()
		.trim()
		.min(1, `${label} is required`)
		.refine((value) => Number.isFinite(Number(value)), `Enter a valid ${label.toLowerCase()}`)
		.transform(Number)
		.pipe(z.number().min(minimum).max(maximum));

export const destinationHospitalSchema = z.object({
	name: z.string().trim().min(2, "Name is required"),
	address: z.string().trim().min(5, "Address is required"),
	contactNumber: z.string().trim().min(6, "Enter a valid phone number"),
	lat: coordinate("Latitude", -90, 90),
	lng: coordinate("Longitude", -180, 180),
});

export type DestinationHospitalInput = z.input<typeof destinationHospitalSchema>;
export type DestinationHospitalValues = z.output<typeof destinationHospitalSchema>;
