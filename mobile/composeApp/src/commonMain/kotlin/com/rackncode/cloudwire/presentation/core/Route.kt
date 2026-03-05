package com.rackncode.cloudwire.presentation.core

import kotlinx.serialization.Serializable

interface Route {
    @Serializable
    data object LoginRoute: Route

    @Serializable
    data object LocationsRoute: Route
}