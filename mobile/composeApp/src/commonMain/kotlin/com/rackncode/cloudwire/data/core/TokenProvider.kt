package com.rackncode.cloudwire.data.core

interface TokenProvider {
    suspend fun getAccessToken(): String?
    suspend fun getRefreshToken(): String?
    fun saveTokens(accessToken: String, refreshToken: String)
    suspend fun clearTokens()
}