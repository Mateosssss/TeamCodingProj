package com.rackncode.cloudwire.data.remote

import com.rackncode.cloudwire.domain.model.TokenResponse
import io.ktor.client.HttpClient
import io.ktor.client.call.body
import io.ktor.client.request.post
import io.ktor.client.request.setBody
import io.ktor.client.statement.HttpResponse
import io.ktor.client.statement.bodyAsText
import io.ktor.http.isSuccess
import kotlinx.serialization.Serializable

@Serializable
data class LoginRequestDto(val email: String, val password: String, val deviceType: Int)

class AuthApiService(
    private val client: HttpClient
) {
    suspend fun login(request: LoginRequestDto) : TokenResponse{
        val response: HttpResponse = client.post("auth/login"){
            setBody(request)
        }

        if(response.status.isSuccess()){
            return response.body<TokenResponse>()
        }else{
            val errorMessage = response.bodyAsText().replace("\"", "")
            throw Exception(errorMessage.ifBlank { "Unknown error occurred" })
        }
    }
}