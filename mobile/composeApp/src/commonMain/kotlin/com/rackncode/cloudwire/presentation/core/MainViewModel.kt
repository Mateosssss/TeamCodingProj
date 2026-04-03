package com.rackncode.cloudwire.presentation.core

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.rackncode.cloudwire.data.auth.SessionManager
import com.rackncode.cloudwire.data.core.TokenProvider
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

sealed interface AppState {
    data object Loading : AppState
    data object Authenticated : AppState
    data object Unauthenticated : AppState
}

class MainViewModel(
    private val tokenProvider: TokenProvider,
    private val sessionManager: SessionManager
) : ViewModel(){
    private val _state = MutableStateFlow<AppState>(AppState.Loading)
    val state: StateFlow<AppState> = _state.asStateFlow()

    init {
        checkAuthStatus()
        observeLogoutEvents()
    }

    private fun checkAuthStatus() {
        viewModelScope.launch {
            val token = tokenProvider.getAccessToken()

            if (!token.isNullOrBlank()) {
                _state.value = AppState.Authenticated
            } else {
                _state.value = AppState.Unauthenticated
            }
        }
    }

    private fun observeLogoutEvents() {
        viewModelScope.launch {
            sessionManager.logoutEvent.collect {
                _state.value = AppState.Unauthenticated
            }
        }
    }
}