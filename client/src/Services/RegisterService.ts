import { useMutation } from "@tanstack/react-query"
import { register } from "../ApiUtility/authServices"

export const useRegister = () => {
    return useMutation({
        mutationFn:register,
    })
}

