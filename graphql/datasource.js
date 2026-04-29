import { useMutation } from "@apollo/client";
import { CREATE_PROFILE } from "./Queries";

export const useCreateProfile = () => {
  const [createProfile, { data, loading, error, refetch }] =
    useMutation(CREATE_PROFILE);

  const createProfileHandler = async (profileInput) => {
    try {
      return await createProfile({
        variables: { profileInput },
      });
    } catch (error) {
      console.log(error);
    }
  };

  return [createProfileHandler, { data, loading, error, refetch }];
};
