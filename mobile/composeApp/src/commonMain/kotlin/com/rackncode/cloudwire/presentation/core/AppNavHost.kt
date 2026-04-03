package com.rackncode.cloudwire.presentation.core

import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.tween
import androidx.compose.animation.slideInHorizontally
import androidx.compose.animation.slideOutHorizontally
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.navigation.NavController
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import androidx.navigation.toRoute
import com.rackncode.cloudwire.data.auth.SessionManager
import com.rackncode.cloudwire.presentation.core.navigation.Route
import com.rackncode.cloudwire.presentation.rooms_list.RoomsListScreen
import com.rackncode.cloudwire.presentation.login.LoginScreen
import com.rackncode.cloudwire.presentation.levels_list.LevelsListScreen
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
                        navController.navigateSingleTop(Route.MainGraphRoute){
                            popUpTo<Route.LoginRoute> { inclusive = true }
                        }
                    },
                    onForgotPasswordClick = {} //TODO: Add forgot password functionality
                )
            }
            composable<Route.MainGraphRoute> {
                MainScreen(
                    onNavigateToProjectDetails = { projectId ->
                        navController.navigateSingleTop(Route.ProjectRoute(projectId))
                    }
                )
            }
            composable<Route.ProjectRoute> { backStackEntry ->
                val args = backStackEntry.toRoute<Route.ProjectRoute>()
                LevelsListScreen(
                    args.projectId,
                    onLocationDetailsClick = {}, //TODO: Add location details functionality
                    onGenerateDocumentationClick = {}, //TODO: Add generate documentation functionality
                    onFloorItemClick = { floorId ->
                        navController.navigateSingleTop(Route.FloorDetailsRoute(floorId))
                    }
                )
            }
            composable<Route.FloorDetailsRoute> { backStackEntry ->
                val args = backStackEntry.toRoute<Route.FloorDetailsRoute>()
                RoomsListScreen(
                    args.floorId,
                    onRoomItemClick = {}, //TODO: Add room item click functionality
                    onLevelDetailsClick = {}, //TODO: Add level details functionality
                    onGenerateDocumentationClick = {} //TODO: Add generate documentation functionality
                )
            }
        }

    }
}

fun NavController.navigateSingleTop(route: Any, builder: androidx.navigation.NavOptionsBuilder.() -> Unit = {}) {
    navigate(route) {
        launchSingleTop = true
        builder()
    }
}