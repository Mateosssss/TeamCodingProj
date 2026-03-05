package com.rackncode.cloudwire

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import com.rackncode.cloudwire.presentation.core.AppNavHost
import com.rackncode.cloudwire.presentation.core.AppState
import com.rackncode.cloudwire.presentation.core.MainViewModel
import com.rackncode.cloudwire.presentation.core.Route
import com.rackncode.cloudwire.presentation.locations.LocationsScreen
import com.rackncode.cloudwire.presentation.login.LoginScreen
import org.koin.compose.viewmodel.koinViewModel

@Composable
fun App(
    mainViewModel: MainViewModel = koinViewModel()
) {
    val appState by mainViewModel.state.collectAsState()

    when (appState) {
        is AppState.Loading -> {
            Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                CircularProgressIndicator()
            }
        }
        is AppState.Authenticated -> {
            AppNavHost(startDestination = Route.LocationsRoute)
        }
        is AppState.Unauthenticated -> {
            AppNavHost(startDestination = Route.LoginRoute)
        }
    }
}