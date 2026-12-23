import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'Ocorreu um erro inesperado ao calcular esta data.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Luach Chabad UI Error:', error, info);
  }

  handleReset = () => {
    this.setState({ hasError: false, message: '' });
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          className="flex min-h-dvh items-center justify-center p-4"
          style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}
        >
          <div className="luach-card max-w-md p-6 text-center">
            <h1
              className="font-serif-editorial text-xl font-semibold"
              style={{ color: 'var(--color-primary)' }}
            >
              Não foi possível exibir esta data
            </h1>
            <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={this.handleReset}
              className="mt-4 rounded-xl px-4 py-2 text-xs font-semibold"
              style={{ backgroundColor: 'var(--color-primary)', color: '#FAF8F4' }}
            >
              Voltar para Hoje
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
