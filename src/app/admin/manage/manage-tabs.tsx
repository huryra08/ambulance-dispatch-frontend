"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AmbulancesTab } from "./ambulances-tab";
import { DriversTab } from "./drivers-tab";
import { HospitalsTab } from "./hospitals-tab";
import { UsersTab } from "./users-tab";


export function ManageTabs({ defaultTab }: { defaultTab: string }) {
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();

	const handleTabChange = (value: string) => {
		const params = new URLSearchParams(searchParams.toString());
		params.set("tab", value);
		params.delete("page");
		router.push(`${pathname}?${params.toString()}`);
	};

	return (
		<Tabs defaultValue={defaultTab} onValueChange={handleTabChange} className="space-y-4">
			<TabsList>
				<TabsTrigger value="hospitals">Hospitals</TabsTrigger>
				<TabsTrigger value="ambulances">Ambulances</TabsTrigger>
				<TabsTrigger value="drivers">Drivers</TabsTrigger>
				<TabsTrigger value="users">Users</TabsTrigger>
			</TabsList>

			<TabsContent value="hospitals">
				<HospitalsTab />
			</TabsContent>
			<TabsContent value="ambulances">
				<AmbulancesTab />
			</TabsContent>
			<TabsContent value="drivers">
				<DriversTab />
			</TabsContent>
			<TabsContent value="users">
				<UsersTab />
			</TabsContent>
		</Tabs>
	);
}
