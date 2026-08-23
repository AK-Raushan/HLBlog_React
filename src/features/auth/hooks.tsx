import { useMutation,useQuery } from "@tanstack/react-query";
import { login, getCurrentUser, createTURN } from "./api";

export const useLogin = () => {
  return useMutation({
    mutationFn: login,
  });
};

export const useTURN = () => {
  return useMutation({
    mutationFn: createTURN,
  });
};

export const useAuth = () => {
  return useQuery({
    queryKey: ["auth"],
    queryFn: getCurrentUser,
    retry: false,
  });
};