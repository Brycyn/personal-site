import { render, screen } from '@testing-library/react';
import { BrowserRouter as Router } from 'react-router-dom';
import Home from './Home';

describe('Home page', () => {
  test('renders hero section title', () => {
    render(
      <Router>
        <Home />
      </Router>
    );
    const titleElement = screen.getByText(/Full-Stack Software Engineer/i);
    expect(titleElement).toBeInTheDocument();
  });

  test('renders core expertise section title', () => {
    render(
      <Router>
        <Home />
      </Router>
    );
    const expertiseTitle = screen.getByText(/Core Expertise/i);
    expect(expertiseTitle).toBeInTheDocument();
  });

  test('renders CTA section title', () => {
    render(
      <Router>
        <Home />
      </Router>
    );
    const ctaTitle = screen.getByText(/Let's Connect/i);
    expect(ctaTitle).toBeInTheDocument();
  });
});
