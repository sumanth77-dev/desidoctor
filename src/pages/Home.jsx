import { useNavigate } from 'react-router-dom';
import '../styles/Home.css';

export default function Home() {
  const navigate = useNavigate();

  const handleStartHealthCheck = () => {
    navigate('/symptom-check');
  };

  return (
    <div className="home-container">
      <div className="home-content">
        <h1 className="home-title">ArogyaAI</h1>
        <p className="home-description">
          AI-powered health risk detection system that analyzes symptoms and lifestyle to predict diseases and health risks.
        </p>
        <button className="home-button" onClick={handleStartHealthCheck}>
          Start Health Check
        </button>
      </div>
    </div>
  );
}
