package com.rackncode.cloudwire.presentation.locations

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.rackncode.cloudwire.domain.model.Project
import com.rackncode.cloudwire.domain.usecase.GetProjectsUseCase
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch
import kotlin.time.Clock

data class ProjectListState(
    val isLoading: Boolean = true,
    val projects: List<Project> = emptyList(),
    val error: String? = null
)

class ProjectListViewModel(
    private val getProjectsUseCase: GetProjectsUseCase
) : ViewModel() {
    private val _state = MutableStateFlow(ProjectListState())
    val state: StateFlow<ProjectListState> = _state.asStateFlow()

    init {
        loadProjects()
    }

    fun loadProjects() {
        viewModelScope.launch {
            _state.value = _state.value.copy(isLoading = true, error = null)

            getProjectsUseCase().fold(
                onSuccess = { projects ->
                    _state.value = _state.value.copy(
                        isLoading = false,
                        projects = projects
                    )
                },
                onFailure = { exception ->
                    _state.value = _state.value.copy(
                        isLoading = false,
                        error = exception.message ?: "Failed to load projects"
                    )
                    println(exception.message)
                }
            )
        }
    }
}