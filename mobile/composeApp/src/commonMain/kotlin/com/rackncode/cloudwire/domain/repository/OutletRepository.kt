package com.rackncode.cloudwire.domain.repository

import com.rackncode.cloudwire.domain.model.Outlet

interface OutletRepository {
    suspend fun getOutletsByRoomId(roomId: String): Result<List<Outlet>>
}