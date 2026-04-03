package com.rackncode.cloudwire.domain.usecase

import com.rackncode.cloudwire.domain.model.Floor
import com.rackncode.cloudwire.domain.repository.FloorRepository

class GetFloorsByProjectIdUseCase(
    private val repository: FloorRepository
) {
    suspend operator fun invoke(projectId: String): Result<List<Floor>>{
        return repository.getFloorsByProjectId(projectId)
    }
}