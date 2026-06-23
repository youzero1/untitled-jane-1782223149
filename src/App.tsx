import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HelloWorldPage from '@/pages/HelloWorldPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HelloWorldPage />} />
      </Routes>
    </BrowserRouter>
  );
}
