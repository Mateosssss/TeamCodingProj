package com.rackncode.cloudwire.data.remote

import com.rackncode.cloudwire.domain.model.FileAttachment
import io.ktor.client.HttpClient
import io.ktor.client.call.body
import io.ktor.client.request.get
import io.ktor.http.isSuccess
import kotlinx.serialization.Serializable

@Serializable
data class FloorDto(
    val id: String,
    val levelNumber: Int,
    val technicalDescription: String,
    val cableType: String,
    //val floorPlan: String?,
)

class FloorsApiService(
    private val client: HttpClient
) {
    suspend fun getFloorsByProjectId(projectId: String): List<FloorDto>{
        val response = client.get("levels/project/${projectId}")

        if (response.status.isSuccess()){
            return response.body()
        }else{
            throw Exception("Failed to get floors")
        }
    }
}