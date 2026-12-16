import { Component, type ReactNode } from 'react'
export default class ErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(e: unknown) { console.warn('3D scene failed to load:', e) }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}
