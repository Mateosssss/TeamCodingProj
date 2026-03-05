package com.rackncode.cloudwire.data.auth

import com.rackncode.cloudwire.data.core.TokenProvider
import kotlinx.coroutines.flow.MutableSharedFlow
import kotlinx.coroutines.flow.asSharedFlow

class SessionManager(
    private val tokenProvider: TokenProvider
) {
    private val _logoutEvent = MutableSharedFlow<Unit>(extraBufferCapacity = 1)
    val logoutEvent = _logoutEvent.asSharedFlow()

    suspend fun logout(){
        tokenProvider.clearTokens()

        _logoutEvent.tryEmit(Unit)
    }
}