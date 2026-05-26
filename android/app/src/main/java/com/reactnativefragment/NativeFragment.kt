package com.reactnativefragment

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.Button
import android.widget.ProgressBar
import android.widget.TextView
import android.widget.Toast
import androidx.fragment.app.Fragment

/**
 * NativeFragment: 纯原生 Android Fragment, 不包含任何 React Native 组件.
 * 与 HostFragment (内部嵌 RN) 形成对比, 展示原生 Fragment 和 RN Fragment
 * 在同一个 BottomNavigationView 中共存.
 */
class NativeFragment : Fragment() {

    private var clickCount = 0
    private lateinit var tvCounter: TextView
    private lateinit var progressBar: ProgressBar

    override fun onCreateView(
        inflater: LayoutInflater,
        container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View {
        return inflater.inflate(R.layout.fragment_native, container, false)
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)

        tvCounter = view.findViewById(R.id.tv_counter)
        progressBar = view.findViewById(R.id.progress_bar)

        view.findViewById<Button>(R.id.btn_increment).setOnClickListener {
            clickCount++
            tvCounter.text = clickCount.toString()
            updateProgress()
        }

        view.findViewById<Button>(R.id.btn_decrement).setOnClickListener {
            clickCount--
            tvCounter.text = clickCount.toString()
            updateProgress()
        }

        view.findViewById<Button>(R.id.btn_reset).setOnClickListener {
            clickCount = 0
            tvCounter.text = "0"
            progressBar.progress = 0
            Toast.makeText(requireContext(), "计数器已重置", Toast.LENGTH_SHORT).show()
        }
    }

    private fun updateProgress() {
        val progress = when {
            clickCount <= 0 -> 0
            clickCount >= 10 -> 100
            else -> clickCount * 10
        }
        progressBar.progress = progress
    }
}
