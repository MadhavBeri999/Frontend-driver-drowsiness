import React from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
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
import { Plus, Trash2 } from "lucide-react";



// Validation Schema
const contactSchema = z.object({
  name: z.string().min(2).max(100),
  relation: z.string().min(2).max(50),
  email: z.string().email(),
  phone: z.string().min(10).max(20),
});
const emergencyContactsSchema = z.object({
  contacts: z.array(contactSchema).min(1).max(3),
});

export type EmergencyContactsFormData = z.infer<typeof emergencyContactsSchema>;

interface EmergencyContactsFormProps {
  onSubmit: (data: EmergencyContactsFormData) => void;
  onBack: () => void;
  defaultValues?: EmergencyContactsFormData; // <-- Fix
}

const EmergencyContactsForm: React.FC<EmergencyContactsFormProps> = ({
  onSubmit,
  onBack,
  defaultValues,
}) => {
  const form = useForm<EmergencyContactsFormData>({
    resolver: zodResolver(emergencyContactsSchema),
    defaultValues: defaultValues || { contacts: [{ name: "", relation: "", email: "", phone: "" }] }, // <-- Fix
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "contacts",
  });

  const submitHandler = (data: EmergencyContactsFormData) => {
    onSubmit(data);
  };

  return (
    <Form {...form}>


      <form onSubmit={form.handleSubmit(submitHandler)}>
        <Card>
          <CardHeader>
            <CardTitle>Emergency Contacts</CardTitle>
            <CardDescription>
              Add up to 3 contacts to notify in case of emergencies.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {fields.map((field, idx) => (
              <div
                key={field.id}
                style={{
                  marginBottom: "1rem",
                  borderBottom: "1px solid #eee",
                }}
              >
                <FormField
                  control={form.control}
                  name={`contacts.${idx}.name`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name={`contacts.${idx}.relation`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Relation</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name={`contacts.${idx}.email`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name={`contacts.${idx}.phone`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button
                  type="button"
                  onClick={() => remove(idx)}
                  variant="destructive"
                  style={{ marginTop: "0.5rem" }}
                >
                  <Trash2 size={16} /> Remove Contact
                </Button>
              </div>
            ))}
            {fields.length < 3 && (
              <Button
                type="button"
                onClick={() =>
                  append({
                    name: "",
                    relation: "",
                    email: "",
                    phone: "",
                  })
                }
              >
                <Plus size={16} /> Add Another Contact
              </Button>
            )}
            <div style={{ marginTop: "2rem" }}>
              <Button
                type="button"
                variant="secondary"
                style={{ marginRight: "1rem" }}
                onClick={onBack}
              >
                Back
              </Button>
              <Button type="submit">Finish Registration</Button>
            </div>
          </CardContent>
        </Card>
      </form>


    </Form>




  );
};

export default EmergencyContactsForm;
