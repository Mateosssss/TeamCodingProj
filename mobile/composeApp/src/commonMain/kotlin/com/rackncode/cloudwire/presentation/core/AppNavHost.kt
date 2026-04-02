package com.rackncode.cloudwire.presentation.core

import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.tween
import androidx.compose.animation.slideInHorizontally
import androidx.compose.animation.slideOutHorizontally
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import androidx.navigation.toRoute
import com.rackncode.cloudwire.data.auth.SessionManager
import com.rackncode.cloudwire.presentation.core.navigation.Route
import com.rackncode.cloudwire.presentation.floor_details.FloorDetailsScreen
import com.rackncode.cloudwire.presentation.login.LoginScreen
import com.rackncode.cloudwire.presentation.project_details.ProjectDetailsScreen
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
            startDestination = startDestination,
            enterTransition = {
                slideInHorizontally(
                    initialOffsetX = { it },
                    animationSpec = tween(400, easing = FastOutSlowInEasing)
                )
            },
            exitTransition = {
                slideOutHorizontally(
                    targetOffsetX = { -it / 3 },
                    animationSpec = tween(400, easing = FastOutSlowInEasing)
                )
            },
            popEnterTransition = {
                slideInHorizontally(
                    initialOffsetX = { -it / 3 },
                    animationSpec = tween(400, easing = FastOutSlowInEasing)
                )
            },
            popExitTransition = {
                slideOutHorizontally(
                    targetOffsetX = { it },
                    animationSpec = tween(400, easing = FastOutSlowInEasing)
                )
            }
        ){
            composable<Route.LoginRoute> {
                LoginScreen(
                    onSuccessfulLogin = {
                        navController.navigate(Route.MainGraphRoute){
                            popUpTo<Route.LoginRoute> { inclusive = true }
                        }
                    },
                    onForgotPasswordClick = {} //TODO: Add forgot password functionality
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
                ProjectDetailsScreen(
                    args.projectId,
                    onLocationDetailsClick = {}, //TODO: Add location details functionality
                    onGenerateDocumentationClick = {}, //TODO: Add generate documentation functionality
                    onFloorItemClick = { floorId ->
                        navController.navigate(Route.FloorDetailsRoute(floorId))
                    }
                )
            }
            composable<Route.FloorDetailsRoute> { backStackEntry ->
                val args = backStackEntry.toRoute<Route.FloorDetailsRoute>()
                FloorDetailsScreen(
                    args.floorId,
                    onRoomItemClick = {}, //TODO: Add room item click functionality
                    onLevelDetailsClick = {}, //TODO: Add level details functionality
                    onGenerateDocumentationClick = {} //TODO: Add generate documentation functionality
                )
            }
        }

    }
}