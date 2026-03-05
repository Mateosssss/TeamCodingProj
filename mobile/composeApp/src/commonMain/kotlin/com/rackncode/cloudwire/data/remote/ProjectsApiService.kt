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
    val description: String,
    val contactPhone: String,
    val contactEmail: String,
    //val status: ProjectStatus = ProjectStatus.PLANNED,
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
            return response.body<List<ProjectDto>>()
        }else{
            throw Exception("Failed to get projects")
        }
    }
}