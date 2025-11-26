package com.example.prosthesiscontrol.data.repository

import com.example.prosthesiscontrol.data.dao.ProsthesisDao
import com.example.prosthesiscontrol.data.entity.Prosthesis
import kotlinx.coroutines.flow.Flow

class ProsthesisRepository(private val dao: ProsthesisDao) {
    val prostheses: Flow<List<Prosthesis>> = dao.getAll()

    fun countByStatus(status: String): Flow<Int> = dao.countByStatus(status)

    suspend fun save(prosthesis: Prosthesis) {
        if (prosthesis.id == 0L) {
            dao.insert(prosthesis)
        } else {
            dao.update(prosthesis)
        }
    }

    suspend fun delete(prosthesis: Prosthesis) {
        dao.delete(prosthesis)
    }
}
