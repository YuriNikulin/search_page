import React from "react";
import { useFetchData } from "../utils/hooks/useFetchData";
import { getData } from "../utils/mockServer";

import { Loader } from "./Loader";

type TSearchResultsProps = {
  searchQuery?: string;
};

export const SearchResults = ({ searchQuery }: TSearchResultsProps) => {
  const fetchDataParams = React.useMemo(() => {
    return {
      queryParams: { q: searchQuery },
      dataFetcher: getData,
    };
  }, [searchQuery]);

  const { data, isPending, currentQuery, isFirstRender } =
    useFetchData(fetchDataParams);

  return (
    <div>
      {isPending && <Loader />}
      {!!data.length &&
        data.map((country) => {
          return (
            <div className="search-result" key={country.name}>
              <h3 className="search-result__title">{country.name}</h3>
              <div className="search-result-section">
                <span className="search-result__field">Capital:</span>
                <span className="search-result__value">{country.capital}</span>
              </div>
              <div className="search-result-section">
                <span className="search-result__field">Population:</span>
                <span className="search-result__value">
                  {country.population}
                </span>
              </div>
              <div className="search-result-section">
                <span className="search-result__field">Languages:</span>
                <span className="search-result__value">
                  {country.languages.join(", ")}
                </span>
              </div>
            </div>
          );
        })}
      {!isFirstRender && !currentQuery && !isPending && (
        <p className="search-info">Start typing to see the results</p>
      )}
      {!isFirstRender && !!currentQuery && !data.length && !isPending && (
        <p className="search-info">No results found</p>
      )}
    </div>
  );
};
