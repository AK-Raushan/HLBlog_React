import React from "react";
import DynamicForm, { type FieldConfig } from "../components/ui/DynamicForm";

interface UserFormData {
  name: string;
  email: string;
  bio: string;
  gender: string;
  role: string;
  isActive: boolean;
}

interface IUserFormProps {
    onToggleEdit: () => void;
}

export const UserForm: React.FC<IUserFormProps> = ({
  onToggleEdit,
}) => {
  const fields: FieldConfig<UserFormData>[] = [
    {
      name: "name",
      label: "Name",
      type: "text",
      placeholder: "Enter name",
      validation: { required: "Name is required" },
      cols: 4, // 👈 half width
    },
    {
      name: "email",
      label: "Email",
      type: "email",
      validation: { required: "Email is required" },
      cols: 4,
    },
    {
      name: "role",
      label: "Role",
      type: "select",
      options: [
        { label: "Admin", value: "admin" },
        { label: "User", value: "user" },
      ],
      cols: 4,
    },
    {
      name: "bio",
      label: "Bio",
      type: "textarea",
      placeholder: "Write something...",
      cols: 12,
    },
    {
      name: "gender",
      label: "Gender",
      type: "radio",
      options: [
        { label: "Male", value: "male" },
        { label: "Female", value: "female" },
      ],
      cols: 6,
    },
    
    {
      name: "isActive",
      label: "Active User",
      type: "checkbox",
      cols: 6,
      style:{
        container:"pt-7"
      }
    },
  ];

  const handleSubmit = (data: UserFormData) => {
    console.log("Form Data:", data);
  };
  

  return (
    <div className="w-full bg-white">
        <div className="mx-auto p-6 shadow-xl  rounded-xl">
    <h1 className="text-xl font-semibold mb-4">User Form</h1>

      <DynamicForm<UserFormData>
        fields={fields}
        onSubmit={handleSubmit}
        buttonAlign="right"
        buttons={[
            { label: "Cancel", variant: "secondary", variantType:'outline', onClick:() => {onToggleEdit()}},
            { label: "Reset", type: "reset", variant: "danger", variantType:'outline' },
            { label: "Submit", type: "submit", variant: "primary", variantType:'outline' },
        ]}
      />
        </div>
      
    </div>
  );
};