package com.leadgen.maps.data

import com.squareup.moshi.JsonClass

/**
 * Domain model shown in the UI and used for CSV export.
 */
data class PlaceResult(
    val name: String,
    val address: String,
    val phone: String
)

// ---------- Request ----------

@JsonClass(generateAdapter = true)
data class SearchTextRequest(
    val textQuery: String,
    val maxResultCount: Int = 20
)

// ---------- Response ----------

@JsonClass(generateAdapter = true)
data class SearchTextResponse(
    val places: List<PlaceDto>? = null
)

@JsonClass(generateAdapter = true)
data class PlaceDto(
    val displayName: DisplayName? = null,
    val formattedAddress: String? = null,
    val nationalPhoneNumber: String? = null,
    val internationalPhoneNumber: String? = null
) {
    fun toDomain(): PlaceResult = PlaceResult(
        name = displayName?.text.orEmpty(),
        address = formattedAddress.orEmpty(),
        phone = nationalPhoneNumber ?: internationalPhoneNumber ?: ""
    )
}

@JsonClass(generateAdapter = true)
data class DisplayName(
    val text: String? = null,
    val languageCode: String? = null
)
