package com.rackncode.cloudwire.data.remote

import io.ktor.client.HttpClient
import io.ktor.client.call.body
import io.ktor.client.request.get
import io.ktor.http.isSuccess
import kotlinx.serialization.Serializable

@Serializable
data class RoomDto(
    val id: String,
    val levelId: String,
    val number: String,
    val technicalName: String?,
    val technicalCode: String?,
    val outletCount: Int,
    val coordinatesOnPlan: String?,
    val documentation: String?,
    val installationWorkDescription: String?,
    val roomPhotoId: String?
)

class RoomsApiService(
    private val client: HttpClient
) {
    suspend fun getByFloor(floorId: String): List<RoomDto> {
        val response = client.get("rooms/level/${floorId}")

        if (response.status.isSuccess()){
            return response.body()
        }else{
            throw Exception("Failed to get floors")
        }
    }
}