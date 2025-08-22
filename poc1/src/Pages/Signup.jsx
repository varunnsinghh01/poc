import { useForm } from "react-hook-form";
import { TextField, Button, Container, Typography, Box, Checkbox, FormControlLabel } from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Signup = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/signup", data);
      console.log("Signup Success:", res.data);

      alert("Signup success! Please login.");
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.msg || "Signup failed");
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 10 }}>
        <Typography variant="h5">Signup</Typography>
        <form onSubmit={handleSubmit(onSubmit)}>
          <TextField fullWidth label="First Name" margin="normal" {...register("firstName", { required: "Required" })} />
          <TextField fullWidth label="Last Name" margin="normal" {...register("lastName")} />
          <TextField fullWidth label="Email" margin="normal" {...register("email", { required: "Email required" })} />
          <TextField fullWidth label="Password" type="password" margin="normal" {...register("password", { required: "Password required" })} />
          <TextField
            fullWidth
            label="Phone"
            margin="normal"
            {...register("phone", {
              required: "Phone required",
              pattern: { value: /^[6-9]\d{9}$/, message: "Invalid phone number" }
            })}
            error={!!errors.phone}
            helperText={errors.phone?.message}
          />
          <FormControlLabel
            control={<Checkbox {...register("robot", { required: true })} />}
            label="I am not a robot"
          />
          {errors.robot && <Typography color="error">Please verify</Typography>}
          <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>Signup</Button>
        </form>
      </Box>
    </Container>
  );
};

export default Signup;
