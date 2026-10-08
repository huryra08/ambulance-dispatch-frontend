import type { ReactNode } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { EmptyState } from "@/components/shared/empty-state";
import { Inbox } from "lucide-react";

export interface DataTableColumn<T> {
	header: string;
	cell: (row: T) => ReactNode;
	className?: string;
}

export function DataTable<T extends { id: string }>({
	columns,
	data,
	emptyTitle = "No records found",
	emptyDescription,
}: {
	columns: DataTableColumn<T>[];
	data: T[];
	emptyTitle?: string;
	emptyDescription?: string;
}) {
	if (data.length === 0) {
		return <EmptyState icon={Inbox} title={emptyTitle} description={emptyDescription} />;
	}

	return (
		<div className="rounded-lg border">
			<Table>
				<TableHeader>
					<TableRow>
						{columns.map((col) => (
							<TableHead key={col.header} className={col.className}>
								{col.header}
							</TableHead>
						))}
					</TableRow>
				</TableHeader>
				<TableBody>
					{data.map((row) => (
						<TableRow key={row.id}>
							{columns.map((col) => (
								<TableCell key={col.header} className={col.className}>
									{col.cell(row)}
								</TableCell>
							))}
						</TableRow>
					))}
				</TableBody>
			</Table>
		</div>
	);
}
