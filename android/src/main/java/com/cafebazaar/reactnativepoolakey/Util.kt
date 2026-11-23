package com.cafebazaar.reactnativepoolakey

import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.WritableArray
import com.facebook.react.bridge.WritableMap
import kotlin.reflect.KVisibility
import kotlin.reflect.full.memberProperties

object Util {
  /**
   * Bridge value for a Poolakey result. Lists must be arrays: reflecting an
   * ArrayList reads the private elementData field and crashes the process.
   */
  fun toWritable(value: Any?): Any? {
    return when (value) {
      null -> null
      is String -> value
      is Int -> value
      is Boolean -> value
      is Double -> value
      is Float -> value.toDouble()
      is Long -> value
      is Enum<*> -> value.toString()
      is Map<*, *> -> writableMapOf(value)
      is Iterable<*> -> writableArrayOf(value)
      is Array<*> -> writableArrayOf(value.asList())
      else -> getWritableMapOf(value)
    }
  }

  fun getWritableMapOf(obj: Any): WritableMap {
    val writableMap = Arguments.createMap()
    for (property in obj::class.memberProperties) {
      if (property.visibility != KVisibility.PUBLIC) continue
      val value = try {
        property.getter.call(obj)
      } catch (ignored: Exception) {
        continue
      }
      putValue(writableMap, property.name, value)
    }
    return writableMap
  }

  private fun writableMapOf(source: Map<*, *>): WritableMap {
    val writableMap = Arguments.createMap()
    for ((key, value) in source) {
      if (key is String) putValue(writableMap, key, value)
    }
    return writableMap
  }

  private fun writableArrayOf(source: Iterable<*>): WritableArray {
    val array = Arguments.createArray()
    for (item in source) {
      when (val writable = toWritable(item)) {
        null -> array.pushNull()
        is String -> array.pushString(writable)
        is Int -> array.pushInt(writable)
        is Boolean -> array.pushBoolean(writable)
        is Double -> array.pushDouble(writable)
        is Long -> array.pushDouble(writable.toDouble())
        is WritableMap -> array.pushMap(writable)
        is WritableArray -> array.pushArray(writable)
        else -> array.pushString(writable.toString())
      }
    }
    return array
  }

  private fun putValue(writableMap: WritableMap, key: String, value: Any?) {
    when (val writable = toWritable(value)) {
      null -> return
      is String -> writableMap.putString(key, writable)
      is Int -> writableMap.putInt(key, writable)
      is Boolean -> writableMap.putBoolean(key, writable)
      is Double -> writableMap.putDouble(key, writable)
      is Long -> writableMap.putLong(key, writable)
      is WritableMap -> writableMap.putMap(key, writable)
      is WritableArray -> writableMap.putArray(key, writable)
      else -> writableMap.putString(key, writable.toString())
    }
  }
}
