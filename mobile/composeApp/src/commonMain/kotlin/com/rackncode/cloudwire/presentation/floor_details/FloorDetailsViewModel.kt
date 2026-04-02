package com.rackncode.cloudwire.presentation.floor_details

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.rackncode.cloudwire.domain.model.Room
import com.rackncode.cloudwire.domain.usecase.GetRoomsByIdUseCase
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

data class FloorDetailsState(
    val isLoading: Boolean = true,
    val rooms: List<Room> = emptyList(),
    val error: String? = null
)

class FloorDetailsViewModel(
    private val getRoomsById: GetRoomsByIdUseCase
) : ViewModel() {
    private val _state = MutableStateFlow(FloorDetailsState())
    val state: StateFlow<FloorDetailsState> = _state.asStateFlow()

    fun loadRooms(floorId: String){
        viewModelScope.launch {
            _state.value = _state.value.copy(isLoading = true, error = null)

            getRoomsById(floorId).fold(
                onSuccess = { rooms ->
                    _state.value = _state.value.copy(
                        isLoading = false,
                        rooms = rooms
                    )
                    },
                onFailure = { exception ->
                    _state.value = _state.value.copy(
                        isLoading = false,
                        error = exception.message ?: "Failed to load rooms"
                    )
                    println(exception.message)
                }
            )
        }
    }
}