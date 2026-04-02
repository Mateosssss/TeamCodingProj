package com.rackncode.cloudwire.domain.repository

import com.rackncode.cloudwire.domain.model.Room

interface RoomRepository {
    suspend fun getRoomsByFloorId(floorId: String): Result<List<Room>>
}