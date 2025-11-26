package com.example.prosthesiscontrol.ui

import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.navigation.NavType
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.navArgument
import androidx.navigation.compose.rememberNavController
import com.example.prosthesiscontrol.screens.LoginScreen
import com.example.prosthesiscontrol.screens.ProsthesisFormScreen
import com.example.prosthesiscontrol.screens.ProsthesisListScreen
import com.example.prosthesiscontrol.screens.ReportScreen
import com.example.prosthesiscontrol.viewmodel.ProsthesisViewModel
import com.example.prosthesiscontrol.viewmodel.ReportViewModel

sealed class Screen(val route: String) {
    data object Login : Screen("login")
    data object List : Screen("prosthesis_list")
    data object Form : Screen("prosthesis_form?prosthesisId={prosthesisId}")
    data object Report : Screen("report")
}

@Composable
fun ProsthesisNavHost(modifier: Modifier = Modifier) {
    val navController = rememberNavController()
    val context = LocalContext.current
    val prosthesisViewModel: ProsthesisViewModel = viewModel(factory = ProsthesisViewModel.provideFactory(context = context))
    val reportViewModel: ReportViewModel = viewModel(factory = ReportViewModel.provideFactory(context = context))

    NavHost(
        navController = navController,
        startDestination = Screen.Login.route,
        modifier = modifier
    ) {
        composable(Screen.Login.route) {
            LoginScreen(onLoginSuccess = { navController.navigate(Screen.List.route) {
                popUpTo(Screen.Login.route) { inclusive = true }
            } })
        }
        composable(Screen.List.route) {
            ProsthesisListScreen(
                viewModel = prosthesisViewModel,
                onAdd = { navController.navigate("prosthesis_form?prosthesisId=-1") },
                onEdit = { prosthesisId ->
                    navController.navigate("prosthesis_form?prosthesisId=$prosthesisId")
                },
                onReport = { navController.navigate(Screen.Report.route) }
            )
        }
        composable(
            route = Screen.Form.route,
            arguments = listOf(navArgument("prosthesisId") { type = NavType.LongType; defaultValue = -1L })
        ) { backStackEntry ->
            val id = backStackEntry.arguments?.getLong("prosthesisId") ?: -1L
            ProsthesisFormScreen(
                viewModel = prosthesisViewModel,
                prosthesisId = id,
                onBack = { navController.popBackStack() }
            )
        }
        composable(Screen.Report.route) {
            ReportScreen(viewModel = reportViewModel, onBack = { navController.popBackStack() })
        }
    }
}
