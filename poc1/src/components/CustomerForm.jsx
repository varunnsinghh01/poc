import { useForm } from "react-hook-form";
import { TextField, Button, MenuItem, Select, InputLabel, FormControl } from "@mui/material";

const CustomerForm = ({ onSubmit }) => {
  const { register, handleSubmit } = useForm();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <TextField fullWidth label="Full Name" {...register("fullName")} margin="normal" />
      <TextField fullWidth label="Email" {...register("email")} margin="normal" />
      <TextField fullWidth label="Phone" {...register("phone")} margin="normal" />
      <FormControl fullWidth margin="normal">
        <InputLabel>Role</InputLabel>
        <Select {...register("role")}>
          <MenuItem value="admin">Admin</MenuItem>
          <MenuItem value="customer">Customer</MenuItem>
        </Select>
      </FormControl>
      <TextField fullWidth label="City" {...register("city")} margin="normal" />
      <Button type="submit" variant="contained">Save</Button>
    </form>
  );
};

export default CustomerForm;
