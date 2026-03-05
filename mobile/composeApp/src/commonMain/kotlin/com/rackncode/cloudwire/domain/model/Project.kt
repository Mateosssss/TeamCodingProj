package com.rackncode.cloudwire.domain.model

import com.rackncode.cloudwire.domain.helpers.ProjectStatus
import kotlinx.serialization.Serializable

data class Project(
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
