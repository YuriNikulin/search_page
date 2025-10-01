import MOCK_COUNTRIES from "../mock/mockCountries.json";
import type { TSearchQueryParams } from "../types/common";

export const getData = async (queryParams: TSearchQueryParams) => {
  let fakeDelay = 500;

  // to check the race condition case
  if (queryParams.q && ["chi", "ind", "ir"].includes(queryParams.q)) {
    fakeDelay = 5000;
  }

  await new Promise((res) => {
    setTimeout(res, fakeDelay);
  });

  if (!queryParams.q) {
    return MOCK_COUNTRIES;
  }

  const queryLowercase = queryParams.q.toLowerCase();
  return MOCK_COUNTRIES.filter((country) => {
    return (
      country.name.toLowerCase().includes(queryLowercase) ||
      country.capital.toLowerCase().includes(queryLowercase)
    );
  });
};
