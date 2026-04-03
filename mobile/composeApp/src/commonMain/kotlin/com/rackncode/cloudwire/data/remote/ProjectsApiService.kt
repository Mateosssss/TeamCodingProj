package com.rackncode.cloudwire.data.remote

import com.rackncode.cloudwire.domain.helpers.ProjectStatus
import com.rackncode.cloudwire.domain.model.Project
import io.ktor.client.HttpClient
import io.ktor.client.call.body
import io.ktor.client.request.get
import io.ktor.http.isSuccess
import kotlinx.serialization.Serializable

@Serializable
data class ProjectDto(
    val id: String,
    val title: String,
    val description: String? = null,
    val contactPhone: String? = null,
    val contactEmail: String? = null,
    val status: Int,
    val managerId: String,
    val investorId: String,
    val createdAt: String,
    val locationId: String
)

class ProjectsApiService(
    private val client: HttpClient
) {
    suspend fun getAllProjects(): List<ProjectDto>{
        val response = client.get("projects")

        if (response.status.isSuccess()){
            return response.body()
        }else{
            throw Exception("Failed to get projects")
        }
    }
}