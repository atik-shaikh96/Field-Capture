# Field Inspection App

A robust, offline-first solution for field agents to capture and label photo evidence in remote locations.

## 📋 Quick Specs

- **Framework:** Expo SDK 54 (React Native)
- **Language:** TypeScript
- **Storage:** `expo-sqlite` (Relational database for high-performance offline data)
- **Data Integrity:** Timestamps are locked at the **exact moment of capture** to ensure evidence accuracy.

## 🚀 How to Run

1. **Install:** `npm install`
2. **Start:** `npx expo start`
3. **View:** Scan the QR code with the **Expo Go** app on your mobile device.

---

## 🏗 System Architecture

### High-Level Design (HLD)

The app uses a **Unidirectional Data Flow**. Actions from the UI (like taking a photo) are processed by a logic layer, persisted in a local database, and then reflected back in the UI list. This ensures the app remains predictable and data is never lost.

### Architecture Diagram

```text
┌──────────────────────────┐      ┌──────────────────────────┐
│      User Interface      │      │      Business Logic      │
│ (Camera, List, & Modal)  │ ───> │   (Custom React Hook)    │
└───────────▲──────────────┘      └────────────┬─────────────┘
            │                                  │
    [Reactive Updates]                 [Database Commands]
            │                                  │
┌───────────┴──────────────┐      ┌────────────▼─────────────┐
│    Display Components    │      │    SQLite Persistence    │
│  (Memoized for Speed)    │ <─── │  (Offline Data Service)  │
└──────────────────────────┘      └──────────────────────────┘
```

### Low-Level Design (LLD)

- **`DBService`**: A dedicated service that handles all database communication asynchronously, ensuring the app never "freezes" during saves.
- **`useFieldCapture`**: A custom hook that acts as the "brain," managing the photo list state and coordinating between the camera and the database.
- **`PhotoItem`**: A high-performance component optimized with `React.memo` to ensure smooth 60FPS scrolling even with hundreds of photos.
- **`LabelModal`**: A controlled UI element that enforces business rules (e.g., "Label is required").

---

## 🛠 Key Technical Decisions

- **Modular Structure:** Code is organized into `services`, `hooks`, and `components`. This makes the app **scalable**—adding new features (like GPS or Sync) won't require rewriting existing code.
- **Battery Optimization:** The camera hardware is unmounted when not in use. This prevents device overheating and extends battery life for agents working 8+ hour shifts.
- **Path Aliasing:** Used `@/` aliases for cleaner imports and better maintainability as the project grows.

---

## 🔮 Future Roadmap

### 1. Security & Authentication

- **Biometric Login:** FaceID/Fingerprint access for field security.
- **Secure Storage:** Encrypting sensitive session data on the device.

### 2. Advanced Offline Sync

- **Upload Queue:** A background system to "retry" uploads automatically once the agent reaches an area with internet.
- **Delta Syncing:** Only uploading new or changed data to save mobile data usage.

### 3. Scalability & Performance

- **Camera Lifecycle Optimization:** Automatically unmounting the camera hardware immediately after capture to save battery and reduce device heat while the user is labeling the photo.
- **Image Compression:** Automatically shrinking high-res photos to save device storage space.
- **Permanent Persistence:** Moving photos from temporary cache to a permanent folder to prevent OS-level cleanup.

### 4. Field Intelligence

- **GPS Metadata:** Automatically tagging photos with precise location coordinates.
- **Offline Mapping:** Allowing agents to see their inspection points on a map without a data connection.

## 📸 App Walkthrough

<div align="center">
  <table style="border-collapse: collapse; border: none;">
    <tr>
      <td align="center" style="border: none;">
        <img src="./assets/appDemo/appDemo1.png" width="250" alt="Initial State" /><br />
        <b>1. Initial State</b>
      </td>
      <td align="center" style="border: none;">
        <img src="./assets/appDemo/appDemo2.png" width="250" alt="Photo Labeling" /><br />
        <b>2. Photo Labeling</b>
      </td>
      <td align="center" style="border: none;">
        <img src="./assets/appDemo/appDemo3.png" width="250" alt="Evidence List" /><br />
        <b>3. Evidence List</b>
      </td>
    </tr>
  </table>
</div>
