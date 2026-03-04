package com.rackncode.cloudwire.domain

import com.rackncode.cloudwire.domain.model.TokenResponse

interface AuthRepository {
    suspend fun login(email: String, password: String): Result<TokenResponse>
}