



## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
# 📱 Metal Prices App

A simple React Native application that displays live (mocked) prices of precious metals and mimics a real-world financial product experience.

---

## 🚀 Features

* View prices of:

  * Gold
  * Silver
  * Platinum
  * Palladium
* Each metal loads **independently**
* Loading indicators for each metal
* Error handling for failed requests
* Click on a metal to view detailed information
* Clean and minimal UI

---

## 🧠 Tech Stack

* React Native (Expo)
* React Navigation
* JavaScript (ES6)

---

## 📂 Project Structure

```
/src
  /screens
    HomeScreen.js
    DetailsScreen.js
  /components
    MetalCard.js
  /services
    api.js
App.js
```

---

## ⚙️ Installation & Setup

1. Clone the repository:

```
git clone https://github.com/your-username/metal-app.git
cd metal-app
```

2. Install dependencies:

```
npm install
```

3. Start the app:

```
npm start
```

4. Run on device:

* Press `a` → Android emulator
* OR scan QR using Expo Go app

---

## 📊 Functionality

### Home Screen

* Displays all metals
* Each card shows:

  * Name
  * Price
  * Last updated time
* Each metal fetches data separately

### Details Screen

* Shows:

  * Current price
  * Open price
  * Close price
  * Timestamp

---

## ⚠️ Notes

* Mock API is used to simulate real-time data
* Designed to demonstrate:

  * API handling
  * State management
  * Navigation
  * Error & loading states

---

## 🏁 Future Improvements

* Integrate real API
* Add pull-to-refresh
* Improve UI styling
* Add animations

---

## 👨‍💻 Author

Phanindra Gullapudi
GitHub: https://github.com/PhanidrasGitHub

---
