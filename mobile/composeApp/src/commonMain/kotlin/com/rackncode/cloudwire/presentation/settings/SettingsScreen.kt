package com.rackncode.cloudwire.presentation.settings

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.Help
import androidx.compose.material.icons.automirrored.filled.Message
import androidx.compose.material.icons.filled.AccountBox
import androidx.compose.material.icons.filled.Cloud
import androidx.compose.material.icons.filled.Language
import androidx.compose.material.icons.filled.Storage
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import cloudwire.composeapp.generated.resources.Res
import cloudwire.composeapp.generated.resources.about
import cloudwire.composeapp.generated.resources.account
import cloudwire.composeapp.generated.resources.help
import cloudwire.composeapp.generated.resources.language
import cloudwire.composeapp.generated.resources.log_out
import cloudwire.composeapp.generated.resources.messages
import cloudwire.composeapp.generated.resources.settings
import cloudwire.composeapp.generated.resources.tools
import com.rackncode.cloudwire.presentation.core.theme.darkBackground
import com.rackncode.cloudwire.presentation.core.theme.inputBackground
import com.rackncode.cloudwire.presentation.core.theme.lightBackground
import com.rackncode.cloudwire.presentation.core.theme.panels
import com.rackncode.cloudwire.presentation.settings.components.SettingsItem
import com.rackncode.cloudwire.presentation.settings.components.SettingsItemClass
import org.jetbrains.compose.resources.stringResource
import org.jetbrains.compose.ui.tooling.preview.Preview
import org.koin.compose.viewmodel.koinViewModel

@Composable
fun SettingsScreen(
    onAccountClick: () -> Unit,
    onMessageClick: () -> Unit,
    onToolsClick: () -> Unit,
    onLanguageClick: () -> Unit,
    onAboutClick: () -> Unit,
    onHelpClick: () -> Unit,
    viewModel: SettingsViewModel = koinViewModel()
){
    Scaffold(
        containerColor = darkBackground,
        contentColor = lightBackground
    ) { paddingValues ->
        val settingsItems: List<SettingsItemClass> = listOf(
            SettingsItemClass(
                Icons.Default.AccountBox,
                stringResource(Res.string.account),
                onAccountClick
            ),
            SettingsItemClass(
                Icons.AutoMirrored.Filled.Message,
                stringResource(Res.string.messages),
                onMessageClick
            ),
            SettingsItemClass(
                Icons.Default.Storage,
                stringResource(Res.string.tools),
                onToolsClick
            ),
            SettingsItemClass(
                Icons.Default.Language,
                stringResource(Res.string.language),
                onLanguageClick
            ),
            SettingsItemClass(
                Icons.Default.Cloud,
                stringResource(Res.string.about),
                onAboutClick
            ),
            SettingsItemClass(
                Icons.AutoMirrored.Filled.Help,
                stringResource(Res.string.help),
                onHelpClick
            ),
        )

        Column(
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.Center,
            modifier = Modifier
                .padding(paddingValues)
                .padding(horizontal = 32.dp)
                .fillMaxSize()
        ) {
            Text(
                text = stringResource(Res.string.settings),
                style = MaterialTheme.typography.displayMedium,
                fontWeight = FontWeight.Bold
            )
            Spacer(modifier = Modifier.size(32.dp))
            Column(
                Modifier
                    .clip(RoundedCornerShape(16.dp))
                    .background(color = panels.copy(alpha = 0.16f))
                    .padding(vertical = 24.dp),
                horizontalAlignment = Alignment.CenterHorizontally
            ){
                settingsItems.forEach { itemClass ->
                    SettingsItem(
                        icon = {
                            Icon(
                                imageVector = itemClass.icon,
                                null,
                                modifier = Modifier.size(44.dp)
                            )
                        },
                        label = itemClass.label,
                        onButtonClick = itemClass.onButtonClick,
                        modifier = Modifier
                            .clickable{
                                itemClass.onButtonClick()
                            }
                            .padding(horizontal = 24.dp)
                    )
                    Spacer(Modifier.size(16.dp))
                }
                Button(
                    onClick = {
                        viewModel.onLogoutClick()
                    },
                    colors = ButtonDefaults.buttonColors(
                        containerColor = inputBackground
                    ),
                    shape = RoundedCornerShape(16.dp),
                    modifier = Modifier
                        .size(width = 192.dp, height = 48.dp)
                ){
                    Text(
                        text = stringResource(Res.string.log_out).uppercase(),
                        fontWeight = FontWeight.Bold,
                        style = MaterialTheme.typography.bodyLarge
                    )
                }
            }
        }
    }
}

@Preview
@Composable
fun SettingsPreview(){
    MaterialTheme {
        SettingsScreen(
            onAccountClick = {},
            onMessageClick = {},
            onToolsClick = {},
            onLanguageClick = {},
            onAboutClick = {},
            onHelpClick = {},
        )
    }
}