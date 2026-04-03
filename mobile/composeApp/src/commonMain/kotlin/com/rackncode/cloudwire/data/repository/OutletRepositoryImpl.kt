package com.rackncode.cloudwire.data.repository

import com.rackncode.cloudwire.data.remote.OutletsApiService
import com.rackncode.cloudwire.domain.helpers.OutletStatus
import com.rackncode.cloudwire.domain.helpers.OutletType
import com.rackncode.cloudwire.domain.model.Outlet
import com.rackncode.cloudwire.domain.repository.OutletRepository
import com.rackncode.cloudwire.data.core.parseCSharpDateTime

class OutletRepositoryImpl(
    private val service: OutletsApiService
) : OutletRepository {
    override suspend fun getOutletsByRoomId(roomId: String): Result<List<Outlet>> {
        return try {
            val roomDtos = service.getByRoom(roomId)
            val outlets = roomDtos.map { dto ->
                Outlet(
                    id = dto.id,
                    roomId = dto.roomId,
                    servicedById = dto.servedById,
                    technicalName = dto.technicalName ?: "",
                    type = OutletType.fromCode(dto.outletType),
                    nearPhotoUrl = dto.nearPhotoUrl,
                    farPhotoId = dto.farPhotoUrl,
                    documentation = dto.documentation,
                    status = OutletStatus.fromCode(dto.status),
                    installationDate = dto.installationTime.parseCSharpDateTime()
                )
            }
            Result.success(outlets)
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
}