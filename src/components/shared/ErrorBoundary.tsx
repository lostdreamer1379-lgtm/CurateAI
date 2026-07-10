import { Component, type ErrorInfo, type ReactNode } from 'react';
import { RefreshCw, AlertTriangle } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // In a real deployment this would report to an error-tracking service.
    // eslint-disable-next-line no-console
    console.error('CurateAI crashed:', error, info.componentStack);
  }

  handleReload = () => {
    this.setState({ hasError: false });
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="fixed inset-0 z-[999] flex items-center justify-center bg-bg px-4">
        <div className="glass-panel glow-border w-full max-w-sm rounded-3xl p-8 text-center">
          <span className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-danger/15 text-danger">
            <AlertTriangle size={24} />
          </span>
          <h1 className="font-display text-lg font-medium text-text-primary">
            Something went wrong.
          </h1>
          <p className="mt-2 text-sm text-text-secondary">
            CurateAI hit an unexpected error. Reloading usually fixes it.
          </p>
          <button
            type="button"
            onClick={this.handleReload}
            className="btn-primary mt-6 w-full"
          >
            <RefreshCw size={16} />
            Reload CurateAI
          </button>
        </div>
      </div>
    );
  }
}
