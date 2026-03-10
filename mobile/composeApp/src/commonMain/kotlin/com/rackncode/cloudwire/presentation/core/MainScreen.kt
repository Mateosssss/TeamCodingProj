package com.rackncode.cloudwire.presentation.core

import androidx.compose.animation.EnterTransition
import androidx.compose.animation.ExitTransition
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.NavigationBarItemColors
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.navigation.NavDestination.Companion.hasRoute
import androidx.navigation.NavDestination.Companion.hierarchy
import androidx.navigation.NavGraph.Companion.findStartDestination
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import com.rackncode.cloudwire.presentation.core.navigation.Route
import com.rackncode.cloudwire.presentation.core.navigation.bottomNavItems
import com.rackncode.cloudwire.presentation.core.theme.accent
import com.rackncode.cloudwire.presentation.core.theme.darkBackground
import com.rackncode.cloudwire.presentation.core.theme.lightBackground
import com.rackncode.cloudwire.presentation.locations.ProjectsScreen
import com.rackncode.cloudwire.presentation.project.ProjectScreen
import com.rackncode.cloudwire.presentation.settings.SettingsScreen

@Composable
fun MainScreen(
    onNavigateToProjectDetails: (String) -> Unit
){
    val tabNavController = rememberNavController()

    Scaffold(
        containerColor = darkBackground,
        bottomBar = {
            NavigationBar(
                containerColor = accent.copy(
                    alpha = 0.3F
                ),
                contentColor = lightBackground
            ) {
                val navBackStackEntry by tabNavController.currentBackStackEntryAsState()
                val currentDestination = navBackStackEntry?.destination

                bottomNavItems.forEach { item ->
                    val isSelected = currentDestination?.hierarchy?.any {
                        it.hasRoute(item.route::class)
                    } == true

                    NavigationBarItem(
                        selected = isSelected,
                        onClick = {
                            tabNavController.navigate(item.route) {
                                popUpTo(tabNavController.graph.findStartDestination().id) {
                                    saveState = true
                                }
                                launchSingleTop = true
                                restoreState = true
                            }
                        },
                        icon = {
                            Icon(
                                imageVector = item.icon,
                                contentDescription = item.title,
                                Modifier.size(28.dp)
                            )
                        },
                        alwaysShowLabel = false,
                        colors = NavigationBarItemColors(
                            selectedIconColor = lightBackground,
                            selectedTextColor = accent,
                            selectedIndicatorColor = accent,
                            unselectedIconColor = lightBackground,
                            unselectedTextColor = lightBackground,
                            disabledIconColor = MaterialTheme.colorScheme.primary,
                            disabledTextColor = MaterialTheme.colorScheme.primary
                        )
                    )
                }
            }
        },
        modifier = Modifier.fillMaxSize()
    ) { paddingValues ->
        NavHost(
            navController = tabNavController,
            startDestination = Route.LocationsRoute,
            modifier = Modifier
                .fillMaxSize()
                .padding(bottom = paddingValues.calculateBottomPadding()),
            enterTransition = { EnterTransition.None },
            exitTransition = { ExitTransition.None },
            popEnterTransition = { EnterTransition.None },
            popExitTransition = { ExitTransition.None }
        ) {

            composable<Route.LocationsRoute> {
                ProjectsScreen(
                    onProjectItemClick =  { projectId ->
                        onNavigateToProjectDetails(projectId)
                    },
                    onGenerateDocumentationClick = {}
                )
            }

            composable<Route.SettingsRoute> {
                SettingsScreen(
                    onAccountClick = {},
                    onMessageClick = {},
                    onToolsClick = {},
                    onLanguageClick = {},
                    onHelpClick = {},
                    onAboutClick = {}
                )
            }

            composable<Route.ProfileRoute> {

            }
        }
    }
}