package com.rackncode.cloudwire.data.core

import com.russhwolf.settings.Settings

class SettingsTokenProvider(
    private val settings: Settings
) : TokenProvider {
    companion object {
        private const val KEY_ACCESS_TOKEN = "access_token"
        private const val KEY_REFRESH_TOKEN = "refresh_token"
        private const val KEY_SESSION_ID = "session_id"
    }

    override suspend fun getAccessToken(): String? {
        return settings.getStringOrNull(KEY_ACCESS_TOKEN)
    }

    override suspend fun getRefreshToken(): String? {
        return settings.getStringOrNull(KEY_REFRESH_TOKEN)
    }

    override suspend fun getSessionId(): String? {
        return settings.getStringOrNull(KEY_SESSION_ID)
    }

    override fun saveTokensAndSessionId(accessToken: String, refreshToken: String, sessionId: String) {
        settings.putString(KEY_ACCESS_TOKEN, accessToken)
        settings.putString(KEY_REFRESH_TOKEN, refreshToken)
        settings.putString(KEY_SESSION_ID, sessionId)
    }

    override suspend fun clearTokens() {
        settings.remove(KEY_ACCESS_TOKEN)
        settings.remove(KEY_REFRESH_TOKEN)
        settings.remove(KEY_SESSION_ID)
    }
}