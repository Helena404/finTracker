import { useMutation } from "@tanstack/react-query";
import { loginRequest } from "../api/authApi";

export const useLogin = () => {
  return useMutation({
    mutationFn: loginRequest,
    onSuccess: ({ token, user }) => {
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      window.location.href = "/"; // редирект на главную
    },
  });
};
