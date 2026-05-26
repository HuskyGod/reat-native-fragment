package com.reactnativefragment

import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import androidx.fragment.app.Fragment
import com.facebook.react.ReactFragment
import com.facebook.react.modules.core.DefaultHardwareBackBtnHandler
import com.google.android.material.bottomnavigation.BottomNavigationView

/**
 * MainActivity: 使用原生 BottomNavigationView 切换 Fragment,
 * 支持原生 Fragment 和 RN Fragment 混排.
 *
 * Tab 映射关系:
 *   R.id.nav_home      → HostFragment(componentName="HomeTab")     [RN]
 *   R.id.nav_profile   → HostFragment(componentName="ProfileTab")  [RN]
 *   R.id.nav_settings  → HostFragment(componentName="SettingsTab") [RN]
 *   R.id.nav_native    → NativeFragment                            [纯原生]
 *
 * 架构层级:
 *   MainActivity (AppCompatActivity)
 *     ├── FragmentContainerView (切换 Fragment)
 *     │     ├── HostFragment (原生 Fragment → 内嵌 ReactFragment)
 *     │     └── NativeFragment (纯原生 Fragment, 无 RN)
 *     └── BottomNavigationView (原生 Tab 按钮)
 */
class MainActivity : AppCompatActivity(), DefaultHardwareBackBtnHandler {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        val bottomNav = findViewById<BottomNavigationView>(R.id.bottom_nav)

        // 默认选中 Home Tab
        if (savedInstanceState == null) {
            loadFragment(HostFragment.newInstance("HomeTab", "Home"))
        }

        // Tab 切换监听
        bottomNav.setOnItemSelectedListener { item ->
            when (item.itemId) {
                R.id.nav_home -> loadFragment(
                    HostFragment.newInstance("HomeTab", "Home")
                )
                R.id.nav_profile -> loadFragment(
                    HostFragment.newInstance("ProfileTab", "Profile")
                )
                R.id.nav_settings -> loadFragment(
                    HostFragment.newInstance("SettingsTab", "Settings")
                )
                R.id.nav_native -> loadFragment(NativeFragment())
            }
            true
        }
    }

    /**
     * 切换 FragmentContainerView 中显示的 Fragment.
     */
    private fun loadFragment(fragment: Fragment) {
        supportFragmentManager
            .beginTransaction()
            .replace(R.id.fragment_container, fragment)
            .commit()
    }

    override fun invokeDefaultOnBackPressed() {
        super.onBackPressed()
    }

    override fun onBackPressed() {
        val reactFragment = findReactFragment()
        val handled = reactFragment?.onBackPressed() ?: false
        if (!handled) {
            super.onBackPressed()
        }
    }

    /**
     * 从 Fragment 层级中查找当前显示的 ReactFragment.
     */
    private fun findReactFragment(): ReactFragment? {
        val hostFragment =
            supportFragmentManager.findFragmentById(R.id.fragment_container) as? HostFragment
        return hostFragment?.childFragmentManager
            ?.findFragmentById(R.id.rn_fragment_container) as? ReactFragment
    }
}
