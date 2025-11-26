package com.example.prosthesiscontrol.screens

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Button
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.ExposedDropdownMenu
import androidx.compose.material3.ExposedDropdownMenuBox
import androidx.compose.material3.ExposedDropdownMenuDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.TextField
import androidx.compose.material3.TextFieldDefaults
import androidx.compose.material3.TopAppBar
import androidx.compose.material3.Scaffold
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.material3.IconButton
import androidx.compose.material3.icons.Icons
import androidx.compose.material3.icons.filled.ArrowBack
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.input.TextFieldValue
import androidx.compose.ui.unit.dp
import com.example.prosthesiscontrol.data.entity.Prosthesis
import com.example.prosthesiscontrol.viewmodel.ProsthesisViewModel

private val statusOptions = listOf("em produção", "entregue", "atrasado")

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ProsthesisFormScreen(
    viewModel: ProsthesisViewModel,
    prosthesisId: Long,
    onBack: () -> Unit
) {
    val prosthesisList by viewModel.prosthesisList.collectAsState()
    var name by remember { mutableStateOf(TextFieldValue("")) }
    var type by remember { mutableStateOf(TextFieldValue("")) }
    var lab by remember { mutableStateOf(TextFieldValue("")) }
    var date by remember { mutableStateOf(TextFieldValue("")) }
    var status by remember { mutableStateOf(statusOptions.first()) }
    var expanded by remember { mutableStateOf(false) }

    LaunchedEffect(prosthesisId, prosthesisList) {
        if (prosthesisId != -1L) {
            prosthesisList.firstOrNull { it.id == prosthesisId }?.let { prosthesis ->
                name = TextFieldValue(prosthesis.patientName)
                type = TextFieldValue(prosthesis.type)
                lab = TextFieldValue(prosthesis.laboratory)
                date = TextFieldValue(prosthesis.deliveryDate)
                status = prosthesis.status
            }
        } else {
            name = TextFieldValue("")
            type = TextFieldValue("")
            lab = TextFieldValue("")
            date = TextFieldValue("")
            status = statusOptions.first()
        }
    }

    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text(text = if (prosthesisId == -1L) "Nova prótese" else "Editar prótese") },
                navigationIcon = {
                    IconButton(onClick = onBack) {
                        androidx.compose.material3.Icon(
                            imageVector = Icons.Default.ArrowBack,
                            contentDescription = "Voltar"
                        )
                    }
                }
            )
        }
    ) { padding ->
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(padding)
                .padding(16.dp)
        ) {
            TextField(
                value = name,
                onValueChange = { name = it },
                label = { Text(text = "Nome do paciente") },
                modifier = Modifier.fillMaxWidth(),
                colors = TextFieldDefaults.textFieldColors()
            )
            Spacer(modifier = Modifier.height(12.dp))
            TextField(
                value = type,
                onValueChange = { type = it },
                label = { Text(text = "Tipo de prótese") },
                modifier = Modifier.fillMaxWidth()
            )
            Spacer(modifier = Modifier.height(12.dp))
            TextField(
                value = lab,
                onValueChange = { lab = it },
                label = { Text(text = "Laboratório") },
                modifier = Modifier.fillMaxWidth()
            )
            Spacer(modifier = Modifier.height(12.dp))
            TextField(
                value = date,
                onValueChange = { date = it },
                label = { Text(text = "Data de envio (dd/mm/aaaa)") },
                modifier = Modifier.fillMaxWidth()
            )
            Spacer(modifier = Modifier.height(12.dp))
            ExposedDropdownMenuBox(
                expanded = expanded,
                onExpandedChange = { expanded = !expanded }
            ) {
                TextField(
                    value = status,
                    onValueChange = {},
                    readOnly = true,
                    label = { Text("Status") },
                    trailingIcon = { ExposedDropdownMenuDefaults.TrailingIcon(expanded = expanded) },
                    modifier = Modifier
                        .menuAnchor()
                        .fillMaxWidth()
                )
                ExposedDropdownMenu(
                    expanded = expanded,
                    onDismissRequest = { expanded = false }
                ) {
                    statusOptions.forEach { option ->
                        DropdownMenuItem(
                            text = { Text(text = option.replaceFirstChar { it.uppercase() }) },
                            onClick = {
                                status = option
                                expanded = false
                            }
                        )
                    }
                }
            }
            Spacer(modifier = Modifier.height(20.dp))
            Button(
                onClick = {
                    val prosthesis = Prosthesis(
                        id = if (prosthesisId == -1L) 0 else prosthesisId,
                        patientName = name.text,
                        type = type.text,
                        laboratory = lab.text,
                        deliveryDate = date.text,
                        status = status
                    )
                    viewModel.saveProsthesis(prosthesis)
                    onBack()
                },
                enabled = name.text.isNotBlank() && type.text.isNotBlank() && lab.text.isNotBlank() && date.text.isNotBlank(),
                modifier = Modifier.fillMaxWidth()
            ) {
                Text(text = "Salvar")
            }
        }
    }
}
