package com.example.prosthesiscontrol.screens

import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.Assessment
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.FloatingActionButton
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.TopAppBar
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.example.prosthesiscontrol.data.entity.Prosthesis
import com.example.prosthesiscontrol.viewmodel.ProsthesisViewModel

@Composable
fun ProsthesisListScreen(
    viewModel: ProsthesisViewModel,
    onAdd: () -> Unit,
    onEdit: (Long) -> Unit,
    onReport: () -> Unit
) {
    val prostheses by viewModel.prosthesisList.collectAsState()
    var prosthesisToDelete by remember { mutableStateOf<Prosthesis?>(null) }

    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text(text = "Próteses") },
                actions = {
                    IconButton(onClick = onReport) {
                        Icon(imageVector = Icons.Default.Assessment, contentDescription = "Relatório")
                    }
                }
            )
        },
        floatingActionButton = {
            FloatingActionButton(onClick = onAdd) {
                Icon(imageVector = Icons.Default.Add, contentDescription = "Adicionar")
            }
        }
    ) { padding ->
        if (prostheses.isEmpty()) {
            Column(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(padding),
                verticalArrangement = Arrangement.Center,
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                Text(text = "Nenhuma prótese cadastrada ainda.", color = Color.Gray)
            }
        } else {
            LazyColumn(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(padding)
            ) {
                items(prostheses, key = { it.id }) { prosthesis ->
                    ProsthesisCard(
                        prosthesis = prosthesis,
                        onEdit = { onEdit(prosthesis.id) },
                        onDelete = { prosthesisToDelete = prosthesis }
                    )
                }
            }
        }
    }

    prosthesisToDelete?.let { item ->
        AlertDialog(
            onDismissRequest = { prosthesisToDelete = null },
            title = { Text(text = "Excluir prótese") },
            text = { Text(text = "Deseja realmente excluir o caso de ${item.patientName}?") },
            confirmButton = {
                TextButton(onClick = {
                    viewModel.deleteProsthesis(item)
                    prosthesisToDelete = null
                }) {
                    Text(text = "Excluir")
                }
            },
            dismissButton = {
                TextButton(onClick = { prosthesisToDelete = null }) {
                    Text(text = "Cancelar")
                }
            }
        )
    }
}

@Composable
private fun ProsthesisCard(
    prosthesis: Prosthesis,
    onEdit: () -> Unit,
    onDelete: () -> Unit
) {
    Card(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 16.dp, vertical = 8.dp)
            .clickable { onEdit() },
        elevation = CardDefaults.cardElevation(defaultElevation = 4.dp)
    ) {
        Column(modifier = Modifier.padding(16.dp)) {
            Text(text = prosthesis.patientName, style = MaterialTheme.typography.titleMedium)
            Spacer(modifier = Modifier.height(4.dp))
            Text(text = "Tipo: ${prosthesis.type}")
            Text(text = "Laboratório: ${prosthesis.laboratory}")
            Text(text = "Data de envio: ${prosthesis.deliveryDate}")
            Spacer(modifier = Modifier.height(6.dp))
            StatusBadge(status = prosthesis.status)
            Spacer(modifier = Modifier.height(8.dp))
            Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                TextButton(onClick = onEdit) {
                    Text(text = "Editar")
                }
                TextButton(onClick = onDelete) {
                    Text(text = "Excluir", color = Color(0xFFD32F2F))
                }
            }
        }
    }
}

@Composable
private fun StatusBadge(status: String) {
    val color = when (status) {
        "entregue" -> Color(0xFF2E7D32)
        "em produção" -> Color(0xFF1565C0)
        "atrasado" -> Color(0xFFD32F2F)
        else -> Color.Gray
    }
    Row(verticalAlignment = Alignment.CenterVertically) {
        Text(
            text = status.replaceFirstChar { it.uppercase() },
            color = color,
            fontWeight = FontWeight.Bold
        )
    }
}
