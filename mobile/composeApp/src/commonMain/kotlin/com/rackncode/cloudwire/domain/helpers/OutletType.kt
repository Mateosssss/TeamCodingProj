package com.rackncode.cloudwire.domain.helpers


enum class OutletType(val code: Int) {
    ELECTRICAL(0),
    DATA(1),
    TELEPHONE(2),
    OTHER(3);

    companion object{
        fun fromCode(code: Int): OutletType {
            return OutletType.entries.find { it.code == code } ?: OTHER
        }
    }
}