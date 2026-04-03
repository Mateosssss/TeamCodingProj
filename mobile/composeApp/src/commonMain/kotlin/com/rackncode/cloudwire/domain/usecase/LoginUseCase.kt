package com.rackncode.cloudwire.domain.usecase

import com.rackncode.cloudwire.domain.repository.AuthRepository
import com.rackncode.cloudwire.domain.model.TokenResponse

class LoginUseCase(
    private val repository: AuthRepository
) {
    suspend operator fun invoke(email: String, password: String): Result<TokenResponse>{
        if(email.isBlank() || password.isBlank()){
            return Result.failure(Exception("Email and password cannot be empty"))
        }
        return repository.login(email, password)
    }
}