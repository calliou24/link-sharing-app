import React, { useCallback, useEffect, useState } from "react";
import { UserType } from "../../../types/user";

type useHandleDetailsEditorProps = {
  user: UserType;
  handleUpdate: (user: UserType) => void;
};

const useHandleDetailsEditor = ({
  user,
  handleUpdate,
}: useHandleDetailsEditorProps) => {
  const [updatedUserData, setUpdatedUserData] = useState<UserType>(
    {} as UserType
  );

  const handleChangeUserData = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;

      setUpdatedUserData({
        ...updatedUserData,
        [name]: value,
      });
    },
    [updatedUserData]
  );

  const handleUpdateUserUpdatedData = useCallback(() => {
    handleUpdate(updatedUserData);
  }, [updatedUserData]);

  useEffect(() => {
    if (!updatedUserData.name && user.name) setUpdatedUserData(user);
  }, [user]);

  return {
    updatedUserData,
    handleChangeUserData,
    handleUpdateUserUpdatedData,
  };
};

export default useHandleDetailsEditor;
