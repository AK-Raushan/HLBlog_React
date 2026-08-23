import React, { useState } from "react";
import { DataGrid, type Column } from "../components/ui/Grid";
import { UserForm } from "./UserForm";
import Button from "../components/ui/Button";
import Icon from "../components/icon/Icon";

interface User {
  id: number;
  name: string;
  email: string;
}

const mockUsers: User[] = [
  { id: 1, name: "Anjan Kumar", email: "anjan@gmail.com" },
  { id: 2, name: "Rahul Sharma", email: "rahul@gmail.com" },
  { id: 3, name: "Priya Reddy", email: "priya@gmail.com" },
  { id: 4, name: "Vikram Singh", email: "vikram@gmail.com" },
  { id: 5, name: "Sneha Patel", email: "sneha@gmail.com" },
  { id: 6, name: "Kiran Rao", email: "kiran@gmail.com" },
  { id: 7, name: "Amit Verma", email: "amit@gmail.com" },
  { id: 8, name: "Pooja Nair", email: "pooja@gmail.com" },
  { id: 9, name: "Arjun Das", email: "arjun@gmail.com" },
  { id: 10, name: "Neha Gupta", email: "neha@gmail.com" },
  { id: 11, name: "Ravi Teja", email: "ravi@gmail.com" },
  { id: 12, name: "Meera Iyer", email: "meera@gmail.com" },
];

const Users: React.FC = () => {
  const [isEditing, setIsEditing] = useState<boolean>(false)

  const [page, setPage] = useState(1);
  const pageSize = 5;

  const paginatedData = mockUsers.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const handleEdit = (user: User) => {
    alert(`Edit ${user.name}`);
  };

  const handleDelete = (user: User) => {
    alert(`Delete ${user.name}`);
  };

  const columns: Column<User>[] = [
    { key: "name", header: "Name" },
    { key: "email", header: "Email" },
    {
      key: "actions",
      header: "Actions",
      render: (row) => (
        <div className="space-x-2">
          <Button variant="primary" btnType="ghost"
            onClick={() => handleEdit(row)} rightIcon={<Icon name="editFilled" />}>

          </Button>

          <Button variant="danger" btnType="ghost"
            onClick={() => handleDelete(row)}
            rightIcon={<Icon name="close" />}>
          </Button>
        </div>
      ),
    },
  ];

  const toggleEdit = () => {
    setIsEditing((!isEditing));
  };
  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-5">
        <h1 className="text-xl font-semibold">Users</h1>
        {!isEditing ? (
          <div className="flex items-center gap-2">
            <Button variant="primary"
              btnType="outline"
              leftIcon={<Icon name="plus" size={16} />}
              onClick={() => toggleEdit()}>
              Add User
            </Button>
          </div>
        ) : ''}

      </div>
      {isEditing ? (
        <UserForm onToggleEdit={toggleEdit} />
      ) : (
        <DataGrid
          data={paginatedData}
          columns={columns}
          page={page}
          pageSize={pageSize}
          total={mockUsers.length}
          onPageChange={setPage}
        />
      )}

    </div>
  );
};

export default Users;