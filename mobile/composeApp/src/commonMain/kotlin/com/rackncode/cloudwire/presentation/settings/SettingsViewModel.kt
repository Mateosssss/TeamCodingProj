package com.rackncode.cloudwire.presentation.settings

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.rackncode.cloudwire.data.auth.SessionManager
import kotlinx.coroutines.launch

class SettingsViewModel(
    private val sessionManager: SessionManager
) : ViewModel() {
    fun onLogoutClick(){
        viewModelScope.launch {
            sessionManager.logout()
        }
    }
}