# LeadGen Maps

Android app (Kotlin + Jetpack Compose) that generates business leads from
Google Maps using the **Places API (New)** Text Search endpoint.

## Features
- Input a **keyword** (e.g. `travel agent`) and **location** (e.g. `Bandung`).
- Calls `POST https://places.googleapis.com/v1/places:searchText`.
- Shows a list of results: business name, full address, phone number.
- Export all results to CSV (saved to `Downloads/`, share sheet opens).

## Architecture
- **MVVM** + Repository pattern, single Activity.
- `data/` — Retrofit service, DTOs, `PlacesRepository`.
- `viewmodel/` — `SearchViewModel` + `SearchUiState` (StateFlow).
- `ui/` — `SearchScreen`, `ResultItem` composables.
- `util/CsvExporter.kt` — writes CSV to Downloads via MediaStore (Q+).

## Setup
1. Clone and open in Android Studio (Giraffe+ / AGP 8.5+).
2. Enable **Places API (New)** in your Google Cloud project and create an API key.
3. Add the key to `gradle.properties`:
   ```properties
   PLACES_API_KEY=YOUR_API_KEY_HERE
   ```
   It is read into `BuildConfig.PLACES_API_KEY`.
4. Build & run on a device or emulator with internet access.

## API call
Headers:
- `X-Goog-Api-Key: <your key>`
- `X-Goog-FieldMask: places.displayName,places.formattedAddress,places.nationalPhoneNumber,places.internationalPhoneNumber`

Body:
```json
{ "textQuery": "{keyword} in {location}", "maxResultCount": 20 }
```

## Project structure
```
app/src/main/java/com/leadgen/maps/
├── MainActivity.kt
├── data/
│   ├── PlaceResult.kt          (domain + DTOs)
│   ├── PlacesApiService.kt     (Retrofit)
│   └── PlacesRepository.kt
├── ui/
│   ├── SearchScreen.kt
│   ├── ResultItem.kt
│   └── theme/Theme.kt
├── util/CsvExporter.kt
└── viewmodel/SearchViewModel.kt
```
