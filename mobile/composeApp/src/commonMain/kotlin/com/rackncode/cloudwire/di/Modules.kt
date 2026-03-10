package com.rackncode.cloudwire.di

import com.rackncode.cloudwire.data.auth.SessionManager
import com.rackncode.cloudwire.data.core.SettingsTokenProvider
import com.rackncode.cloudwire.data.core.TokenProvider
import com.rackncode.cloudwire.data.core.createHttpClient
import com.rackncode.cloudwire.data.remote.AuthApiService
import com.rackncode.cloudwire.data.remote.FloorsApiService
import com.rackncode.cloudwire.data.remote.ProjectsApiService
import com.rackncode.cloudwire.data.repository.AuthRepositoryImpl
import com.rackncode.cloudwire.data.repository.FloorsRepositoryImpl
import com.rackncode.cloudwire.data.repository.ProjectRepositoryImpl
import com.rackncode.cloudwire.domain.repository.AuthRepository
import com.rackncode.cloudwire.domain.repository.FloorRepository
import com.rackncode.cloudwire.domain.repository.ProjectRepository
import com.rackncode.cloudwire.domain.usecase.GetFloorsByProjectIdUseCase
import com.rackncode.cloudwire.domain.usecase.GetProjectsUseCase
import com.rackncode.cloudwire.domain.usecase.LoginUseCase
import com.rackncode.cloudwire.presentation.core.MainViewModel
import com.rackncode.cloudwire.presentation.locations.ProjectListViewModel
import com.rackncode.cloudwire.presentation.login.LoginViewModel
import com.rackncode.cloudwire.presentation.project.ProjectDetailsViewModel
import com.rackncode.cloudwire.presentation.settings.SettingsViewModel
import com.russhwolf.settings.Settings
import org.koin.core.module.Module
import org.koin.core.module.dsl.viewModel
import org.koin.dsl.module
import kotlin.math.sin

expect val platformModule: Module


val coreModule = module {
    single { createHttpClient(get(), get(), get()) }

    single<Settings> { Settings() }

    single { SettingsTokenProvider(settings = get()) }

    single { SessionManager(tokenProvider = get()) }

    single<TokenProvider> { get<SettingsTokenProvider>() }

    viewModel { MainViewModel(tokenProvider = get(), sessionManager = get()) }

}

val authModule = module {
    single { AuthApiService(client = get()) }

    single<AuthRepository> { AuthRepositoryImpl(service = get()) }

    factory { LoginUseCase(repository = get()) }

    viewModel { LoginViewModel(loginUseCase = get(), tokenProvider = get()) }
}

val projectsModule = module {
    single { ProjectsApiService(client = get()) }

    single<ProjectRepository> { ProjectRepositoryImpl(apiService = get()) }

    factory { GetProjectsUseCase(repository = get()) }

    viewModel { ProjectListViewModel(getProjectsUseCase = get()) }
}

val floorsModule = module {
    single { FloorsApiService(client = get()) }

    single<FloorRepository> { FloorsRepositoryImpl(service = get()) }

    factory { GetFloorsByProjectIdUseCase(repository = get()) }

    viewModel { ProjectDetailsViewModel(getFloorsByProjectId = get()) }
}

val settingsModule = module {
    viewModel { SettingsViewModel(get()) }
}

val appModule = listOf(coreModule, authModule, projectsModule, floorsModule, settingsModule, platformModule)
