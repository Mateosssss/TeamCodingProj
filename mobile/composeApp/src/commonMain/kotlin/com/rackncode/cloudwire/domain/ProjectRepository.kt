package com.rackncode.cloudwire.domain

import com.rackncode.cloudwire.domain.model.Project

interface ProjectRepository {
    suspend fun getProjects(): Result<List<Project>>
}