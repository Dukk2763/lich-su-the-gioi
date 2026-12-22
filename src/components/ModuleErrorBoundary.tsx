import React from 'react';
import { AlertTriangle, RotateCcw, Home } from 'lucide-react';

interface ModuleErrorBoundaryProps {
  children: React.ReactNode;
  resetKey?: string | number | null;
  moduleLabel?: string;
  onResetHome?: () => void;
}

interface ModuleErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
  isChunkError: boolean;
}

export class ModuleErrorBoundary extends React.Component<
  ModuleErrorBoundaryProps,
  ModuleErrorBoundaryState
> {
  constructor(props: ModuleErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      errorMessage: '',
      isChunkError: false,
    };
  }

  static getDerivedStateFromError(error: unknown): ModuleErrorBoundaryState {
    const msg =
      error instanceof Error
        ? error.message
        : typeof error === 'string'
        ? error
        : 'Đã xảy ra lỗi không mong muốn khi hiển thị chuyên mục này.';
    const isChunkError =
      /Failed to fetch dynamically imported module|Importing a module script failed|ChunkLoadError|Loading chunk/i.test(
        msg
      );
    return {
      hasError: true,
      errorMessage: msg,
      isChunkError,
    };
  }

  componentDidUpdate(prevProps: ModuleErrorBoundaryProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({
        hasError: false,
        errorMessage: '',
        isChunkError: false,
      });
    }
  }

  handleRetry = () => {
    if (this.state.isChunkError) {
      window.location.reload();
      return;
    }
    this.setState({
      hasError: false,
      errorMessage: '',
      isChunkError: false,
    });
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="rounded-xl border border-stone-800 bg-[#151412] p-8 sm:p-10 text-center space-y-4 max-w-xl mx-auto my-8">
        <div className="w-11 h-11 rounded-lg bg-amber-500/15 border border-amber-500/35 text-amber-400 flex items-center justify-center mx-auto">
          <AlertTriangle className="w-5 h-5" />
        </div>
        <div className="space-y-1.5">
          <h3 className="text-lg font-bold text-stone-100">
            {this.state.isChunkError
              ? 'Không tải được dữ liệu chuyên mục'
              : `Gặp sự cố khi mở ${this.props.moduleLabel || 'chuyên mục này'}`}
          </h3>
          <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
            {this.state.isChunkError
              ? 'Kết nối mạng bị gián đoạn hoặc ứng dụng vừa có bản cập nhật mới. Hãy tải lại trang để đồng bộ.'
              : this.state.errorMessage}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
          <button
            type="button"
            onClick={this.handleRetry}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{this.state.isChunkError ? 'Tải lại trang' : 'Thử lại'}</span>
          </button>
          {this.props.onResetHome && (
            <button
              type="button"
              onClick={() => {
                this.setState({
                  hasError: false,
                  errorMessage: '',
                  isChunkError: false,
                });
                this.props.onResetHome?.();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1c1b18] hover:bg-[#262420] text-stone-200 border border-stone-700 text-xs font-semibold transition-colors cursor-pointer"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Về trang chủ</span>
            </button>
          )}
        </div>
      </div>
    );
  }
}
