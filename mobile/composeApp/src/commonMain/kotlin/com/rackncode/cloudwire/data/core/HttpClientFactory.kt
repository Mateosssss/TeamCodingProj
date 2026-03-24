package com.rackncode.cloudwire.data.core

import com.rackncode.cloudwire.data.auth.SessionManager
import com.rackncode.cloudwire.domain.model.TokenResponse
import io.ktor.client.HttpClient
import io.ktor.client.call.body
import io.ktor.client.engine.HttpClientEngine
import io.ktor.client.plugins.HttpTimeout
import io.ktor.client.plugins.auth.Auth
import io.ktor.client.plugins.auth.providers.BearerTokens
import io.ktor.client.plugins.auth.providers.bearer
import io.ktor.client.plugins.contentnegotiation.ContentNegotiation
import io.ktor.client.plugins.defaultRequest
import io.ktor.client.plugins.logging.LogLevel
import io.ktor.client.plugins.logging.Logger
import io.ktor.client.plugins.logging.Logging
import io.ktor.client.request.post
import io.ktor.client.request.setBody
import io.ktor.client.statement.request
import io.ktor.http.ContentType
import io.ktor.http.contentType
import io.ktor.http.encodedPath
import io.ktor.serialization.kotlinx.json.json
import kotlinx.serialization.Serializable
import kotlinx.serialization.json.Json

@Serializable
data class RefreshRequestDto(val refreshToken: String, val sessionId: String? = null)

fun createHttpClient(engine: HttpClientEngine, tokenProvider: TokenProvider, sessionManager: SessionManager): HttpClient {
    return HttpClient(engine){
        install(ContentNegotiation){
            json(
                json = Json {
                    ignoreUnknownKeys = true
                }
            )
        }
        install(HttpTimeout) {
            socketTimeoutMillis = 20_000L
            requestTimeoutMillis = 20_000L
        }
        install(Logging) {
            logger = object : Logger {
                override fun log(message: String) {
                    println(message)
                }
            }
            level = LogLevel.ALL
        }
        install(Auth){
            bearer {
                loadTokens {
                    val accessToken = tokenProvider.getAccessToken()
                    val refreshToken = tokenProvider.getRefreshToken()

                    if (!accessToken.isNullOrBlank() && !refreshToken.isNullOrBlank()){
                        BearerTokens(accessToken, refreshToken)
                    }else{
                        null
                    }
                }

                refreshTokens {
                    val failedUrl = response.request.url.encodedPath
                    if (failedUrl.contains("auth/login") || failedUrl.contains("auth/register") || failedUrl.contains("auth/refresh-token")) {
                        return@refreshTokens null
                    }

                    val oldRefreshToken = tokenProvider.getRefreshToken()
                    val sessionId = tokenProvider.getSessionId()

                    if (oldRefreshToken.isNullOrBlank()) {
                        sessionManager.logout()
                        return@refreshTokens null
                    }

                    val newTokens: TokenResponse? = try {
                        client.post("auth/refresh-token") {
                            markAsRefreshTokenRequest()
                            contentType(ContentType.Application.Json)
                            setBody(RefreshRequestDto(oldRefreshToken, sessionId))
                        }.body()
                    } catch (_: Exception) {
                        null
                    }

                    if (newTokens != null) {
                        tokenProvider.saveTokensAndSessionId(newTokens.accessToken, newTokens.refreshToken, newTokens.sessionId)
                        BearerTokens(newTokens.accessToken, newTokens.refreshToken)
                    } else {
                        sessionManager.logout()
                        null
                    }
                }

                sendWithoutRequest { request ->
                    val path = request.url.encodedPath
                    !path.contains("auth/login") && !path.contains("auth/register") && !path.contains("auth/refresh-token")
                }
            }
        }

        defaultRequest {
            url("https://cloudwirewebapi-fug3d8ggewg2hgad.polandcentral-01.azurewebsites.net/api/")
            contentType(ContentType.Application.Json)
        }
    }
}