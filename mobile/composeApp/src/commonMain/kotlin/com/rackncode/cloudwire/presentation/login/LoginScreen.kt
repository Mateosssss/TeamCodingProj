package com.rackncode.cloudwire.presentation.login

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Visibility
import androidx.compose.material.icons.filled.VisibilityOff
import androidx.compose.material.icons.outlined.Email
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextDecoration
import androidx.compose.ui.unit.dp
import cloudwire.composeapp.generated.resources.Res
import cloudwire.composeapp.generated.resources.email
import cloudwire.composeapp.generated.resources.email_placeholder
import cloudwire.composeapp.generated.resources.forgot_password
import cloudwire.composeapp.generated.resources.ic_app_logo
import cloudwire.composeapp.generated.resources.log_in
import cloudwire.composeapp.generated.resources.login_sub_header
import cloudwire.composeapp.generated.resources.login_welcome
import cloudwire.composeapp.generated.resources.logo_description
import cloudwire.composeapp.generated.resources.password
import cloudwire.composeapp.generated.resources.password_placeholder
import com.rackncode.cloudwire.presentation.core.theme.accent
import com.rackncode.cloudwire.presentation.core.theme.darkBackground
import com.rackncode.cloudwire.presentation.core.theme.inputBackground
import com.rackncode.cloudwire.presentation.core.theme.lightBackground
import com.rackncode.cloudwire.presentation.core.theme.panels
import com.rackncode.cloudwire.presentation.login.components.LoginTextField
import org.jetbrains.compose.resources.painterResource
import org.jetbrains.compose.resources.stringResource
import org.jetbrains.compose.ui.tooling.preview.Preview
import org.koin.compose.viewmodel.koinViewModel

@Composable
fun LoginScreen(
    onSuccessfulLogin: () -> Unit,
    onForgotPasswordClick: () -> Unit,
    viewModel: LoginViewModel = koinViewModel()
){
    val state by viewModel.state.collectAsState()

    var emailText by remember { mutableStateOf("") }
    var passwordText by remember { mutableStateOf("") }
    var isPasswordVisible by remember { mutableStateOf(false) }

    LaunchedEffect(state.isLoginSuccessful) {
        if (state.isLoginSuccessful) {
            onSuccessfulLogin()
        }
    }

    Scaffold(
        containerColor = darkBackground,
        contentColor = lightBackground
    )
    { paddingValues ->
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(paddingValues)
                .padding(
                    vertical = 16.dp,
                    horizontal = 16.dp
                ),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.spacedBy(16.dp),
        ){
            Icon(
                painter = painterResource(Res.drawable.ic_app_logo),
                contentDescription = stringResource(Res.string.logo_description),
                tint = Color.Unspecified,
                modifier = Modifier
                    .size(124.dp)
            )
            Text(
                text = stringResource(Res.string.login_welcome),
                style = MaterialTheme.typography.headlineMedium,
                fontWeight = FontWeight.Bold,
                textAlign = TextAlign.Center
            )
            Text(
                text = stringResource(Res.string.login_sub_header),
                style = MaterialTheme.typography.bodyLarge,
                textAlign = TextAlign.Center
            )
            Spacer(Modifier.size(16.dp))
            Column(
                modifier = Modifier
                    .clip(RoundedCornerShape(16.dp))
                    .background(color = panels.copy(alpha = 0.16f))
                    .padding(32.dp)
            ) {
                Text(
                    text = stringResource(Res.string.email),
                    style = MaterialTheme.typography.labelLarge
                )
                LoginTextField(
                    value = emailText,
                    onValueChange = {
                        emailText = it
                    },
                    placeholder = {
                        Text(
                            text = stringResource(Res.string.email_placeholder)
                        )
                    },
                    trailingIcon = {
                        Icon(
                            imageVector = Icons.Outlined.Email,
                            contentDescription = null,
                            tint = lightBackground
                        )
                    }
                )
                Spacer(Modifier.size(16.dp))
                Text(
                    text = stringResource(Res.string.password),
                    style = MaterialTheme.typography.labelLarge
                )
                LoginTextField(
                    value = passwordText,
                    onValueChange = {
                        passwordText = it
                    },
                    placeholder = {
                        Text(
                            text = stringResource(Res.string.password_placeholder)
                        )
                    },
                    trailingIcon = {
                        IconButton(
                            onClick = {
                                isPasswordVisible = !isPasswordVisible
                            }
                        ){
                            Icon(
                                imageVector = if (isPasswordVisible) Icons.Default.VisibilityOff else Icons.Default.Visibility,
                                contentDescription = stringResource(Res.string.password_placeholder),
                                tint = lightBackground
                            )
                        }
                    },
                    visualTransformation = if (isPasswordVisible) null else PasswordVisualTransformation()
                )
            }
            Spacer(Modifier.size(16.dp))
            Button(
                onClick = {
                    viewModel.login(emailText, passwordText)
                },
                enabled = !state.isLoading,
                colors = ButtonDefaults.buttonColors(
                    containerColor = inputBackground
                ),
                shape = RoundedCornerShape(16.dp),
                modifier = Modifier
                    .size(width = 192.dp, height = 48.dp)
            ){
                if(state.isLoading){
                    CircularProgressIndicator(
                        modifier = Modifier.size(20.dp),
                        color = accent
                    )
                }else{
                    Text(
                        text = stringResource(Res.string.log_in).uppercase(),
                        fontWeight = FontWeight.Bold,
                        style = MaterialTheme.typography.bodyLarge
                    )
                }
            }
            if(state.isLoginSuccessful){
                Text("Login success!")
            }
            if (state.error != null) {
                Text(text = state.error!!, color = MaterialTheme.colorScheme.error)
            }
            Text(
                text = stringResource(Res.string.forgot_password),
                textDecoration = TextDecoration.Underline,
                modifier = Modifier
                    .clickable{
                        onForgotPasswordClick()
                    }
            )
        }
    }
}

@Preview
@Composable
fun LoginPreview(){
    MaterialTheme {
        LoginScreen(
            onSuccessfulLogin = {},
            onForgotPasswordClick = {}
        )
    }
}