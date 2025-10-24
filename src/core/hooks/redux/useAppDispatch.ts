import { useDispatch } from "react-redux";
import type { AppDispatch } from "@/core/types";

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
