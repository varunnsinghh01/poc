import { useForm } from "react-hook-form";
import { TextField, Button } from "@mui/material";

const SiteForm = ({ onSubmit }) => {
  const { register, handleSubmit } = useForm();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <TextField fullWidth label="Name" {...register("name")} margin="normal" />
      <TextField fullWidth label="Address" {...register("address")} margin="normal" />
      <TextField fullWidth label="City" {...register("city")} margin="normal" />
      <TextField fullWidth label="State" {...register("state")} margin="normal" />
      <TextField fullWidth label="Country" {...register("country")} margin="normal" />
      <TextField fullWidth label="Postal Code" {...register("postalCode")} margin="normal" />
      <Button type="submit" variant="contained">Save</Button>
    </form>
  );
};

export default SiteForm;
