package com.rackncode.cloudwire.presentation.locations

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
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
import androidx.compose.runtime.collectAsState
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
import com.rackncode.cloudwire.presentation.components.DefaultTopBar
import com.rackncode.cloudwire.presentation.core.theme.darkBackground
import com.rackncode.cloudwire.presentation.core.theme.lightBackground
import com.rackncode.cloudwire.presentation.locations.components.ProjectItem
import org.jetbrains.compose.resources.stringResource
import org.jetbrains.compose.ui.tooling.preview.Preview
import org.koin.compose.viewmodel.koinViewModel

@Composable
fun ProjectsScreen(
    onGenerateDocumentationClick: () -> Unit,
    onProjectItemClick: (String) -> Unit,
    viewModel: ProjectListViewModel = koinViewModel()
){
    var isDropdownNavVisible by remember { mutableStateOf(false) }

    val state by viewModel.state.collectAsState()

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
        }
    ) { paddingValues ->
        when {
            state.isLoading -> {
                CircularProgressIndicator()
            }
            state.error != null -> {
                Column(
                    horizontalAlignment = Alignment.CenterHorizontally
                ) {
                    Text(text = state.error!!, color = MaterialTheme.colorScheme.error)
                    Spacer(modifier = Modifier.height(8.dp))
                    Button(onClick = { viewModel.loadProjects() }) {
                        Text("Retry")
                    }
                }
            }
            state.projects.isEmpty() -> {
                Text("No projects found")
            }
            else -> {
                Text("No projects ffff.")

                LazyColumn(
                    modifier = Modifier
                        .padding(paddingValues)
                        .padding(horizontal = 24.dp, vertical = 16.dp)
                        .fillMaxWidth(),
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.spacedBy(16.dp)
                ) {
                    items(state.projects){ item ->
                        ProjectItem(
                            title = item.title,
                            progress = 0,
                            information = item.description,
                            onItemClick = {
                                onProjectItemClick(item.id)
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

@Preview
@Composable
fun LocationsScreenPreview(){
    MaterialTheme {
        ProjectsScreen(
            onProjectItemClick = {},
            onGenerateDocumentationClick = {}
        )
    }
}