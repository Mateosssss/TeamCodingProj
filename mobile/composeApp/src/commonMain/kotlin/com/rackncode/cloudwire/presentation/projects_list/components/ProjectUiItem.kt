package com.rackncode.cloudwire.presentation.projects_list.components

import com.rackncode.cloudwire.domain.helpers.ProjectStatus

data class ProjectUiItem(
    val location: String,
    val status: ProjectStatus,
    val progress: Int,
    val information: String
)