# ArogyaAI - Healthcare AI Frontend

ArogyaAI is an AI-powered health risk detection system built with React and Vite. It analyzes symptoms and lifestyle to predict diseases and health risks.

## Project Structure

```
arogya-ai-frontend/
├── src/
│   ├── components/          # Reusable React components
│   │   ├── Navbar.jsx
│   │   ├── SymptomForm.jsx
│   │   ├── SeveritySelector.jsx
│   │   ├── RiskCard.jsx
│   │   ├── HealthChart.jsx
│   │   ├── FoodRecommendations.jsx
│   │   └── EmergencyAlert.jsx
│   ├── pages/               # Page components (routes)
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   ├── SymptomCheck.jsx
│   │   ├── Results.jsx
│   │   ├── History.jsx
│   │   └── Profile.jsx
│   ├── services/            # API and service functions
│   │   ├── supabaseClient.js    # Supabase initialization & auth
│   │   └── api.js               # Axios API client
│   ├── context/             # React Context for state management
│   ├── styles/              # CSS stylesheets
│   │   ├── index.css        # Global styles
│   │   ├── Home.css
│   │   ├── Navbar.css
│   │   ├── Pages.css
│   │   ├── Components.css
│   │   └── App.css
│   ├── App.jsx              # Main App component with routing
│   └── main.jsx             # React DOM root
├── .env.example             # Environment variables template
├── .env.local               # Local environment variables (git ignored)
├── package.json
└── vite.config.js
```

## Features

- **AI-Powered Symptom Analysis**: Analyze symptoms and get health risk predictions
- **User Authentication**: Secure login with Supabase
- **Health Dashboard**: Track health records and history
- **Interactive UI**: Responsive design with modern styling
- **API Integration**: RESTful API integration with Axios
- **Database**: Supabase for real-time database and authentication

## Prerequisites

- Node.js 14+ and npm (or yarn)
- Git

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd arogya-ai-frontend
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

```bash
cp .env.example .env.local
```

4. Edit `.env.local` and add your configuration:

```
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-supabase-key
VITE_API_BASE_URL=http://localhost:3000/api
```

## Running the Application

### Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Available Routes

| Route            | Component    | Description                        |
| ---------------- | ------------ | ---------------------------------- |
| `/`              | Home         | Landing page with app introduction |
| `/login`         | Login        | User authentication page           |
| `/dashboard`     | Dashboard    | User health dashboard              |
| `/symptom-check` | SymptomCheck | Symptom analysis form              |
| `/results`       | Results      | Health assessment results          |
| `/history`       | History      | User health history                |
| `/profile`       | Profile      | User profile management            |

## Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Supabase** - Backend & authentication
- **Axios** - HTTP client
- **Chart.js & react-chartjs-2** - Data visualization
- **CSS3** - Styling

## Dependencies

```json
{
  "react": "^18.0.0",
  "react-dom": "^18.0.0",
  "react-router-dom": "^6.0.0",
  "@supabase/supabase-js": "^2.0.0",
  "axios": "^1.0.0",
  "chart.js": "^4.0.0",
  "react-chartjs-2": "^5.0.0"
}
```

## Component Overview

### Pages

- **Home**: Landing page with introduction and CTA button
- **Login**: Authentication page for user login
- **Dashboard**: Overview of user's health metrics
- **SymptomCheck**: Form to input symptoms for analysis
- **Results**: Display analysis results and predictions
- **History**: Show past health assessments
- **Profile**: User profile settings and personal info

### Components

- **Navbar**: Navigation bar with links to all pages
- **SymptomForm**: Form for symptom input
- **SeveritySelector**: Component to select symptom severity
- **RiskCard**: Display risk assessment results
- **HealthChart**: Visualize health metrics with charts
- **FoodRecommendations**: Display dietary recommendations
- **EmergencyAlert**: Show emergency health warnings

### Services

- **supabaseClient.js**: Handles authentication and database operations
- **api.js**: Manages API calls to the backend

## Development Workflow

1. Create features in feature branches
2. Use components from the `components/` folder
3. Create new pages in the `pages/` folder
4. Add styling in the `styles/` folder
5. Use services in `services/` for API calls
6. Update routes in `App.jsx` if needed

## Environment Variables

Create a `.env.local` file in the root directory with:

```env
# Supabase
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_anon_key

# API
VITE_API_BASE_URL=http://localhost:3000/api

# App Config
VITE_APP_NAME=ArogyaAI
VITE_APP_VERSION=1.0.0
```

## Deployment

### Vercel Deployment

```bash
npm install -g vercel
vercel
```

### Netlify Deployment

1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify

## Contributing

1. Create a feature branch
2. Make your changes
3. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, please open an issue in the repository or contact the development team.

## Future Enhancements

- [ ] Mobile app version
- [ ] Advanced analytics dashboard
- [ ] Telemedicine integration
- [ ] Multi-language support
- [ ] Push notifications
- [ ] Offline mode
