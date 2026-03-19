package com.rackncode.cloudwire.presentation.project_details

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.rackncode.cloudwire.domain.model.Floor
import com.rackncode.cloudwire.domain.usecase.GetFloorsByProjectIdUseCase
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

data class ProjectDetailsState(
    val isLoading: Boolean = true,
    val floors: List<Floor> = emptyList(),
    val error: String? = null
)

class ProjectDetailsViewModel(
    private val getFloorsByProjectId: GetFloorsByProjectIdUseCase
) : ViewModel() {
    private val _state = MutableStateFlow(ProjectDetailsState())
    val state: StateFlow<ProjectDetailsState> = _state.asStateFlow()

    fun loadFloors(projectId: String){
        viewModelScope.launch {
            _state.value = _state.value.copy(isLoading = true, error = null)

            getFloorsByProjectId(projectId).fold(
                onSuccess = { floors ->
                    _state.value = _state.value.copy(
                        isLoading = false,
                        floors = floors
                    )
                },
                onFailure = { exception ->
                    _state.value = _state.value.copy(
                        isLoading = false,
                        error = exception.message ?: "Failed to load floors"
                    )
                    println(exception.message)
                }
            )
        }
    }
}