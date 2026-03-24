package com.rackncode.cloudwire.domain.model

import kotlinx.serialization.Serializable

@Serializable
data class TokenResponse(
    val accessToken: String,
    val refreshToken: String,
    val sessionId: String
)
