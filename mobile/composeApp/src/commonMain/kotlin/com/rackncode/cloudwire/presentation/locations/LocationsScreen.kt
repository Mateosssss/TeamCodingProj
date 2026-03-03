package com.rackncode.cloudwire.presentation.locations

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.foundation.Indication
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AddCircle
import androidx.compose.material.icons.filled.FilterAlt
import androidx.compose.material.icons.filled.KeyboardArrowDown
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import cloudwire.composeapp.generated.resources.Res
import cloudwire.composeapp.generated.resources.generate_documentation
import cloudwire.composeapp.generated.resources.locations
import com.rackncode.cloudwire.domain.helpers.ProjectStatus
import com.rackncode.cloudwire.presentation.components.DefaultTopBar
import com.rackncode.cloudwire.presentation.core.darkBackground
import com.rackncode.cloudwire.presentation.core.lightBackground
import com.rackncode.cloudwire.presentation.locations.components.LocationItem
import com.rackncode.cloudwire.presentation.locations.components.LocationUIItem
import org.jetbrains.compose.resources.stringResource
import org.jetbrains.compose.ui.tooling.preview.Preview

@Composable
fun LocationsScreen(
    onGenerateDocumentationClick: () -> Unit,
    onLocationItemClick: () -> Unit
){
    var isDropdownNavVisible by remember { mutableStateOf(false) }
    val locationsList: List<LocationUIItem> = listOf(
        LocationUIItem(
            location = "Gdańsk, ul. Kwiatowa 1",
            status = ProjectStatus.IN_PROGRESS,
            progress = 30,
            information = "1 floor, 20 rooms: 2 days ago"
        ),
        LocationUIItem(
            location = "Wrocław, ul. Magazynowa 66",
            status = ProjectStatus.PLANNED,
            progress = 0,
            information = "3 floors, 120 rooms: 1 month ago"
        ),
    )

    Scaffold(
        containerColor = darkBackground,
        contentColor = lightBackground,
        topBar = {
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
                        horizontalArrangement = Arrangement.Center,
                        modifier = Modifier
                            .fillMaxWidth()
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
                        modifier = Modifier
                            .fillMaxWidth()
                            .clickable{
                                onGenerateDocumentationClick()
                            }
                            .padding(16.dp),
                        horizontalArrangement = Arrangement.Center
                    ){
                        Text(
                            text = stringResource(Res.string.generate_documentation)
                        )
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
            AnimatedVisibility(
                visible = isDropdownNavVisible
            ){

            }
        }
    ) { paddingValues ->
        LazyColumn(
            modifier = Modifier
                .padding(paddingValues)
                .padding(horizontal = 24.dp, vertical = 16.dp)
                .fillMaxWidth(),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            items(locationsList){ item ->
                LocationItem(
                    title = item.location,
                    status = item.status,
                    progress = item.progress,
                    information = item.information,
                    onItemClick = onLocationItemClick,
                    modifier = Modifier
                        .fillMaxWidth()
                )
            }
        }
    }
}

@Preview
@Composable
fun LocationsScreenPreview(){
    MaterialTheme {
        LocationsScreen(
            onLocationItemClick = {},
            onGenerateDocumentationClick = {}
        )
    }
}