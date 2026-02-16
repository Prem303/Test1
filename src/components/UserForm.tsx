import {
  Box,
  Button,
  TextField,
  Grid,
  CircularProgress,
  Stack,
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { User } from "../types/user.types";
import { userFormFields } from "../config/userFormConfig";
import { useEffect } from "react";
import SaveIcon from "@mui/icons-material/Save";
import ClearIcon from "@mui/icons-material/Clear";
import CloseIcon from "@mui/icons-material/Close";

interface Props {
  onSubmit: (data: User) => Promise<void>;
  defaultValues?: User | null;
  loading: boolean;
  onCancel?: () => void;
}

const buildSchema = () => {
  const shape: Record<string, yup.Schema<any>> = {};

  userFormFields.forEach((field) => {
    if (field.name === "email") {
      shape.email = yup
        .string()
        .matches(
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
          "Invalid email format(user@example.com)"
        )
        .required("Email is required")
        .typeError("Email must be a valid text");
    } else if (field.name === "phone") {
      shape.phone = yup
        .string()
        .matches(
          /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/,
          "Invalid phone number format "
        )
        .required("Phone number is required")
        .typeError("Phone must be a valid text");
    } else if (field.name === "firstName" || field.name === "lastName") {
      shape[field.name] = yup
        .string()
        .min(2, `${field.label} must be at least 2 characters`)
        .max(50, `${field.label} must be at most 50 characters`)
        .matches(
          /^[a-zA-Z\s'-]*$/,
          `${field.label} can only contain letters, spaces, hyphens, and apostrophes`
        )
        .required(`${field.label} is required`)
        .typeError(`${field.label} must be a valid text`);
    } else if (field.required) {
      shape[field.name] = yup
        .string()
        .required(`${field.label} is required`);
    }
  });

  return yup.object().shape(shape);
};

export default function UserForm({
  onSubmit,
  defaultValues,
  loading,
  onCancel,
}: Props) {
  const {
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<User>({
    resolver: yupResolver(buildSchema() as yup.ObjectSchema<User>),
  });

  useEffect(() => {
    if (defaultValues) {
      reset(defaultValues);
    } else {
      reset({});
    }
  }, [defaultValues, reset]);

  const handleReset = () => {
    reset({});
  };

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)}>
      <Grid container spacing={3}>
        {userFormFields.map((field) => (
          <Grid item xs={12} sm={6} key={field.name}>
            <Controller
              name={field.name as keyof User}
              control={control}
              defaultValue=""
              render={({ field: controllerField }) => (
                <TextField
                  {...controllerField}
                  label={field.label}
                  type={field.type}
                  placeholder={field.placeholder}
                  fullWidth
                  variant="outlined"
                  size="small"
                  error={!!errors[field.name as keyof User]}
                  helperText={
                    errors[field.name as keyof User]?.message as string
                  }
                />
              )}
            />
          </Grid>
        ))}
      </Grid>

      <Stack
        direction="row"
        spacing={2}
        useFlexGap
        flexWrap="wrap"
        sx={{ mt: 3 }}
      >
        <Button
          type="submit"
          variant="contained"
          startIcon={loading ? <CircularProgress size={20} /> : <SaveIcon />}
          disabled={loading}
        >
          {loading ? "Saving..." : "Save User"}
        </Button>
        <Button
          type="button"
          variant="outlined"
          startIcon={<ClearIcon />}
          onClick={handleReset}
          disabled={loading}
        >
          Clear
        </Button>
        {defaultValues && onCancel && (
          <Button
            type="button"
            variant="outlined"
            color="secondary"
            startIcon={<CloseIcon />}
            onClick={onCancel}
            disabled={loading}
          >
            Cancel Edit
          </Button>
        )}
      </Stack>
    </Box>
  );
}
