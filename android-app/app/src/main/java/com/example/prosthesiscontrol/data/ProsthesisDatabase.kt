package com.example.prosthesiscontrol.data

import android.content.Context
import androidx.room.Database
import androidx.room.Room
import androidx.room.RoomDatabase
import com.example.prosthesiscontrol.data.dao.ProsthesisDao
import com.example.prosthesiscontrol.data.entity.Prosthesis

@Database(entities = [Prosthesis::class], version = 1, exportSchema = false)
abstract class ProsthesisDatabase : RoomDatabase() {
    abstract fun prosthesisDao(): ProsthesisDao

    companion object {
        @Volatile
        private var Instance: ProsthesisDatabase? = null

        fun getDatabase(context: Context): ProsthesisDatabase {
            return Instance ?: synchronized(this) {
                Room.databaseBuilder(
                    context.applicationContext,
                    ProsthesisDatabase::class.java,
                    "ProsthesisDatabase"
                ).build().also { Instance = it }
            }
        }
    }
}
