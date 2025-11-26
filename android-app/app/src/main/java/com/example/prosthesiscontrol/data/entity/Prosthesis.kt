package com.example.prosthesiscontrol.data.entity

import androidx.room.Entity
import androidx.room.PrimaryKey

@Entity(tableName = "prosthesis")
data class Prosthesis(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val patientName: String,
    val type: String,
    val laboratory: String,
    val deliveryDate: String,
    val status: String
)
