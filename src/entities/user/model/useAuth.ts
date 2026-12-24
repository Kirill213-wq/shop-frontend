import { useGetMeQuery } from "../api/userApi";

export function useAuth() {
	const { data, isLoading: isUserLoading, isError } = useGetMeQuery();
	const user = !isError && data ? data : null;

	return { user, isUserLoading };
}
