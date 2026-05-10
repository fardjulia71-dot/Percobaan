import type { PlaceDto, PlaceResult, SearchTextResponse } from '../types';

const ENDPOINT = 'https://places.googleapis.com/v1/places:searchText';

const FIELD_MASK = [
  'places.displayName',
  'places.formattedAddress',
  'places.nationalPhoneNumber',
  'places.internationalPhoneNumber',
].join(',');

function dtoToDomain(p: PlaceDto): PlaceResult {
  return {
    name: p.displayName?.text ?? '',
    address: p.formattedAddress ?? '',
    phone: p.nationalPhoneNumber ?? p.internationalPhoneNumber ?? '',
  };
}

/**
 * Calls the Google Places API (New) Text Search endpoint.
 * Throws on HTTP errors (message includes status + server text).
 */
export async function searchPlaces(params: {
  apiKey: string;
  keyword: string;
  location: string;
  maxResultCount?: number;
}): Promise<PlaceResult[]> {
  const { apiKey, keyword, location, maxResultCount = 20 } = params;

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': apiKey,
      'X-Goog-FieldMask': FIELD_MASK,
    },
    body: JSON.stringify({
      textQuery: `${keyword.trim()} in ${location.trim()}`,
      maxResultCount,
    }),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Places API ${res.status}: ${text || res.statusText}`);
  }

  const data = (await res.json()) as SearchTextResponse;
  return (data.places ?? []).map(dtoToDomain);
}
