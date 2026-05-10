/** Domain model shown in the UI / exported to CSV. */
export interface PlaceResult {
  name: string;
  address: string;
  phone: string;
}

// ---------- Raw Places API (New) response shapes ----------

export interface PlaceDto {
  displayName?: { text?: string; languageCode?: string };
  formattedAddress?: string;
  nationalPhoneNumber?: string;
  internationalPhoneNumber?: string;
}

export interface SearchTextResponse {
  places?: PlaceDto[];
}
