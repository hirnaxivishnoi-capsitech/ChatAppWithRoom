import { useMutation } from "@tanstack/react-query";
import { login } from "../ApiUtility/authServices";
import { useDispatch } from "react-redux";
import { setUserData } from "../store/authSlice";

export const useLogin = () => {
  const dispatch = useDispatch();

  return useMutation({
    mutationFn: login,
    onSuccess: (data: any) => {
      if (data?.status) {
        dispatch(setUserData(data?.result));
      }
    },
  });
};
