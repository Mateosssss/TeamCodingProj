package com.rackncode.cloudwire.presentation.core.navigation

import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AccountCircle
import androidx.compose.material.icons.filled.Home
import androidx.compose.material.icons.filled.Settings
import androidx.compose.material3.Icon
import androidx.compose.ui.graphics.vector.ImageVector

data class BottomNavItem(
    val title: String,
    val icon: ImageVector,
    val route: Route
)

val bottomNavItems = listOf(
    BottomNavItem(
        title = "Profile",
        icon = Icons.Filled.AccountCircle,
        route = Route.ProfileRoute
    ),
    BottomNavItem(
        title = "Home",
        icon = Icons.Filled.Home,
        route = Route.LocationsRoute
    ),
    BottomNavItem(
        title = "Settings",
        icon = Icons.Filled.Settings,
        route = Route.SettingsRoute
    )
)