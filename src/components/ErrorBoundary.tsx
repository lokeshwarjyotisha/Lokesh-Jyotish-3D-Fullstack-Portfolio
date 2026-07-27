import React, { ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  declare props: Props;

  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error in React Component Tree:', error, errorInfo);
  }

  private handleReload = () => {
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#060103] text-white flex items-center justify-center p-6 font-mono">
          <div className="max-w-md w-full bg-[#120307] border border-red-500/40 rounded-3xl p-8 space-y-6 text-center shadow-2xl shadow-red-950/80">
            <div className="w-16 h-16 bg-red-950/80 border border-red-500/50 rounded-2xl flex items-center justify-center mx-auto text-red-400">
              <AlertTriangle className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-bold font-serif text-white">System Recovery Mode</h2>
              <p className="text-xs text-rose-200/80 leading-relaxed">
                An unexpected graphics or interface glitch occurred. Tap below to reload the 3D workstation seamlessly.
              </p>
            </div>

            {this.state.error && (
              <div className="bg-black/80 border border-red-900/50 p-3 rounded-xl text-[11px] text-red-300 overflow-x-auto max-h-24 text-left">
                <code>{this.state.error.message || 'WebGL Context or Render Issue'}</code>
              </div>
            )}

            <button
              onClick={this.handleReload}
              className="w-full py-3 px-6 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-red-900/50 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Reload 3D Portfolio</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
