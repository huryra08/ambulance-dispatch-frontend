"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const contactSchema = z.object({
	name: z.string().min(2, "Name is required"),
	email: z.string().email("Enter a valid email"),
	message: z.string().min(10, "Message must be at least 10 characters"),
});
type ContactValues = z.infer<typeof contactSchema>;


export function ContactForm() {
	const {
		register,
		handleSubmit,
		reset,
		formState: { errors, isSubmitting },
	} = useForm<ContactValues>({ resolver: zodResolver(contactSchema) });

	const onSubmit = async (values: ContactValues) => {
		await new Promise((resolve) => setTimeout(resolve, 500));
		toast.success(`Thanks, ${values.name} — we'll get back to you shortly.`);
		reset();
	};

	return (
		<form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
			<div className="space-y-2">
				<Label htmlFor="name">Name</Label>
				<Input id="name" {...register("name")} />
				{errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
			</div>
			<div className="space-y-2">
				<Label htmlFor="email">Email</Label>
				<Input id="email" type="email" {...register("email")} />
				{errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
			</div>
			<div className="space-y-2">
				<Label htmlFor="message">Message</Label>
				<Textarea id="message" rows={5} {...register("message")} />
				{errors.message && <p className="text-sm text-destructive">{errors.message.message}</p>}
			</div>
			<Button type="submit" disabled={isSubmitting} className="w-full">
				{isSubmitting ? "Sending..." : "Send message"}
			</Button>
		</form>
	);
}
