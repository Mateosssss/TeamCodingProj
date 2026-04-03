package com.rackncode.cloudwire.domain.helpers

enum class ProjectStatus(val code: Int) {
    PLANNED(0),
    IN_PROGRESS(1),
    COMPLETED(2),
    ON_HOLD(3),
    CANCELLED(4),
    UNKNOWN(-1);

    companion object{
        fun fromCode(code: Int): ProjectStatus {
            return entries.find { it.code == code } ?: UNKNOWN
        }
    }
}