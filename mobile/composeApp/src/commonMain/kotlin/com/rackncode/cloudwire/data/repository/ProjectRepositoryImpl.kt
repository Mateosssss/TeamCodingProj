package com.rackncode.cloudwire.data.repository

import com.rackncode.cloudwire.data.remote.ProjectsApiService
import com.rackncode.cloudwire.domain.repository.ProjectRepository
import com.rackncode.cloudwire.domain.helpers.ProjectStatus
import com.rackncode.cloudwire.domain.model.Project

class ProjectRepositoryImpl(
    private val apiService: ProjectsApiService
) : ProjectRepository {
    override suspend fun getProjects(): Result<List<Project>> {
        return try {
            val projectDtos = apiService.getAllProjects()

            val projects = projectDtos.map { dto ->
                Project(
                    id = dto.id,
                    title = dto.title,
                    description = dto.description ?: "",
                    contactPhone = dto.contactPhone ?: "",
                    contactEmail = dto.contactEmail ?: "",
                    status = ProjectStatus.fromCode(dto.status),
                    managerId = dto.managerId,
                    investorId = dto.investorId,
                    createdAt = dto.createdAt,
                    locationId = dto.locationId
                )
            }
            Result.success(projects)
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
}