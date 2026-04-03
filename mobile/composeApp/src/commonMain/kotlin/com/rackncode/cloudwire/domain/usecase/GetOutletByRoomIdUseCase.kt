package com.rackncode.cloudwire.domain.usecase

import com.rackncode.cloudwire.domain.model.Outlet
import com.rackncode.cloudwire.domain.model.Room
import com.rackncode.cloudwire.domain.repository.OutletRepository
import com.rackncode.cloudwire.domain.repository.RoomRepository

class GetOutletByRoomIdUseCase(
    private val outletRepository: OutletRepository
) {
    suspend operator fun invoke(roomId: String): Result<List<Outlet>> {
        return outletRepository.getOutletsByRoomId(roomId)
    }
}