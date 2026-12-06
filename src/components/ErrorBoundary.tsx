import { Component, type ReactNode } from 'react';

/** Keeps one broken screen from taking the whole app (and the student's session) down with it. */
export class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  componentDidCatch(error: Error) {
    console.error('PhyLingo screen error:', error);
  }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="page page-narrow">
        <div className="card stack" style={{ textAlign: 'center', marginTop: 40 }}>
          <h1>Something went wrong on this screen</h1>
          <p className="muted">Your progress is safe — it is saved after every answer. Reload to carry on.</p>
          <p className="small faint mono">{this.state.error.message}</p>
          <div className="row" style={{ justifyContent: 'center' }}>
            <button className="btn btn-primary" onClick={() => location.reload()}>
              Reload
            </button>
            <a className="btn btn-secondary" href="./">
              Home
            </a>
          </div>
        </div>
      </div>
    );
  }
}
