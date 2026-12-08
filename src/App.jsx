import "./App.css";
import Button from "./components/Button";
import Alert from "./components/Alert";
import {
  ErrorIcon,
  WarningIcon,
  InfoIcon,
  SuccessIcon,
} from "./components/AlertIcons";

function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        {/* Render ตัว Button 2 แบบ */}
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
      </div>

      <hr />

      <div
        className="alert-components-section"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          padding: "24px",
          maxWidth: "800px",
        }}
      >
        {/* Render ตัว Alert 4 แบบ */}
        <Alert type="error" icon={<ErrorIcon />}>
          This is error alert box
        </Alert>

        <Alert type="warning" icon={<WarningIcon />}>
          This is a warning alert box
        </Alert>

        <Alert type="info" icon={<InfoIcon />}>
          This is an info alert box
        </Alert>

        <Alert type="success" icon={<SuccessIcon />}>
          This is a success alert box
        </Alert>
      </div>
    </div>
  );
}

export default App;