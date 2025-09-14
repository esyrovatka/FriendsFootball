import type { FC } from "react";
import { BrowserRouter } from "react-router-dom";
import AppRouter from "./AppRouter";
import { Footer, Header } from "./containers";
import "./App.scss";

const App: FC = () => {
  return (
    <div className="app">
      <BrowserRouter>
        <Header />
        <div className="main">
          <AppRouter />
        </div>
        <Footer />
      </BrowserRouter>
    </div>
  );
};

export default App;
