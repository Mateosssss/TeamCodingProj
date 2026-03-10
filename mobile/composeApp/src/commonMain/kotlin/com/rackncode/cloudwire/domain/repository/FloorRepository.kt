package com.rackncode.cloudwire.domain.repository

import com.rackncode.cloudwire.domain.model.Floor

interface FloorRepository {
    suspend fun getFloorsByProjectId(projectId: String): Result<List<Floor>>
}