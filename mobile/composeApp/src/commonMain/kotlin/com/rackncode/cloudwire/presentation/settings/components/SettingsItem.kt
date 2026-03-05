package com.rackncode.cloudwire.presentation.settings.components

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.size
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ChevronRight
import androidx.compose.material.icons.filled.VerifiedUser
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import cloudwire.composeapp.generated.resources.Res
import cloudwire.composeapp.generated.resources.settings
import com.rackncode.cloudwire.presentation.core.theme.lightBackground
import org.jetbrains.compose.resources.stringResource
import org.jetbrains.compose.ui.tooling.preview.Preview

@Composable
fun SettingsItem(
    icon: @Composable (() -> Unit),
    label: String,
    onButtonClick: () -> Unit,
    contentDescription: String? = null,
    modifier: Modifier = Modifier
){
    Row(
        modifier = modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically
    ){
        icon()
        Text(
            text = label,
            color = lightBackground,
            style = MaterialTheme.typography.titleLarge
        )
        IconButton(
            onClick = onButtonClick
        ){
            Icon(
                Icons.Default.ChevronRight,
                contentDescription,
                Modifier.size(32.dp),
                tint = lightBackground
            )
        }
    }
}

@Preview
@Composable
fun SettingsItemPreview(){
    MaterialTheme {
        SettingsItem(
            icon = {Icon(
                Icons.Default.VerifiedUser,
                null,
                tint = lightBackground
            )},
            label = stringResource(Res.string.settings),
            onButtonClick = {}
        )
    }
}