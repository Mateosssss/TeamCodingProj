package com.rackncode.cloudwire.presentation.locations.components

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import cloudwire.composeapp.generated.resources.Res
import cloudwire.composeapp.generated.resources.cancelled
import cloudwire.composeapp.generated.resources.completed
import cloudwire.composeapp.generated.resources.in_progress
import cloudwire.composeapp.generated.resources.on_hold
import cloudwire.composeapp.generated.resources.planned
import com.rackncode.cloudwire.domain.helpers.ProjectStatus
import com.rackncode.cloudwire.presentation.core.lightBackground
import com.rackncode.cloudwire.presentation.core.panels
import com.rackncode.cloudwire.presentation.core.projectStatusGreen
import com.rackncode.cloudwire.presentation.core.projectStatusRed
import com.rackncode.cloudwire.presentation.core.projectStatusYellow
import org.jetbrains.compose.resources.stringResource
import org.jetbrains.compose.ui.tooling.preview.Preview

@Composable
fun LocationItem(
    title: String,
    status: ProjectStatus,
    progress: Int,
    information: String,
    onItemClick: () -> Unit,
    modifier: Modifier = Modifier
){
    val projectStatusText = stringResource(
        when(status){
            ProjectStatus.PLANNED -> Res.string.planned
            ProjectStatus.IN_PROGRESS -> Res.string.in_progress
            ProjectStatus.COMPLETED -> Res.string.completed
            ProjectStatus.ON_HOLD -> Res.string.on_hold
            ProjectStatus.CANCELLED -> Res.string.cancelled
        }
    ) + " " + progress + "%"

    val projectStatusColor = when(status){
        ProjectStatus.PLANNED -> projectStatusRed
        ProjectStatus.IN_PROGRESS -> projectStatusYellow
        ProjectStatus.COMPLETED -> projectStatusGreen
        ProjectStatus.ON_HOLD -> projectStatusRed
        ProjectStatus.CANCELLED -> projectStatusRed
    }

    Column(
        modifier = modifier
            .clip(RoundedCornerShape(16.dp))
            .background(color = panels.copy(alpha = 0.16f))
            .clickable{
                onItemClick()
            }
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(4.dp)
    ){
        //Location title
        Text(
            text = title,
            style = MaterialTheme.typography.bodyLarge,
            fontWeight = FontWeight.Bold,
            color = lightBackground
        )
        Text(
            text = projectStatusText,
            color = lightBackground,
            modifier = Modifier
                .clip(RoundedCornerShape(24.dp))
                .background(color = projectStatusYellow)
                .padding(horizontal = 12.dp, vertical = 8.dp)
        )
        Text(
            text = information,
            color = lightBackground
        )
    }
}

@Preview
@Composable
fun LocationItemPreview(){
    MaterialTheme {
        LocationItem(
            title = "Gdansk, ul. kwiatowa 1",
            status = ProjectStatus.IN_PROGRESS,
            progress = 30,
            information = "3 floors, 120 rooms, 1 month ago",
            onItemClick = {}
        )
    }
}