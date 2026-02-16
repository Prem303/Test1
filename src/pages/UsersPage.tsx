import {
  Container,
  Snackbar,
  Alert,
  TextField,
  Box,
  Typography,
  Paper,
  InputAdornment,
} from "@mui/material";
import { useEffect, useState } from "react";
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} from "../api/userService";
import { User } from "../types/user.types";
import UserForm from "../components/UserForm";
import UserTable from "../components/UserTable";
import ConfirmDialog from "../components/ConfirmDialog";
import SearchIcon from "@mui/icons-material/Search";

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [deleteUserData, setDeleteUserData] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [snackbar, setSnackbar] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState<string>("");

  const fetchUsers = async () => {
    const data = await getUsers();
    setUsers(data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    const filtered = users.filter((user) => {
      const searchLower = searchTerm.toLowerCase();
      return (
        user.firstName.toLowerCase().includes(searchLower) ||
        user.lastName.toLowerCase().includes(searchLower) ||
        user.email.toLowerCase().includes(searchLower) ||
        user.phone.includes(searchTerm)
      );
    });
    setFilteredUsers(filtered);
  }, [users, searchTerm]);

  const handleSubmit = async (data: User) => {
    try {
      setLoading(true);
      if (editingUser?.id) {
        await updateUser(editingUser.id, data);
        setSnackbar("User updated successfully");
      } else {
        await createUser(data);
        setSnackbar("User created successfully");
      }
      setEditingUser(null);
      fetchUsers();
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (deleteUserData?.id) {
      await deleteUser(deleteUserData.id);
      setSnackbar("User deleted");
      fetchUsers();
    }
    setDeleteUserData(null);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 3, mb: 4, borderRadius: 1 }}>
        <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
          {editingUser ? "Edit User" : "Add New User"}
        </Typography>
        <UserForm
          onSubmit={handleSubmit}
          defaultValues={editingUser}
          loading={loading}
          onCancel={() => setEditingUser(null)}
        />
      </Paper>

      <Paper elevation={2} sx={{ p: 3, mb: 3, borderRadius: 1 }}>
        <TextField
          placeholder="Search by name, email, or phone..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          fullWidth
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: "action.active" }} />
              </InputAdornment>
            ),
          }}
          size="small"
        />
      </Paper>

      <Paper elevation={3} sx={{ borderRadius: 1, overflow: "hidden" }}>
        {filteredUsers.length === 0 ? (
          <Box
            sx={{
              p: 4,
              textAlign: "center",
              color: "text.secondary",
            }}
          >
            <Typography variant="h6">
              {users.length === 0
                ? "No users yet. Create one to get started!"
                : "No users match your search."}
            </Typography>
          </Box>
        ) : (
          <UserTable
            users={filteredUsers}
            onEdit={setEditingUser}
            onDelete={setDeleteUserData}
          />
        )}
      </Paper>

      <ConfirmDialog
        open={!!deleteUserData}
        onClose={() => setDeleteUserData(null)}
        onConfirm={handleDelete}
      />

      <Snackbar
        open={!!snackbar}
        autoHideDuration={3000}
        onClose={() => setSnackbar("")}
      >
        <Alert severity="success">{snackbar}</Alert>
      </Snackbar>
    </Container>
  );
}
