package com.rackncode.cloudwire.presentation.outlets_list

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.rackncode.cloudwire.domain.model.Outlet
import com.rackncode.cloudwire.domain.model.Project
import com.rackncode.cloudwire.domain.usecase.GetOutletByRoomIdUseCase
import com.rackncode.cloudwire.presentation.projects_list.ProjectListState
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

data class OutletsListState(
    val isLoading: Boolean = true,
    val outlets: List<Outlet> = emptyList(),
    val error: String? = null
)

class OutletsListViewModel(
    private val getOutletByRoomIdUseCase: GetOutletByRoomIdUseCase,
) : ViewModel() {
    private val _state = MutableStateFlow(OutletsListState())
    val state: StateFlow<OutletsListState> = _state.asStateFlow()

    fun loadOutlets(roomId: String) {
        viewModelScope.launch {
            _state.value = _state.value.copy(isLoading = true, error = null)

            getOutletByRoomIdUseCase(roomId).fold(
                onSuccess = { outlets ->
                    _state.value = _state.value.copy(
                        isLoading = false,
                        outlets = outlets
                    )
                },
                onFailure = { exception ->
                    _state.value = _state.value.copy(
                        isLoading = false,
                        error = exception.message ?: "Failed to load outlets"
                    )
                    println(exception.message)
                }
            )
        }
    }
}