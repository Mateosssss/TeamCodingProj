package com.rackncode.cloudwire.presentation.core.utils

import androidx.compose.foundation.clickable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.composed
import kotlinx.coroutines.delay

/**
 * A [Modifier] extension that makes a component clickable but prevents multiple clicks
 * within a short period (500ms). This is useful for preventing multiple instances of the
 * same screen from being opened or multiple API calls from being triggered by rapid taps.
 *
 * @param enabled Controls the enabled state of the click surface.
 * @param onClickLabel Semantic / Accessibility label for the click action.
 * @param role The type of user interface element.
 * @param onClick The callback to be invoked when the component is clicked.
 *
 * @return A [Modifier] with the single-click behavior applied.
 */
fun Modifier.clickableSingle(
    enabled: Boolean = true,
    onClickLabel: String? = null,
    role: androidx.compose.ui.semantics.Role? = null,
    onClick: () -> Unit
) = composed {
    var clicked by remember { mutableStateOf(false) }
    
    LaunchedEffect(clicked) {
        if (clicked) {
            delay(500L)
            clicked = false
        }
    }
    
    this.clickable(
        enabled = enabled && !clicked,
        onClickLabel = onClickLabel,
        role = role,
        onClick = {
            clicked = true
            onClick()
        }
    )
}
