import { useState } from "react";
import UserInfoForm, { UserInfoFormData } from "../components/UserInfoForm";
import EmergencyContactsForm, { EmergencyContactsFormData } from "../components/EmergencyContactsForm";
import { DetectionDashboard } from "@/components/DetectionDashboard";
import { ProgressIndicator } from "@/components/ProgressIndicator";
import { Shield } from "lucide-react";

type FormData = {
  userInfo?: UserInfoFormData;
  emergencyContacts?: EmergencyContactsFormData;
};

const Index = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({});
  const [saving, setSaving] = useState(false); // show spinner if needed

  const steps = [
    { label: "User Info" },
    { label: "Emergency Contacts" },
    { label: "Dashboard" },
  ];

  const handleUserInfoSubmit = (data: UserInfoFormData) => {
    setFormData((prev) => ({ ...prev, userInfo: data }));
    setCurrentStep(2);
  };

  // THIS IS THE FIXED SUBMIT HANDLER:
  const handleEmergencyContactsSubmit = async (data: EmergencyContactsFormData) => {
    setSaving(true);
    try {
      const fullData = {
        user_info: {
          full_name: formData.userInfo?.name,
          age: Number(formData.userInfo?.age),
          email: formData.userInfo?.email,
          phone: formData.userInfo?.phone,
        },
        contacts: data.contacts,
      };
      // POST to Flask backend
      const resp = await fetch("http://localhost:5000/add_user", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fullData),
      });
      if (!resp.ok) {
        alert("❌ Failed to save data. Server error: " + resp.status);
        setSaving(false);
        return;
      }
      const json = await resp.json();
      if (json.status === "success") {
        alert("✅ Registration completed successfully!");
        setFormData((prev) => ({ ...prev, emergencyContacts: data }));
        setCurrentStep(3);
      } else {
        alert(`❌ Error: ${json.message || "Unknown error"}`);
      }
    } catch (err) {
      alert("❌ Network error. Could not connect to backend.");
    } finally {
      setSaving(false);
    }
  };

  const handleBackFromContacts = () => setCurrentStep(1);
  const handleBackFromDashboard = () => setCurrentStep(2);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-center gap-3">
            <div className="relative">
              <Shield className="h-10 w-10 text-primary" />
              <div className="absolute inset-0 bg-primary/20 blur-xl" />
            </div>
            <div className="text-center">
              <h1 className="text-3xl font-bold tracking-tight">Chaukas</h1>
              <p className="text-sm text-muted-foreground italic">Always On, Always Watching</p>
            </div>
          </div>
        </div>
      </header>
      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-12">
        {currentStep < 3 && (
          <ProgressIndicator
            currentStep={currentStep}
            totalSteps={3}
            steps={steps}
          />
        )}
        <div className="max-w-2xl mx-auto">
          {currentStep === 1 && (
            <UserInfoForm
              onSubmit={handleUserInfoSubmit}
              defaultValues={formData.userInfo}
            />
          )}
          {currentStep === 2 && (
            <EmergencyContactsForm
              onSubmit={handleEmergencyContactsSubmit}
              onBack={handleBackFromContacts}
              defaultValues={formData.emergencyContacts}
            />
          )}
          {currentStep === 3 && formData.userInfo && (
            <DetectionDashboard
              onBack={handleBackFromDashboard}
              userName={formData.userInfo.name}
            />
          )}
          {saving && (
            <div className="text-center text-muted-foreground mt-4">
              Saving registration, please wait...
            </div>
          )}
        </div>
      </main>
      {/* Footer */}
      <footer className="border-t border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6">
          <p className="text-center text-sm text-muted-foreground">
            © 2025 Chaukas - Driver Drowsiness Detection System
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
