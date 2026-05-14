import { useDispatch } from "react-redux";
import { setSyncing } from "../redux/slice/setupSlice";
import { getLastSyncTime } from "../functions/databaseSetup";
import { useLazySubjectQuery } from "../redux/store/request";

export const useSyncCloud = () => {
  const dispatch = useDispatch();
  const [getSubject] = useLazySubjectQuery();

  const dateCheck = (localDate, cloudDate) => {
    const local = new Date(localDate);
    const cloud = new Date(cloudDate);
    return cloud > local;
  };

  const syncCloud = async () => {
    try {
      dispatch(setSyncing(true));
      const localSubject = await getLastSyncTime("Subject", 1);
      const cloudSubject = await getSubject(localSubject?.accessCode).unwrap();

      console.log(cloudSubject);
    } catch (error) {
      console.log(error);
    } finally {
      dispatch(setSyncing(false));
    }
  };

  return { syncCloud };
};
