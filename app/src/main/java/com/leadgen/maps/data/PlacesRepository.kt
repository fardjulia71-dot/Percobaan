package com.leadgen.maps.data

class PlacesRepository(
    private val api: PlacesApiService,
    private val apiKey: String
) {
    /**
     * Performs a Places API (New) Text Search and returns a list of [PlaceResult].
     * The query is built as "{keyword} in {location}".
     */
    suspend fun searchLeads(keyword: String, location: String): Result<List<PlaceResult>> {
        return runCatching {
            val query = "${keyword.trim()} in ${location.trim()}"
            val response = api.searchText(
                apiKey = apiKey,
                body = SearchTextRequest(textQuery = query, maxResultCount = 20)
            )
            response.places
                ?.map { it.toDomain() }
                .orEmpty()
        }
    }
}
