package com.rackncode.cloudwire.data.core

import kotlinx.datetime.LocalDateTime
import kotlinx.datetime.TimeZone
import kotlinx.datetime.toLocalDateTime
import kotlin.time.ExperimentalTime
import kotlin.time.Instant

/**
 * Parses a C# DateTime string into a [LocalDateTime].
 *
 * This function handles ISO 8601 formatted strings commonly returned by C# backends,
 * including those with UTC 'Z' indicators or timezone offsets. It attempts to
 * parse using [Instant] first to handle offsets and convert them to the local
 * time zone, then falls back to [LocalDateTime] parsing if no offset is present.
 *
 * @receiver A nullable string representing a date and time.
 * @return The parsed [LocalDateTime] in the system's default time zone, or a default
 * value of 1970-01-01T00:00:00 if parsing fails or the input is null.
 */
@OptIn(ExperimentalTime::class)
fun String?.parseCSharpDateTime(): LocalDateTime {
    if (this == null) return LocalDateTime(1970, 1, 1, 0, 0)
    
    return try {
        // Instant.parse handles the 'Z' (UTC) and offsets common in C# JSON
        Instant.parse(this).toLocalDateTime(TimeZone.currentSystemDefault())
    } catch (e: Exception) {
        try {
            // Fallback for local date strings without offsets
            LocalDateTime.parse(this)
        } catch (e2: Exception) {
            LocalDateTime(1970, 1, 1, 0, 0)
        }
    }
}
