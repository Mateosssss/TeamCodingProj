package com.rackncode.cloudwire.di

import com.rackncode.cloudwire.data.core.HttpClientFactory
import com.rackncode.cloudwire.data.remote.AuthApiService
import com.rackncode.cloudwire.data.repository.AuthRepositoryImpl
import com.rackncode.cloudwire.domain.AuthRepository
import com.rackncode.cloudwire.domain.usecase.LoginUseCase
import com.rackncode.cloudwire.presentation.login.LoginViewModel
import org.koin.core.module.Module
import org.koin.core.module.dsl.viewModel
import org.koin.dsl.module

expect val platformModule: Module


val coreModule = module {
    single { HttpClientFactory.create(get()) }

}

val authModule = module {
    single { AuthApiService(client = get()) }

    single<AuthRepository> { AuthRepositoryImpl(service = get()) }

    factory { LoginUseCase(repository = get()) }

    viewModel { LoginViewModel(loginUseCase = get()) }
}

val appModule = listOf(coreModule, authModule, platformModule)




