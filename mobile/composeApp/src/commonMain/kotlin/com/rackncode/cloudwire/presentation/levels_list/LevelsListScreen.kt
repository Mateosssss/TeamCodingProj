package com.rackncode.cloudwire.presentation.levels_list

import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.IntrinsicSize
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AddCircle
import androidx.compose.material.icons.filled.FilterAlt
import androidx.compose.material.icons.filled.KeyboardArrowDown
import androidx.compose.material3.Button
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import cloudwire.composeapp.generated.resources.Res
import cloudwire.composeapp.generated.resources.generate_documentation
import cloudwire.composeapp.generated.resources.location_details
import com.rackncode.cloudwire.presentation.components.DefaultTopBar
import com.rackncode.cloudwire.presentation.core.theme.darkBackground
import com.rackncode.cloudwire.presentation.core.theme.lightBackground
import com.rackncode.cloudwire.presentation.projects_list.components.ProjectItem
import org.jetbrains.compose.resources.stringResource
import org.koin.compose.viewmodel.koinViewModel

@Composable
fun ProjectDetailsScreen(
    projectId: String,
    onLocationDetailsClick: () -> Unit,
    onGenerateDocumentationClick: () -> Unit,
    onFloorItemClick: (String) -> Unit,
    viewModel: ProjectDetailsViewModel = koinViewModel()
){
    var isDropdownNavVisible by remember { mutableStateOf(false) }

    val state by viewModel.state.collectAsState()

    LaunchedEffect(Unit){
        viewModel.loadFloors(projectId)
    }

    Scaffold(
        containerColor = darkBackground,
        contentColor = lightBackground,
        modifier = Modifier.fillMaxSize(),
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
                            text = stringResource(Res.string.location_details)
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
                            .height(IntrinsicSize.Min),
                        horizontalArrangement = Arrangement.Center,
                        verticalAlignment = Alignment.CenterVertically
                    ){
                        Box(
                            modifier = Modifier
                                .weight(1f)
                                .fillMaxHeight()
                                .clickable{
                                    onLocationDetailsClick()
                                }
                                .padding(16.dp),
                            contentAlignment = Alignment.Center
                        ){
                            Text(
                                text = stringResource(Res.string.location_details),
                                textAlign = TextAlign.Center
                            )
                        }
                        Box(
                            modifier = Modifier
                                .weight(1f)
                                .fillMaxHeight()
                                .clickable{
                                    onGenerateDocumentationClick()
                                }
                                .padding(16.dp),
                            contentAlignment = Alignment.Center
                        ){
                            Text(
                                text = stringResource(Res.string.generate_documentation),
                                textAlign = TextAlign.Center
                            )
                        }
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
    ) { paddingValues ->
        when {
            state.isLoading -> {
                CircularProgressIndicator()
            }
            state.error != null -> {
                Column(
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.Center,
                    modifier = Modifier.fillMaxSize()
                ) {
                    Text(text = state.error!!, color = MaterialTheme.colorScheme.error)
                    Spacer(modifier = Modifier.height(8.dp))
                    Button(onClick = { viewModel.loadFloors(projectId) }) {
                        Text("Retry")
                    }
                }
            }
            state.floors.isEmpty() -> {
                Text("No projects found")
            }
            else -> {
                LazyColumn(
                    modifier = Modifier
                        .padding(paddingValues)
                        .padding(horizontal = 24.dp, vertical = 16.dp)
                        .fillMaxWidth(),
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.spacedBy(16.dp)
                ) {
                    items(state.floors){ item ->
                        ProjectItem(
                            title = item.floorNumber.toString(),
                            progress = 0,
                            information = item.technicalDescription,
                            onItemClick = {
                                onFloorItemClick(item.id)
                            },
                            modifier = Modifier
                                .fillMaxWidth()
                        )
                    }
                }
            }
        }
    }
}