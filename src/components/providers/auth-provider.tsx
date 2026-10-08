"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { User } from "@/types";

interface AuthContextValue {
	user: User | null;
	updateUser: (user: User | null) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ user, children }: { user: User | null; children: React.ReactNode }) {
	const [currentUser, setCurrentUser] = useState(user);

	useEffect(() => {
		setCurrentUser(user);
	}, [user]);

	return (
		<AuthContext.Provider value={{ user: currentUser, updateUser: setCurrentUser }}>
			{children}
		</AuthContext.Provider>
	);
}

export function useAuth() {
	const context = useContext(AuthContext);
	if (!context) throw new Error("useAuth must be used within an AuthProvider");
	return { ...context, isAuthenticated: !!context.user };
}
