package com.rackncode.cloudwire.presentation.core

import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.navigation.NavDestination
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import com.rackncode.cloudwire.data.auth.SessionManager
import com.rackncode.cloudwire.presentation.locations.LocationsScreen
import com.rackncode.cloudwire.presentation.login.LoginScreen
import org.koin.compose.koinInject

@Composable
fun AppNavHost(
    startDestination: Route,
    sessionManager: SessionManager = koinInject()
){
    val navController = rememberNavController()

    LaunchedEffect(Unit) {
        sessionManager.logoutEvent.collect {
            navController.navigate(Route.LoginRoute) {
                popUpTo(navController.graph.id) { inclusive = true }
            }
        }
    }

    MaterialTheme {
        NavHost(
            navController = navController,
            startDestination = startDestination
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