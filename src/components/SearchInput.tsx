import type { ChangeEvent } from "react";
import { useURLQuery } from "../utils/hooks/useURLQuery";
import { debounce } from "../utils/debounce";
import { SearchIcon } from "./SearchIcon";

type TSearchInputProps = {
  defaultValue?: string;
  paramName: string;
};

export const SearchInput = ({ paramName, defaultValue }: TSearchInputProps) => {
  const { setQuery } = useURLQuery(paramName);

  const debouncedSetQuery = debounce(setQuery, 300);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    debouncedSetQuery(value);
  };

  return (
    <div className="search-input-container">
      <SearchIcon />
      <input
        autoFocus
        className="search-input"
        type="text"
        placeholder="Search..."
        onChange={handleInputChange}
        defaultValue={defaultValue}
        name="search"
        id="search"
      />
    </div>
  );
};
