import { useGetMeQuery } from "../api/userApi";

export function useAuth() {
    const { data, isLoading: isUserLoading, isError } = useGetMeQuery();

    let user = null;

    if(!isError && data) {
        user = data;
    }

    return { user, isLoading };
}