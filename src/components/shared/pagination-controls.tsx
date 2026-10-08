"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";

export function PaginationControls({ page, totalPages }: { page: number; totalPages: number }) {
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();

	const goToPage = (nextPage: number) => {
		const params = new URLSearchParams(searchParams.toString());
		params.set("page", String(nextPage));
		router.push(`${pathname}?${params.toString()}`);
	};

	if (totalPages <= 1) return null;

	return (
		<div className="flex items-center justify-between pt-4">
			<p className="text-sm text-muted-foreground">
				Page {page} of {totalPages}
			</p>
			<div className="flex gap-2">
				<Button variant="outline" size="sm" disabled={page <= 1} onClick={() => goToPage(page - 1)}>
					<ChevronLeft className="h-4 w-4" /> Previous
				</Button>
				<Button variant="outline" size="sm" disabled={page >= totalPages} onClick={() => goToPage(page + 1)}>
					Next <ChevronRight className="h-4 w-4" />
				</Button>
			</div>
		</div>
	);
}
