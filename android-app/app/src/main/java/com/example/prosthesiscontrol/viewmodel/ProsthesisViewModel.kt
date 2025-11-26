package com.example.prosthesiscontrol.viewmodel

import android.content.Context
import androidx.lifecycle.ViewModel
import androidx.lifecycle.ViewModelProvider
import androidx.lifecycle.viewModelScope
import com.example.prosthesiscontrol.data.ProsthesisDatabase
import com.example.prosthesiscontrol.data.entity.Prosthesis
import com.example.prosthesiscontrol.data.repository.ProsthesisRepository
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch

class ProsthesisViewModel(private val repository: ProsthesisRepository) : ViewModel() {

    val prosthesisList: StateFlow<List<Prosthesis>> = repository.prostheses
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), emptyList())

    private val _selectedProsthesis = MutableStateFlow<Prosthesis?>(null)
    val selectedProsthesis: StateFlow<Prosthesis?> = _selectedProsthesis

    fun selectProsthesis(prosthesis: Prosthesis?) {
        _selectedProsthesis.value = prosthesis
    }

    fun saveProsthesis(prosthesis: Prosthesis) {
        viewModelScope.launch {
            repository.save(prosthesis)
            _selectedProsthesis.value = null
        }
    }

    fun deleteProsthesis(prosthesis: Prosthesis) {
        viewModelScope.launch {
            repository.delete(prosthesis)
            _selectedProsthesis.value = null
        }
    }

    companion object {
        fun provideFactory(context: Context): ViewModelProvider.Factory = object : ViewModelProvider.Factory {
            @Suppress("UNCHECKED_CAST")
            override fun <T : ViewModel> create(modelClass: Class<T>): T {
                val database = ProsthesisDatabase.getDatabase(context)
                val repository = ProsthesisRepository(database.prosthesisDao())
                return ProsthesisViewModel(repository) as T
            }
        }
    }
}
