package com.rackncode.cloudwire.domain.helpers

enum class OutletStatus(val code: Int) {
    ACTIVE(0),
    INACTIVE(1),
    UNDER_MAINTENANCE(2),
    UNKNOWN(-1);

    companion object{
        fun fromCode(code: Int): OutletStatus {
            return OutletStatus.entries.find { it.code == code } ?: UNKNOWN
        }
    }
}