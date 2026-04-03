package com.rackncode.cloudwire.data.core

interface TokenProvider {
    suspend fun getAccessToken(): String?
    suspend fun getRefreshToken(): String?
    suspend fun getSessionId(): String?
    fun saveTokensAndSessionId(accessToken: String, refreshToken: String, sessionId: String)
    suspend fun clearTokens()
}