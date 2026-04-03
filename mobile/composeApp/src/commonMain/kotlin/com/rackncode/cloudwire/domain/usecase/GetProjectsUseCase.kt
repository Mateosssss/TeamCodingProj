package com.rackncode.cloudwire.domain.usecase

import com.rackncode.cloudwire.domain.repository.ProjectRepository
import com.rackncode.cloudwire.domain.model.Project

class GetProjectsUseCase(private val repository: ProjectRepository) {
    suspend operator fun invoke(): Result<List<Project>> {
        return repository.getProjects()
    }
}