package com.rackncode.cloudwire.presentation.core

import kotlinx.serialization.Serializable

interface Route {
    @Serializable
    data object LoginRoute

    @Serializable
    data object LocationsRoute
}