package com.reactnativefragment

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import androidx.fragment.app.Fragment
import com.facebook.react.ReactFragment

/**
 * HostFragment: 原生 Android Fragment, 通过参数 [ARG_COMPONENT_NAME] 决定内部嵌入
 * 哪个 React Native 组件.
 *
 * 每个 BottomNavigationView Tab 对应一个 HostFragment 实例, 并传入不同的 componentName:
 *   - "HomeTab"      → HomeScreen
 *   - "ProfileTab"   → ProfileScreen
 *   - "SettingsTab"  → SettingsScreen
 *
 * 嵌套结构:
 *   MainActivity
 *     ├── BottomNavigationView  (原生 Tab 按钮)
 *     └── HostFragment  (原生 Fragment, 随 Tab 切换)
 *           ├── TextView  (原生标题)
 *           └── ReactFragment  (React Native 组件)
 */
class HostFragment : Fragment() {

    companion object {
        const val ARG_COMPONENT_NAME = "componentName"
        const val ARG_TITLE = "title"

        fun newInstance(componentName: String, title: String): HostFragment {
            return HostFragment().apply {
                arguments = Bundle().apply {
                    putString(ARG_COMPONENT_NAME, componentName)
                    putString(ARG_TITLE, title)
                }
            }
        }
    }

    private val componentName: String
        get() = arguments?.getString(ARG_COMPONENT_NAME) ?: "HomeTab"

    private val title: String
        get() = arguments?.getString(ARG_TITLE) ?: "Tab"

    override fun onCreateView(
        inflater: LayoutInflater,
        container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View {
        return inflater.inflate(R.layout.fragment_host, container, false)
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)

        if (savedInstanceState == null) {
            // 根据传入的 componentName 创建不同的 ReactFragment
            val reactFragment: Fragment = ReactFragment.Builder()
                .setComponentName(componentName)
                .build()

            childFragmentManager
                .beginTransaction()
                .replace(R.id.rn_fragment_container, reactFragment)
                .commit()
        }
    }
}
