import type { Metadata } from "next";
import { AdminDispatchRequests } from "./admin-dispatch-requests";

export const metadata: Metadata = { title: "Dispatch Requests" };

export default function AdminDispatchRequestsPage() {
	return <AdminDispatchRequests />;
}
