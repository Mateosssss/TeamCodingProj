package com.rackncode.cloudwire.presentation.core.navigation

import kotlinx.serialization.Serializable

interface Route {
    @Serializable
    data object LoginRoute: Route

    @Serializable
    data object LocationsRoute: Route

    @Serializable
    data class ProjectRoute(val projectId: String): Route

    @Serializable
    data class FloorDetailsRoute(val floorId: String): Route

    @Serializable
    data object MainGraphRoute: Route

    @Serializable
    data object SettingsRoute: Route

    @Serializable
    data object ProfileRoute: Route
}