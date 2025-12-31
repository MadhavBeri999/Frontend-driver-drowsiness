import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { API_BASE_URL } from "../config/api";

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
const loginSchema = z.object({
    companyName: z.string().min(2, "Company name is required"),
    companyEmail: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginValues = z.infer<typeof loginSchema>;

/* -------------------- Component -------------------- */
const CompanyLogin = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const form = useForm<LoginValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            companyName: "",
            companyEmail: "",
            password: "",
        },
    });

    const onSubmit = async (values: LoginValues) => {
        setLoading(true);

        try {
            const response = await fetch(`${API_BASE_URL}/api/company/register`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: values.companyName,
                    email: values.companyEmail,
                    password: values.password,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.error || "Company registration failed");
                return;
            }

            // 🔴 THIS MUST EXIST
            if (!data.company_id) {
                alert("company_id missing from backend response");
                return;
            }

            // ✅ STORE ONLY BACKEND ID
            localStorage.setItem("company_id", data.company_id);
            localStorage.setItem("company_email", values.companyEmail);

            navigate("/company-user-registration");

        } catch (err) {
            alert("Backend not reachable");
        } finally {
            setLoading(false);
        }
    };


    /* -------------------- UI -------------------- */
    return (
        <div className="min-h-screen bg-[#0e1116] text-white flex flex-col items-center justify-center px-4">
            {/* Logo */}
            <div className="flex flex-col items-center mb-8">
                <div className="w-16 h-16 border-2 border-[#36E7F7] rounded-2xl flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(54,231,247,0.2)]">
                    <svg
                        width="32"
                        height="32"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#36E7F7"
                        strokeWidth="2"
                    >
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                </div>
                <h1 className="text-4xl font-bold tracking-tight">
                    Chaukas <span className="text-[#36E7F7]">Pro</span>
                </h1>
                <p className="text-slate-500 mt-2">
                    Enterprise Registration Portal
                </p>
            </div>

            <Card className="w-full max-w-md bg-[#161b22] border-slate-800">
                <CardHeader className="text-center">
                    <CardTitle>Company Onboarding</CardTitle>
                    <CardDescription>
                        Register your company to start monitoring
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <Form {...form}>
                        <form
                            onSubmit={form.handleSubmit(onSubmit)}
                            className="space-y-5"
                        >
                            <FormField
                                control={form.control}
                                name="companyName"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Company Name</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="e.g. Logistics Corp"
                                                {...field}
                                                className="bg-[#0d1117] border-slate-700"
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="companyEmail"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Admin Email</FormLabel>
                                        <FormControl>
                                            <Input
                                                type="email"
                                                placeholder="admin@company.com"
                                                {...field}
                                                className="bg-[#0d1117] border-slate-700"
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="password"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Security Password</FormLabel>
                                        <FormControl>
                                            <Input
                                                type="password"
                                                placeholder="••••••••"
                                                {...field}
                                                className="bg-[#0d1117] border-slate-700"
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <Button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-[#36E7F7] text-black font-bold h-12 hover:bg-[#2dcce0]"
                            >
                                {loading ? "Authenticating..." : "Start Onboarding"}
                            </Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>

            <p className="text-slate-600 text-sm mt-8">
                © 2025 Chaukas AI Safety Systems
            </p>
        </div>
    );
};

export default CompanyLogin;
