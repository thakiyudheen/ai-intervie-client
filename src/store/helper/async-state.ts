export interface AsyncState<T> {
  isLoading: boolean;
  error: string | null;
  data: T;
}

export const createAsyncState = <T>(data: T): AsyncState<T> => ({
  isLoading: false,
  error: null,
  data,
});

export const setPending = <T>(state: AsyncState<T>) => {
  state.isLoading = true;
  state.error = null;
};

export const setSuccess = <T>(state: AsyncState<T>, payload: T) => {
  state.isLoading = false;
  state.data = payload;
};

export const setError = <T>(state: AsyncState<T>, error: string | unknown) => {
  state.isLoading = false;
  state.error = (error as string) || "Something went wrong";
};
