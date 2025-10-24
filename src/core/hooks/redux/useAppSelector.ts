import { useSelector } from "react-redux";
import type { RootState } from "@/core/types";

export const useAppSelector = useSelector.withTypes<RootState>();
