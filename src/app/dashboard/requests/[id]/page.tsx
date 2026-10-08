import type { Metadata } from "next";
import { RequestDetail } from "./request-detail";

export const metadata: Metadata = { title: "Request Details" };

export default async function RequestDetailPage({ params }: { params: Promise<{ id: string }> }) {
	const { id } = await params;
	return <RequestDetail requestId={id} />;
}
