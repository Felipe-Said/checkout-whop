export type AddressSuggestion = { placeId: string; label: string };
export type AddressDetails = {
  street?: string;
  number?: string;
  district?: string;
  city?: string;
  state?: string;
  zip?: string;
  country?: string;
};

export interface AddressAutocompleteProvider {
  autocomplete(query: string, locale: string): Promise<AddressSuggestion[]>;
  details(placeId: string): Promise<AddressDetails | null>;
}

class MockProvider implements AddressAutocompleteProvider {
  async autocomplete(query: string): Promise<AddressSuggestion[]> {
    if (!query) return [];
    return [{ placeId: "mock_1", label: `${query} Avenue, New York, US` }];
  }
  async details(): Promise<AddressDetails> {
    return {
      street: "5th Avenue",
      number: "711",
      city: "New York",
      state: "NY",
      zip: "10022",
      country: "US"
    };
  }
}

class MapboxProvider extends MockProvider {}
class GoogleProvider extends MockProvider {}

export function getAddressProvider(): AddressAutocompleteProvider {
  const provider = process.env.ADDRESS_PROVIDER;
  if (provider === "google") return new GoogleProvider();
  if (provider === "mapbox") return new MapboxProvider();
  return new MockProvider();
}
