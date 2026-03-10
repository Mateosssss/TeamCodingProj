package com.rackncode.cloudwire.presentation.core

import androidx.compose.material3.ColorScheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import androidx.navigation.toRoute
import com.rackncode.cloudwire.data.auth.SessionManager
import com.rackncode.cloudwire.presentation.core.navigation.Route
import com.rackncode.cloudwire.presentation.core.theme.accent
import com.rackncode.cloudwire.presentation.locations.ProjectsScreen
import com.rackncode.cloudwire.presentation.login.LoginScreen
import com.rackncode.cloudwire.presentation.project.ProjectScreen
import com.rackncode.cloudwire.presentation.settings.SettingsScreen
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
                        navController.navigate(Route.MainGraphRoute){
                            popUpTo<Route.LoginRoute> { inclusive = true }
                        }
                    },
                    onForgotPasswordClick = {}
                )
            }
            composable<Route.MainGraphRoute> {
                MainScreen(
                    onNavigateToProjectDetails = { projectId ->
                        navController.navigate(Route.ProjectRoute(projectId))
                    }
                )
            }
            composable<Route.ProjectRoute> { backStackEntry ->
                val args = backStackEntry.toRoute<Route.ProjectRoute>()
                ProjectScreen(
                    args.projectId,
                    onLocationDetailsClick = {},
                    onGenerateDocumentationClick = {},
                    onFloorItemClick = {}
                )
            }
        }

    }
}