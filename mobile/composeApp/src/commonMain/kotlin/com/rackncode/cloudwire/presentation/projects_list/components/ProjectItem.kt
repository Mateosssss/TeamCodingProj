package com.rackncode.cloudwire.presentation.projects_list.components

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import cloudwire.composeapp.generated.resources.Res
import cloudwire.composeapp.generated.resources.cancelled
import cloudwire.composeapp.generated.resources.completed
import cloudwire.composeapp.generated.resources.in_progress
import cloudwire.composeapp.generated.resources.on_hold
import cloudwire.composeapp.generated.resources.planned
import com.rackncode.cloudwire.domain.helpers.ProjectStatus
import com.rackncode.cloudwire.presentation.core.theme.lightBackground
import com.rackncode.cloudwire.presentation.core.theme.panels
import com.rackncode.cloudwire.presentation.core.theme.projectStatusGreen
import com.rackncode.cloudwire.presentation.core.theme.projectStatusRed
import com.rackncode.cloudwire.presentation.core.theme.projectStatusYellow
import com.rackncode.cloudwire.presentation.core.utils.clickableSingle
import org.jetbrains.compose.resources.stringResource
import org.jetbrains.compose.ui.tooling.preview.Preview

@Composable
fun ProjectItem(
    title: String,
    status: ProjectStatus = ProjectStatus.IN_PROGRESS,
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
            else -> Res.string.planned
        }
    ) + " " + progress + "%"

    val projectStatusColor = when(status){
        ProjectStatus.PLANNED -> projectStatusRed
        ProjectStatus.IN_PROGRESS -> projectStatusYellow
        ProjectStatus.COMPLETED -> projectStatusGreen
        ProjectStatus.ON_HOLD -> projectStatusRed
        ProjectStatus.CANCELLED -> projectStatusRed
        else -> projectStatusRed
    }

    Column(
        modifier = modifier
            .clip(RoundedCornerShape(16.dp))
            .background(color = panels.copy(alpha = 0.16f))
            .clickableSingle {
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
            text = information,
            color = lightBackground
        )
        Text(
            text = projectStatusText,
            color = lightBackground,
            modifier = Modifier
                .clip(RoundedCornerShape(24.dp))
                .background(color = projectStatusColor)
                .padding(horizontal = 12.dp, vertical = 8.dp)
                .align(Alignment.End)
        )
    }
}

@Preview
@Composable
fun LocationItemPreview(){
    MaterialTheme {
        ProjectItem(
            title = "Gdansk, ul. kwiatowa 1",
            status = ProjectStatus.IN_PROGRESS,
            progress = 30,
            information = "3 floors, 120 rooms, 1 month ago",
            onItemClick = {}
        )
    }
}