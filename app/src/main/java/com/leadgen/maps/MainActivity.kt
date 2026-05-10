package com.leadgen.maps

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.viewModels
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.Surface
import androidx.compose.ui.Modifier
import com.leadgen.maps.data.PlacesApiService
import com.leadgen.maps.data.PlacesRepository
import com.leadgen.maps.ui.SearchScreen
import com.leadgen.maps.ui.theme.LeadGenMapsTheme
import com.leadgen.maps.viewmodel.SearchViewModel

class MainActivity : ComponentActivity() {

    private val repository by lazy {
        PlacesRepository(
            api = PlacesApiService.create(),
            apiKey = BuildConfig.PLACES_API_KEY
        )
    }

    private val viewModel: SearchViewModel by viewModels {
        SearchViewModel.Factory(repository)
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            LeadGenMapsTheme {
                Surface(modifier = Modifier.fillMaxSize()) {
                    SearchScreen(viewModel = viewModel)
                }
            }
        }
    }
}
