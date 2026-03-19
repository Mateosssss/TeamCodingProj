package com.rackncode.cloudwire.presentation.components

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.AnimatedVisibilityScope
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.RowScope
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AddCircle
import androidx.compose.material.icons.filled.FilterAlt
import androidx.compose.material.icons.filled.KeyboardArrowDown
import androidx.compose.material3.CenterAlignedTopAppBar
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBarDefaults
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import cloudwire.composeapp.generated.resources.Res
import cloudwire.composeapp.generated.resources.locations
import com.rackncode.cloudwire.presentation.core.theme.darkBackground
import com.rackncode.cloudwire.presentation.core.theme.lightBackground
import org.jetbrains.compose.resources.stringResource
import org.jetbrains.compose.ui.tooling.preview.Preview

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun DefaultTopBar(
    navigationButton: @Composable () -> Unit,
    title: @Composable () -> Unit,
    dropdownContent: @Composable AnimatedVisibilityScope.() -> Unit,
    trailingIcon: @Composable RowScope.() -> Unit,
    isDropdownVisible: Boolean
){
    Surface(
        color = darkBackground,
        shadowElevation = 8.dp
    ) {
        Column{
            CenterAlignedTopAppBar(
                title = title,
                navigationIcon = navigationButton,
                actions = trailingIcon,
                colors = TopAppBarDefaults.topAppBarColors(
                    containerColor = Color.Transparent,
                    titleContentColor = lightBackground,
                    actionIconContentColor = lightBackground,
                    navigationIconContentColor = lightBackground
                )
            )
            AnimatedVisibility(
                visible = isDropdownVisible,
                content = dropdownContent
            )
        }
    }
}

@Composable
@Preview
fun DefaultTopBarPreview(){
    var isDropdownNavVisible by remember { mutableStateOf(false) }
    MaterialTheme {
        DefaultTopBar(
            navigationButton = {
                IconButton(
                    onClick = {}
                ){
                    Icon(
                        Icons.Filled.AddCircle,
                        null
                    )
                }
            },
            title = {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    modifier = Modifier
                        .clickable{
                            isDropdownNavVisible = !isDropdownNavVisible
                        }
                ) {
                    Text(
                        text = stringResource(Res.string.locations)
                    )
                    IconButton(
                        onClick = {isDropdownNavVisible = !isDropdownNavVisible}
                    ){
                        Icon(
                            Icons.Default.KeyboardArrowDown,
                            null
                        )
                    }
                }
            },
            dropdownContent = {
                Row(
                    modifier = Modifier.fillMaxWidth()
                ){
                    Text("Dropdown", color = Color.Blue)
                }
            },
            trailingIcon = {
                IconButton(
                    onClick = {}
                ){
                    Icon(
                        Icons.Default.FilterAlt,
                        null
                    )
                }
            },
            isDropdownVisible = isDropdownNavVisible
        )
    }
}