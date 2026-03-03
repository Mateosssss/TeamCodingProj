package com.rackncode.cloudwire.presentation.settings.components

import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.vector.ImageVector

data class SettingsItemClass(
    val icon: ImageVector,
    val label: String,
    val onButtonClick: () -> Unit
)
