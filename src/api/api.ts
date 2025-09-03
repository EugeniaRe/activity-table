import { Activity } from "@/components/table/table";
import mockData from "@/data.json";

export const fetchUserActivity = async (): Promise<Activity> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockData);
    }, 500);
  });
};
