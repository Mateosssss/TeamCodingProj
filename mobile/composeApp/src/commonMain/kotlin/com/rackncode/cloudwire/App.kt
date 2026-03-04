package com.rackncode.cloudwire

import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.*
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import com.rackncode.cloudwire.presentation.core.Route
import com.rackncode.cloudwire.presentation.locations.LocationsScreen
import com.rackncode.cloudwire.presentation.login.LoginScreen

@Composable
fun App() {
    val navController = rememberNavController()

    MaterialTheme {
        NavHost(
            navController = navController,
            startDestination = Route.LoginRoute
        ){
            composable<Route.LoginRoute> {
                LoginScreen(
                    onSuccessfulLogin = {
                        navController.navigate(Route.LocationsRoute){
                            popUpTo<Route.LoginRoute> { inclusive = true }
                        }
                    },
                    onForgotPasswordClick = {}
                )
            }
            composable<Route.LocationsRoute> {
                LocationsScreen(
                    onGenerateDocumentationClick = {},
                    onLocationItemClick = {}
                )
            }
        }

    }
}