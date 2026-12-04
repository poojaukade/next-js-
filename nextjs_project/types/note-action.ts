export type ActionState = {
  success: boolean;
  message: string;
  errors?: {
    title?: string[];
    description?: string[];
  };
};

export const initialState: ActionState = {
  success: false,
  message: "",
};