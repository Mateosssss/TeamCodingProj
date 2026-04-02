package com.rackncode.cloudwire.domain.usecase

import com.rackncode.cloudwire.domain.model.Room
import com.rackncode.cloudwire.domain.repository.RoomRepository

class GetRoomsByIdUseCase(
    private val roomRepository: RoomRepository
) {
    suspend operator fun invoke(floorId: String): Result<List<Room>> {
        return roomRepository.getRoomsByFloorId(floorId)
    }
}