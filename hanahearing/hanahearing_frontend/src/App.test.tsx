import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock(
  'react-router-dom',
  () => ({
    Outlet: () => <div>app-root-content</div>,
    useLocation: () => ({ pathname: '/' }),
  }),
  { virtual: true },
);

test('renders outlet content inside App root component', () => {
  render(<App />);
  expect(screen.getByText('app-root-content')).toBeInTheDocument();
});
