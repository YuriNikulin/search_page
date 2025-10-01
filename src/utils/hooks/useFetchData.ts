import React from "react";

import type { TSearchQueryParams } from "../../types/common";

export const useFetchData = <TData>({
  queryParams,
  dataFetcher,
}: {
  queryParams: TSearchQueryParams;
  dataFetcher: (queryParams: TSearchQueryParams) => Promise<TData>;
}) => {
  const currentPromise = React.useRef<Promise<TData> | null>(null);
  const [state, setState] = React.useState({
    data: [] as TData,
    isPending: false,
    isError: false,
    currentQuery: "" as string | undefined,
    isFirstRender: true,
  });

  const updateData = async (queryParams: TSearchQueryParams) => {
    if (!queryParams.q) {
      setState({
        data: [] as TData,
        isPending: false,
        isError: false,
        currentQuery: queryParams.q,
        isFirstRender: false,
      });
      currentPromise.current = null;
      return;
    }
    setState((prevState) => ({
      ...prevState,
      isPending: true,
      firstRender: false,
      currentQuery: queryParams.q,
    }));

    const promise = dataFetcher(queryParams);

    try {
      currentPromise.current = promise;
      const data = await promise;

      // normally, I would use fetch and AbortController
      // or a data-fetching library that would handle the race for me
      // but since mock client-side server is being used, I'm using this workaround instead to ignore outdated requests
      if (promise !== currentPromise.current) {
        console.log("the request is outdated, doing nothing");
        return;
      }
      setState((prevState) => ({
        ...prevState,
        data,
        isError: false,
        isPending: false,
      }));
    } catch (e) {
      if (promise !== currentPromise.current) {
        console.log("the request is outdated, doing nothing");
        return;
      }
      console.error(e);
      setState((prevState) => ({
        ...prevState,
        isError: true,
        isPending: false,
      }));
    }
  };

  React.useEffect(() => {
    updateData(queryParams);
  }, [queryParams]);

  return {
    data: state.data,
    isPending: state.isPending,
    isError: state.isError,
    currentQuery: state.currentQuery,
    isFirstRender: state.isFirstRender,
  };
};
