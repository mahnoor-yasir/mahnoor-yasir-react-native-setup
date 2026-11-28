# React Native Task Manager & Profile App (Assignment 2)

This is a React Native mobile application developed as part of Assignment 2. The app consists of a Sign Up and a Login screen, demonstrating core React Native concepts like UI design, component reusability, state management, and conditional rendering.

## 🚀 Features

*   **Component-Based UI:** Reusable `CustomInput` and `CustomButton` components used across screens.
*   **State Management:** Handled using standard `useState` hooks.
*   **Conditional Rendering:** Screen switching (Sign Up to Login) is done without any navigation libraries (like React Navigation).
*   **Authentication Logic:** 
    *   User details are stored in an array of objects.
    *   Login validates the entered email and password against the stored data.
    *   Displays alerts for successful login or user not found.

## 📱 Screens

1.  **Sign Up Screen:** Allows users to enter their Full Name, Email, and Password. Pressing "Register" saves the data and automatically redirects to the Login screen.
2.  **Login Screen:** Allows users to enter their Email and Password. Pressing "Log In" validates the credentials against the saved users array.

## 🛠️ Technologies Used

*   **React Native** (Core components only: `View`, `Text`, `TextInput`, `TouchableOpacity`, `Alert`, `StyleSheet`).
*   **JavaScript** (ES6+).
*   **No external UI libraries** (e.g., React Native Elements) and **No Navigation libraries** were used, strictly following the assignment rules.

## ⚙️ How to Run the Project

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/mahnoo-yasir/mahnoo-yasir-react-native-setup.git
