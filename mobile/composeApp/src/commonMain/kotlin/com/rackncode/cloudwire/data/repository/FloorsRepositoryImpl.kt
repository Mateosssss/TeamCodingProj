package com.rackncode.cloudwire.data.repository

import com.rackncode.cloudwire.data.remote.FloorsApiService
import com.rackncode.cloudwire.domain.model.Floor
import com.rackncode.cloudwire.domain.repository.FloorRepository

class FloorsRepositoryImpl(
    private val service: FloorsApiService
) : FloorRepository {
    override suspend fun getFloorsByProjectId(projectId: String): Result<List<Floor>> {
        return try{
            val floorsDtos = service.getFloorsByProjectId(projectId)

            val floors = floorsDtos.map { dto ->
                Floor(
                    id = dto.id,
                    floorNumber = dto.levelNumber,
                    technicalDescription = dto.technicalDescription,
                    cableType = dto.cableType
                )
            }
            Result.success(floors)
        }catch (e: Exception){
            Result.failure(e)
        }


    }
}