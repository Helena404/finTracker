import { api } from "../../../shared/api/http";
import type { LoginInput, RegisterInput } from "../model/schemas";

export const loginRequest = (data: LoginInput) =>
  api.post("/auth/login", data).then((res) => res.data);

export const registerRequest = (data: RegisterInput) =>
  api.post("/auth/register", data).then((res) => res.data);
