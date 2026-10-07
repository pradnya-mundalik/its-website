import {
  getCountries,
  type CountryCode,
} from "libphonenumber-js";

export const countries: CountryCode[] = [
  "US",
  ...getCountries().filter(
    (country) => country !== "US"
  ),
];

export const getCountryName = (
  country: CountryCode
) => {
  try {
    const regionNames = new Intl.DisplayNames(
      ["en"],
      {
        type: "region",
      }
    );

    return regionNames.of(country) ?? country;
  } catch {
    return country;
  }
};