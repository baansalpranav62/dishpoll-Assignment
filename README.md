# 🍽️ DishPoll - React Dish Ranking App

A modern, interactive React application for ranking and voting on dishes. Multiple users can log in, vote for their favorite dishes, and see real-time poll results with a beautiful, responsive UI.

## ✨ Features

### 🔐 Authentication
- **Secure Login System**: Username and password authentication using a static user list
- **Logout Confirmation**: Confirmation dialog before logging out to prevent accidental logouts
- **User Session Management**: Maintains user state throughout the application

### 📊 Voting System (Tab 1)
- **Dish Discovery**: Fetches dishes from a remote API endpoint
- **Rank Selection**: Users can select exactly 3 dishes and assign ranks:
  - **Rank 1** → 30 points
  - **Rank 2** → 20 points
  - **Rank 3** → 10 points
- **Flexible Editing**: 
  - Change ranks anytime, even after initial selection
  - Automatically handles rank conflicts (moving a rank from one dish to another)
  - Clear a rank by clicking the same rank button again
- **Visual Feedback**: Clear indicators showing which dishes are currently ranked

### 📈 Results Dashboard (Tab 2)
- **Real-time Rankings**: Dishes displayed in descending order of total points
- **Personal Highlights**: See your own selections clearly marked in the results
- **Point Calculation**: Automatic aggregation of points from all users' votes
- **Beautiful UI**: Clean, modern design with smooth animations

### 🎨 User Experience
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Glassmorphism effects, smooth transitions, and intuitive navigation
- **Error Handling**: Graceful error messages for API failures and edge cases
- **Loading States**: Clear feedback during data fetching

## 🛠️ Technologies Used

- **React 18.3** - UI library
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **CSS3** - Modern styling with custom animations
- **Context API** - State management for auth and polling

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** (v7 or higher) or **yarn**

## 🚀 Getting Started

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd react-dishpoll
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

### Running the Application

**Development Mode:**
```bash
npm start
```
or
```bash
npm run dev
```

The application will start on `http://localhost:5173` (or the next available port).

**Build for Production:**
```bash
npm run build
```

**Preview Production Build:**
```bash
npm run preview
```

## 👤 Sample Login Credentials

The app uses a static list of users. You can log in with any of these credentials:

| Username | Password |
|----------|----------|
| amar     | amar123  |
| akbar    | akbar123 |
| antony   | antony123|
| john     | john123  |
| paul     | paul123  |

## 📁 Project Structure

```
react-dishpoll/
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── DishCard.tsx  # Dish voting card component
│   │   ├── Navbar.tsx    # Navigation bar with logout
│   │   ├── Tabs.tsx      # Tab switcher component
│   │   └── UserBadge.tsx # Badge showing user's rank
│   ├── contexts/         # React Context providers
│   │   ├── AuthContext.tsx    # Authentication state
│   │   └── PollContext.tsx   # Polling and voting logic
│   ├── layouts/          # Layout components
│   │   └── MainLayout.tsx    # Main app layout with tabs
│   ├── pages/            # Page components
│   │   ├── LoginPage.tsx     # Login screen
│   │   ├── VoteTab.tsx       # Voting interface
│   │   └── ResultsTab.tsx    # Results dashboard
│   ├── services/         # API and data services
│   │   ├── dishesApi.ts      # Fetch dishes from API
│   │   └── usersData.ts      # Load user credentials
│   ├── styles/           # Global styles
│   │   ├── globals.css       # Main stylesheet
│   │   └── theme.css         # Theme variables
│   ├── types/            # TypeScript type definitions
│   │   ├── dish.ts
│   │   ├── user.ts
│   │   └── vote.ts
│   ├── App.tsx           # Root component
│   └── index.tsx         # Application entry point
├── users.json            # Static user credentials
├── package.json
└── README.md
```

## 🎯 How It Works

1. **Login**: Enter your username and password to access the app
2. **Vote**: Navigate to the "Vote" tab and select your top 3 dishes by assigning ranks
3. **Edit**: Change your selections anytime by clicking rank buttons
4. **View Results**: Switch to the "Results" tab to see all dishes ranked by total points
5. **Logout**: Click logout (with confirmation) when done

## 🔧 Available Scripts

- `npm start` / `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📝 Notes

- **Data Persistence**: Votes are stored in memory (React state) and will be lost on page refresh. This is by design for this demo application.
- **API Endpoint**: Dishes are fetched from `https://raw.githubusercontent.com/syook/react-dishpoll/main/db.json`
- **No Backend**: The application uses static user data and in-memory state management

## 🐛 Troubleshooting

**Port already in use?**
- Vite will automatically try the next available port, or you can specify one: `npm start -- --port 3000`

**Dependencies not installing?**
- Try deleting `node_modules` and `package-lock.json`, then run `npm install` again

**API not loading?**
- Check your internet connection
- Verify the API endpoint is accessible: `https://raw.githubusercontent.com/syook/react-dishpoll/main/db.json`

## 📄 License

This project is private and for demonstration purposes.

---

**Built with ❤️ using React and TypeScript**
