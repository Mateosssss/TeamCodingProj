package com.rackncode.cloudwire.data.repository

import com.rackncode.cloudwire.data.remote.RoomsApiService
import com.rackncode.cloudwire.domain.model.Room
import com.rackncode.cloudwire.domain.repository.RoomRepository

class RoomRepositoryImpl(
    private val service: RoomsApiService
) : RoomRepository {
    override suspend fun getRoomsByFloorId(floorId: String): Result<List<Room>> {
        return try {
            val roomDtos = service.getByFloor(floorId)
            val rooms = roomDtos.map { dto ->
                Room(
                    id = dto.id,
                    levelId = dto.levelId,
                    number = dto.number,
                    technicalName = dto.technicalName ?: "",
                    technicalCode = dto.technicalCode ?: "",
                    outletCount = dto.outletCount,
                    coordinatesOnPlan = dto.coordinatesOnPlan ?: "",

                    documentation = dto.documentation ?: "",
                    installationWorkDescription = dto.installationWorkDescription ?: "",
                    roomPhotoId = dto.roomPhotoId ?: "",
                )
            }
            Result.success(rooms)
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
}