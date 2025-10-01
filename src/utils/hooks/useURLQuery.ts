import React from "react";

if (typeof window !== "undefined") {
  const replaceState = window.history.replaceState;

  window.history.replaceState = function (...args) {
    const result = replaceState.apply(history, args);
    window.dispatchEvent(
      new CustomEvent("locationchange", {
        detail: { url: window.location.href },
      })
    );
    return result;
  };
}

const getSearchParam = (url: string, paramName: string) => {
  if (!url || !paramName) {
    return undefined;
  }

  const _url = new URL(url);
  return _url.searchParams.get(paramName) || undefined;
};

export const useURLQuery = (paramName: string) => {
  const [currentQueryValue, setCurrentQueryValue] = React.useState<
    string | undefined
  >(getSearchParam(window?.location.href, paramName));

  const handleHistoryChange = (e: Event) => {
    const queryValue = getSearchParam(
      (e as CustomEvent<{ url: string }>).detail.url,
      paramName
    );

    setCurrentQueryValue(queryValue);
  };

  React.useEffect(() => {
    window.addEventListener("locationchange", handleHistoryChange);

    return () => {
      window.removeEventListener("locationchange", handleHistoryChange);
    };
  }, []);

  const setQuery = (value: string) => {
    const url = new URL(window.location.href);
    if (value) {
      url.searchParams.set(paramName, value);
    } else {
      url.searchParams.delete(paramName);
    }
    window.history.replaceState({}, "", url.toString());
  };

  return { setQuery, currentQueryValue };
};
