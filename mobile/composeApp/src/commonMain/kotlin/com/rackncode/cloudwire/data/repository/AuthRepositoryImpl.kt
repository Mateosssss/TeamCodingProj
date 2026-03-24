package com.rackncode.cloudwire.data.repository

import com.rackncode.cloudwire.data.remote.AuthApiService
import com.rackncode.cloudwire.data.remote.LoginRequestDto
import com.rackncode.cloudwire.domain.repository.AuthRepository
import com.rackncode.cloudwire.domain.model.TokenResponse

class AuthRepositoryImpl(
    private val service: AuthApiService
) : AuthRepository{
    override suspend fun login(email: String, password: String): Result<TokenResponse> {
        return try {
            val requestDto = LoginRequestDto(email, password, 1)
            val responseDto = service.login(requestDto)

            Result.success(responseDto)
        } catch (e: Exception){
            Result.failure(e)
        }
    }
}