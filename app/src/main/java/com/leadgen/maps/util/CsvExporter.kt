package com.leadgen.maps.util

import android.content.ContentValues
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.os.Environment
import android.provider.MediaStore
import androidx.core.content.FileProvider
import com.leadgen.maps.data.PlaceResult
import java.io.File
import java.io.OutputStreamWriter
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

object CsvExporter {

    private const val HEADER = "Name,Address,Phone"

    /**
     * Saves [results] to a CSV file in the public Downloads folder and returns its [Uri].
     * Returns null if [results] is empty.
     */
    fun export(context: Context, results: List<PlaceResult>): Uri? {
        if (results.isEmpty()) return null

        val timestamp = SimpleDateFormat("yyyyMMdd_HHmmss", Locale.US).format(Date())
        val fileName = "leadgen_$timestamp.csv"
        val csv = buildCsv(results)

        return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            val values = ContentValues().apply {
                put(MediaStore.Downloads.DISPLAY_NAME, fileName)
                put(MediaStore.Downloads.MIME_TYPE, "text/csv")
                put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS)
            }
            val resolver = context.contentResolver
            val uri = resolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values)
                ?: return null
            resolver.openOutputStream(uri)?.use { out ->
                OutputStreamWriter(out).use { it.write(csv) }
            }
            uri
        } else {
            val dir = context.getExternalFilesDir(null) ?: context.filesDir
            val file = File(dir, fileName)
            file.writeText(csv)
            FileProvider.getUriForFile(
                context,
                context.packageName + ".fileprovider",
                file
            )
        }
    }

    /**
     * Builds a share intent for a CSV [uri].
     */
    fun shareIntent(uri: Uri): Intent = Intent(Intent.ACTION_SEND).apply {
        type = "text/csv"
        putExtra(Intent.EXTRA_STREAM, uri)
        addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
    }

    private fun buildCsv(results: List<PlaceResult>): String = buildString {
        appendLine(HEADER)
        results.forEach { r ->
            append(escape(r.name)).append(',')
            append(escape(r.address)).append(',')
            append(escape(r.phone)).append('\n')
        }
    }

    private fun escape(value: String): String {
        val needsQuote = value.contains(',') || value.contains('"') || value.contains('\n')
        val sanitized = value.replace("\"", "\"\"")
        return if (needsQuote) "\"$sanitized\"" else sanitized
    }
}
