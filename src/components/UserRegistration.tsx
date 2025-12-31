import React, { useState } from "react";
import UserInfoForm, { UserInfoFormData } from "./UserInfoForm";
import EmergencyContactsForm, { EmergencyContactsFormData } from "./EmergencyContactsForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const UserRegistration: React.FC = () => {
  const [step, setStep] = useState<"user" | "contacts" | "dashboard">("user");
  const [userInfo, setUserInfo] = useState<UserInfoFormData | null>(null);

  // Handle first form submit (User Info)
  const handleUserInfoSubmit = (data: UserInfoFormData) => {
    console.log("[UserRegistration] ✅ User info received:", data);
    setUserInfo(data);
    setStep("contacts");
  };

  // Handle second form submit (Emergency Contacts)
  const handleContactsSubmit = async (contactsData: EmergencyContactsFormData) => {
    console.log("[UserRegistration] ✅ Emergency contacts received:", contactsData);

    if (!userInfo) {
      alert("❌ User info missing! Please go back and fill your details.");
      console.error("[UserRegistration] ERROR: userInfo is null!");
      return;
    }

    const payload = {
      user_info: {
        full_name: userInfo.name,
        age: Number(userInfo.age),
        email: userInfo.email,
        phone: userInfo.phone,
      },
      contacts: contactsData.contacts,
    };

    console.log("📤 [UserRegistration] Sending payload to backend:", payload);

    try {
      const response = await fetch("http://localhost:5000/add_user", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        alert("❌ Failed to connect to backend.");
        console.error("[UserRegistration] Fetch failed:", response.statusText);
        return;
      }

      const result = await response.json();
      console.log("📥 [UserRegistration] Backend response:", result);

      if (result.status === "success") {
        alert("✅ Registration successful!");
        setStep("dashboard");
      } else {
        alert("❌ Registration failed: " + (result.message || "Unknown error"));
      }
    } catch (error) {
      console.error("[UserRegistration] Exception:", error);
      alert("❌ Error saving data. Please try again.");
    }
  };

  const handleBack = () => setStep("user");

  return (
    <Card className="max-w-lg w-full shadow-lg border border-gray-200">
      <CardHeader>
        <CardTitle className="text-2xl text-center">User Registration</CardTitle>
      </CardHeader>
      <CardContent>
        {step === "user" && <UserInfoForm onSubmit={handleUserInfoSubmit} />}
        {step === "contacts" && (
          <EmergencyContactsForm userInfo={userInfo} onSubmit={handleContactsSubmit} onBack={handleBack} />
        )}
        {step === "dashboard" && (
          <div className="text-center text-green-600 font-semibold">
            🎉 Registration Complete! You can now proceed to the Detection Dashboard.
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default UserRegistration;
