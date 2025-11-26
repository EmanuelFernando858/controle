package com.example.prosthesiscontrol.data.dao

import androidx.room.Dao
import androidx.room.Delete
import androidx.room.Insert
import androidx.room.Query
import androidx.room.Update
import com.example.prosthesiscontrol.data.entity.Prosthesis
import kotlinx.coroutines.flow.Flow

@Dao
interface ProsthesisDao {
    @Insert
    suspend fun insert(prosthesis: Prosthesis)

    @Update
    suspend fun update(prosthesis: Prosthesis)

    @Delete
    suspend fun delete(prosthesis: Prosthesis)

    @Query("SELECT * FROM prosthesis ORDER BY deliveryDate DESC")
    fun getAll(): Flow<List<Prosthesis>>

    @Query("SELECT COUNT(*) FROM prosthesis WHERE status = :status")
    fun countByStatus(status: String): Flow<Int>
}
