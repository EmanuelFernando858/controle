package com.example.prosthesiscontrol.viewmodel

import android.content.Context
import androidx.lifecycle.ViewModel
import androidx.lifecycle.ViewModelProvider
import androidx.lifecycle.viewModelScope
import com.example.prosthesiscontrol.data.ProsthesisDatabase
import com.example.prosthesiscontrol.data.repository.ProsthesisRepository
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.stateIn

class ReportViewModel(private val repository: ProsthesisRepository) : ViewModel() {

    private val delivered = repository.countByStatus("entregue")
    private val inProduction = repository.countByStatus("em produção")
    private val delayed = repository.countByStatus("atrasado")

    val reportState: StateFlow<ReportState> = combine(
        repository.prostheses,
        delivered,
        inProduction,
        delayed
    ) { all, deliveredCount, productionCount, delayedCount ->
        ReportState(
            total = all.size,
            delivered = deliveredCount,
            inProduction = productionCount,
            delayed = delayedCount
        )
    }.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), ReportState())

    companion object {
        fun provideFactory(context: Context): ViewModelProvider.Factory = object : ViewModelProvider.Factory {
            @Suppress("UNCHECKED_CAST")
            override fun <T : ViewModel> create(modelClass: Class<T>): T {
                val database = ProsthesisDatabase.getDatabase(context)
                val repository = ProsthesisRepository(database.prosthesisDao())
                return ReportViewModel(repository) as T
            }
        }
    }
}

data class ReportState(
    val total: Int = 0,
    val delivered: Int = 0,
    val inProduction: Int = 0,
    val delayed: Int = 0
)
