package com.rackncode.cloudwire.data.remote

import io.ktor.client.HttpClient
import io.ktor.client.call.body
import io.ktor.client.request.get
import io.ktor.http.isSuccess
import kotlinx.serialization.Serializable

@Serializable
data class OutletDto(
    val id: String,
    val roomId: String,
    val servedById: String,
    val technicalName: String?,
    val outletCount: Int,
    val outletType: Int,
    val nearPhotoUrl: String?,
    val farPhotoUrl: String?,
    val documentation: String?,
    val status: Int,
    val installationTime: String?,
)

class OutletsApiService(
    private val client: HttpClient
) {
    suspend fun getByRoom(roomId: String): List<OutletDto> {
        val response = client.get("outlets/room/${roomId}")

        if (response.status.isSuccess()){
            return response.body()
        }else{
            throw Exception("Failed to get outlets")
        }
    }
}