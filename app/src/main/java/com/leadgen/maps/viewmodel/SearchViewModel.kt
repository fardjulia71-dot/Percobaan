package com.leadgen.maps.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.ViewModelProvider
import androidx.lifecycle.viewModelScope
import com.leadgen.maps.data.PlaceResult
import com.leadgen.maps.data.PlacesRepository
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

data class SearchUiState(
    val keyword: String = "",
    val location: String = "",
    val results: List<PlaceResult> = emptyList(),
    val isLoading: Boolean = false,
    val error: String? = null
)

class SearchViewModel(
    private val repository: PlacesRepository
) : ViewModel() {

    private val _uiState = MutableStateFlow(SearchUiState())
    val uiState: StateFlow<SearchUiState> = _uiState.asStateFlow()

    fun onKeywordChange(value: String) =
        _uiState.update { it.copy(keyword = value) }

    fun onLocationChange(value: String) =
        _uiState.update { it.copy(location = value) }

    fun search() {
        val state = _uiState.value
        if (state.keyword.isBlank() || state.location.isBlank()) {
            _uiState.update { it.copy(error = "Please enter both keyword and location") }
            return
        }
        _uiState.update { it.copy(isLoading = true, error = null) }

        viewModelScope.launch {
            repository.searchLeads(state.keyword, state.location)
                .onSuccess { list ->
                    _uiState.update { it.copy(isLoading = false, results = list, error = null) }
                }
                .onFailure { t ->
                    _uiState.update {
                        it.copy(
                            isLoading = false,
                            results = emptyList(),
                            error = t.message ?: "Unknown error"
                        )
                    }
                }
        }
    }

    class Factory(private val repository: PlacesRepository) : ViewModelProvider.Factory {
        @Suppress("UNCHECKED_CAST")
        override fun <T : ViewModel> create(modelClass: Class<T>): T =
            SearchViewModel(repository) as T
    }
}
