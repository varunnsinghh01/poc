import { useForm } from "react-hook-form";
import { TextField, Button, Select, MenuItem, InputLabel, FormControl } from "@mui/material";

const RoleForm = ({ onSubmit }) => {
  const { register, handleSubmit } = useForm();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <TextField fullWidth label="Role Name" {...register("roleName")} margin="normal" />
      <FormControl fullWidth margin="normal">
        <InputLabel>Menus</InputLabel>
        <Select multiple {...register("menus")}>
          <MenuItem value="dashboard">Dashboard</MenuItem>
          <MenuItem value="sites">Sites</MenuItem>
          <MenuItem value="customers">Customers</MenuItem>
          <MenuItem value="roles">Roles</MenuItem>
        </Select>
      </FormControl>
      <Button type="submit" variant="contained">Save</Button>
    </form>
  );
};

export default RoleForm;
