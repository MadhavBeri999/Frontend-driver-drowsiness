import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { API_BASE_URL } from "../config/api";

// UI Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

/* -------------------- Validation -------------------- */
const registrationSchema = z.object({
    fullName: z.string().min(2, "Name must be at least 2 characters"),
    age: z.string().refine((val) => {
        const num = parseInt(val);
        return !isNaN(num) && num >= 18 && num <= 100;
    }, "Age must be between 18 and 100"),
    email: z.string().email("Invalid email address"),
    phone: z.string().min(10, "Invalid phone number"),
    vehicleNumber: z.string().min(4, "Invalid vehicle number"),
});

type RegistrationValues = z.infer<typeof registrationSchema>;

/* -------------------- Component -------------------- */
const CompanyUserRegistration = () => {
    const navigate = useNavigate();
    const companyId = localStorage.getItem("company_id");
    const [loading, setLoading] = useState(false);

    /* -------------------- Guard -------------------- */
    useEffect(() => {
        if (!companyId) {
            alert("Company not registered");
            navigate("/login");
        }
    }, [companyId, navigate]);

    /* -------------------- Form -------------------- */
    const form = useForm<RegistrationValues>({
        resolver: zodResolver(registrationSchema),
        defaultValues: {
            fullName: "",
            age: "",
            email: "",
            phone: "",
            vehicleNumber: "",
        },
    });
    console.log("Company ID being sent:", companyId);


    const onSubmit = async (values: RegistrationValues) => {
        setLoading(true);

        try {
            const response = await fetch(`${API_BASE_URL}/api/company/user/register`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    company_id: companyId,
                    full_name: values.fullName,
                    age: Number(values.age),
                    email: values.email,
                    phone: values.phone,
                    vehicle_number: values.vehicleNumber,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.error || "User registration failed");
                return;
            }

            // ✅ USE BACKEND ID (VERY IMPORTANT)
            localStorage.setItem("company_user_id", data.company_user_id);

            navigate("/company-contact-registration");

        } catch (err) {
            alert("Backend error while saving user");
        } finally {
            setLoading(false);
        }
    };
    console.log("Company ID being sent:", companyId);



    /* -------------------- UI -------------------- */
    return (
        <div className="min-h-screen bg-[#0e1116] text-white flex flex-col items-center pt-12 px-4">
            {/* Header */}
            <div className="flex flex-col items-center mb-12">
                <div className="flex items-center gap-3 mb-2">
                    <svg
                        width="40"
                        height="40"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#36E7F7"
                        strokeWidth="2"
                    >
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                    <h1 className="text-4xl font-bold tracking-tight">Chaukas</h1>
                </div>
                <p className="text-slate-400 italic">Always On, Always Watching</p>
            </div>

            {/* Stepper */}
            <div className="flex items-center justify-center w-full max-w-md mb-12 relative">
                <div className="flex flex-col items-center z-10">
                    <div className="w-10 h-10 rounded-full bg-[#36E7F7] text-black flex items-center justify-center font-bold shadow-[0_0_15px_rgba(54,231,247,0.5)]">
                        1
                    </div>
                    <span className="text-xs mt-2 font-medium">User Info</span>
                </div>
                <div className="w-24 h-[2px] bg-slate-700 mx-2 -mt-4"></div>
                <div className="flex flex-col items-center z-10 opacity-50">
                    <div className="w-10 h-10 rounded-full bg-slate-800 text-slate-400 border border-slate-700 flex items-center justify-center font-bold">
                        2
                    </div>
                    <span className="text-xs mt-2 font-medium">Contacts</span>
                </div>
                <div className="w-24 h-[2px] bg-slate-700 mx-2 -mt-4"></div>
                <div className="flex flex-col items-center z-10 opacity-50">
                    <div className="w-10 h-10 rounded-full bg-slate-800 text-slate-400 border border-slate-700 flex items-center justify-center font-bold">
                        3
                    </div>
                    <span className="text-xs mt-2 font-medium">Dashboard</span>
                </div>
            </div>

            {/* Form Card */}
            <Card className="w-full max-w-xl bg-[#161b22] border-slate-800 shadow-2xl">
                <CardHeader>
                    <CardTitle className="text-2xl text-white">
                        User Information
                    </CardTitle>
                    <CardDescription className="text-slate-400">
                        Please fill in your details.
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <Form {...form}>
                        <form
                            onSubmit={form.handleSubmit(onSubmit)}
                            className="space-y-6"
                        >
                            <FormField
                                control={form.control}
                                name="fullName"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Full Name</FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                className="bg-[#0d1117] border-slate-700 h-12"
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <div className="grid grid-cols-2 gap-4">
                                <FormField
                                    control={form.control}
                                    name="age"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Age</FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="number"
                                                    {...field}
                                                    className="bg-[#0d1117] border-slate-700 h-12"
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="phone"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Phone</FormLabel>
                                            <FormControl>
                                                <Input
                                                    {...field}
                                                    className="bg-[#0d1117] border-slate-700 h-12"
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Email Address</FormLabel>
                                        <FormControl>
                                            <Input
                                                type="email"
                                                {...field}
                                                className="bg-[#0d1117] border-slate-700 h-12"
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="vehicleNumber"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Vehicle Number</FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                className="bg-[#0d1117] border-slate-700 h-12"
                                                placeholder="MH-XX-XXXX"
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <Button
                                type="submit"
                                disabled={loading}
                                className="w-full h-12 bg-[#36E7F7] text-black font-bold hover:bg-[#2dcce0]"
                            >
                                {loading ? "Saving Details..." : "Next: Emergency Contacts"}
                            </Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
    );
};

export default CompanyUserRegistration;
