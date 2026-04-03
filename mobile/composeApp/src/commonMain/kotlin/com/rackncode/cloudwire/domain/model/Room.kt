package com.rackncode.cloudwire.domain.model

data class Room(
    val id: String,
    val levelId: String,
    val number: String,
    val technicalName: String,
    val technicalCode: String,
    val outletCount: Int,
    val coordinatesOnPlan: String,
    val documentation: String,
    val installationWorkDescription: String,
    val roomPhotoId: String,
)
