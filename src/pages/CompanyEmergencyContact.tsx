import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { API_BASE_URL } from "../config/api";

// Shadcn UI Components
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
const contactSchema = z.object({
    contactName: z.string().min(2, "Name is required"),
    phone: z.string().min(10, "Invalid phone number"),
});

type ContactValues = z.infer<typeof contactSchema>;

/* -------------------- Component -------------------- */
const CompanyEmergencyContact = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    // 🔐 REQUIRED DATA FROM PREVIOUS STEPS
    const companyUserId = localStorage.getItem("company_user_id");
    const companyEmail = localStorage.getItem("company_email");

    /* -------------------- Guard -------------------- */
    useEffect(() => {
        if (!companyUserId) {
            alert("User session missing. Please register again.");
            navigate("/login");
        }
    }, [companyUserId, navigate]);

    /* -------------------- Form -------------------- */
    const form = useForm<ContactValues>({
        resolver: zodResolver(contactSchema),
        defaultValues: {
            contactName: "",
            phone: "",
        },
    });

    /* -------------------- Submit -------------------- */
    const onSubmit = async (values: ContactValues) => {
        setLoading(true);

        if (!companyUserId) {
            alert("User session missing. Please register first.");
            setLoading(false);
            return;
        }

        try {
            const response = await fetch(
                `${API_BASE_URL}/api/company/user/${companyUserId}/emergency-contact`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        name: values.contactName,
                        relation: "Driver", // or "Company" depending on your logic
                        email: companyEmail,
                        phone: values.phone,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(data.error || "Failed to save emergency contact");
                setLoading(false);
                return;
            }

            // If successful, navigate to dashboard
            navigate("/company-dashboard");
        } catch (err) {
            alert("Network or backend error occurred.");
        } finally {
            setLoading(false);
        }
    };


    /* -------------------- UI -------------------- */
    return (
        <div className="min-h-screen bg-[#0e1116] text-white flex flex-col items-center pt-12 px-4">
            {/* Header */}
            <div className="flex flex-col items-center mb-12">
                <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 border-2 border-[#36E7F7] rounded-lg flex items-center justify-center">
                        <div className="w-6 h-6 bg-[#36E7F7] rounded-sm animate-pulse" />
                    </div>
                    <h1 className="text-4xl font-bold">Chaukas</h1>
                </div>
                <p className="text-slate-400 italic">Always On, Always Watching</p>
            </div>

            {/* Stepper */}
            <div className="flex items-center justify-center w-full max-w-md mb-12 relative">
                <div className="flex flex-col items-center z-10">
                    <div className="w-10 h-10 rounded-full bg-slate-800 text-[#36E7F7] border border-[#36E7F7] flex items-center justify-center font-bold">
                        ✓
                    </div>
                    <span className="text-xs mt-2 text-slate-400">User Info</span>
                </div>

                <div className="w-24 h-[2px] bg-[#36E7F7] mx-2 -mt-4"></div>

                <div className="flex flex-col items-center z-10">
                    <div className="w-10 h-10 rounded-full bg-[#36E7F7] text-black flex items-center justify-center font-bold shadow-[0_0_15px_rgba(54,231,247,0.5)]">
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

            {/* Card */}
            <Card className="w-full max-w-xl bg-[#161b22] border-slate-800 shadow-2xl">
                <CardHeader>
                    <CardTitle className="text-2xl text-white">
                        Emergency Contact
                    </CardTitle>
                    <CardDescription className="text-slate-400">
                        Who should we notify in case of an alert?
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
                                name="contactName"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Contact Person Name</FormLabel>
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

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <FormItem>
                                    <FormLabel className="opacity-50">
                                        Relation (Fixed)
                                    </FormLabel>
                                    <Input
                                        value="Company"
                                        disabled
                                        className="bg-[#0d1117]/50 border-slate-800 h-12 cursor-not-allowed"
                                    />
                                </FormItem>

                                <FormItem>
                                    <FormLabel className="opacity-50">
                                        Authorized Email
                                    </FormLabel>
                                    <Input
                                        value={companyEmail ?? ""}
                                        disabled
                                        className="bg-[#0d1117]/50 border-slate-800 h-12 cursor-not-allowed"
                                    />
                                </FormItem>
                            </div>

                            <FormField
                                control={form.control}
                                name="phone"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Emergency Phone Number</FormLabel>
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

                            <Button
                                type="submit"
                                disabled={loading}
                                className="w-full h-12 bg-[#36E7F7] text-black font-bold hover:bg-[#2dcce0]"
                            >
                                {loading ? "Registering..." : "Finish: Go to Dashboard"}
                            </Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
    );
};

export default CompanyEmergencyContact;
