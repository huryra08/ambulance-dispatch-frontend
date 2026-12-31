export type Role = "USER" | "DRIVER" | "ADMIN";
export type UserStatus = "ACTIVE" | "BLOCKED" | "DELETED";

export interface User {
	id: string;
	name: string;
	email: string;
	phone?: string | null;
	profileImage?: string | null;
	role: Role;
	status: UserStatus;
	emailVerified: boolean;
	createdAt: string;
	updatedAt: string;
}

export type DriverVerificationStatus = "PENDING" | "APPROVED" | "REJECTED";
export type DriverAvailability = "OFFLINE" | "AVAILABLE" | "ON_TRIP";

export interface DriverProfile {
	id: string;
	licenseNumber: string;
	licensePhoto?: string | null;
	yearsOfExperience: number;
	verificationStatus: DriverVerificationStatus;
	rejectionReason?: string | null;
	availability: DriverAvailability;
	currentLat?: number | null;
	currentLng?: number | null;
	userId: string;
	user?: User;
	ambulance?: Ambulance | null;
	createdAt: string;
	updatedAt: string;
}

export type AmbulanceType = "BASIC" | "ADVANCED_LIFE_SUPPORT" | "ICU" | "NEONATAL";
export type AmbulanceStatus = "AVAILABLE" | "ON_TRIP" | "MAINTENANCE" | "OUT_OF_SERVICE";

export interface Ambulance {
	id: string;
	plateNumber: string;
	type: AmbulanceType;
	status: AmbulanceStatus;
	currentLat?: number | null;
	currentLng?: number | null;
	driverId?: string | null;
	driver?: DriverProfile | null;
	homeHospitalId?: string | null;
	homeHospital?: Hospital | null;
	createdAt: string;
	updatedAt: string;
}

export interface Hospital {
	id: string;
	name: string;
	address: string;
	lat: number;
	lng: number;
	contactNumber: string;
	hasEmergencyUnit: boolean;
	bedCapacity: number;
	isActive: boolean;
	createdAt: string;
	updatedAt: string;
}

export type RequestPriority = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
export type RequestStatus =
	| "REQUESTED"
	| "ASSIGNED"
	| "DRIVER_EN_ROUTE"
	| "ARRIVED_AT_PICKUP"
	| "PATIENT_ONBOARD"
	| "EN_ROUTE_TO_HOSPITAL"
	| "ARRIVED_AT_HOSPITAL"
	| "COMPLETED"
	| "CANCELLED";

export interface EmergencyRequest {
	id: string;
	callerId: string;
	caller?: User;
	patientName: string;
	patientPhone: string;
	patientAge?: number | null;
	patientGender?: "MALE" | "FEMALE" | "OTHER" | null;
	notes?: string | null;
	pickupAddress: string;
	pickupLat: number;
	pickupLng: number;
	priority: RequestPriority;
	status: RequestStatus;
	ambulanceId?: string | null;
	ambulance?: Ambulance | null;
	driverId?: string | null;
	driver?: DriverProfile | null;
	hospitalId?: string | null;
	hospital?: Hospital | null;
	cancelReason?: string | null;
	distanceKm?: number | null;
	fareAmount?: number | null;
	payment?: Payment | null;
	createdAt: string;
	updatedAt: string;
}

export type PaymentGateway = "BKASH" | "SSLCOMMERZ" | "CASH";
export type PaymentStatus = "PENDING" | "PAID" | "FAILED" | "CANCELLED" | "REFUNDED";

export interface Payment {
	id: string;
	gateway: PaymentGateway;
	status: PaymentStatus;
	amount: number;
	currency: string;
	emergencyRequestId: string;
	emergencyRequest?: EmergencyRequest;
	paidAt?: string | null;
	createdAt: string;
	updatedAt: string;
}

export type NotificationType =
	| "REQUEST_CREATED"
	| "REQUEST_ASSIGNED"
	| "REQUEST_STATUS_UPDATED"
	| "REQUEST_CANCELLED"
	| "PAYMENT_RECEIVED"
	| "DRIVER_VERIFICATION"
	| "GENERAL";

export interface AppNotification {
	id: string;
	type: NotificationType;
	title: string;
	message: string;
	isRead: boolean;
	createdAt: string;
}

export interface AuditLog {
	id: string;
	action: string;
	entityType: string;
	entityId?: string | null;
	message: string;
	actorId?: string | null;
	actor?: User | null;
	createdAt: string;
}

export interface DashboardStats {
	totalUsers: number;
	totalDrivers: number;
	verifiedDrivers: number;
	totalAmbulances: number;
	availableAmbulances: number;
	totalHospitals: number;
	requestsByStatus: Record<RequestStatus, number>;
	requestsByPriority: Record<RequestPriority, number>;
	totalRevenue: number;
	completedTrips: number;
}
