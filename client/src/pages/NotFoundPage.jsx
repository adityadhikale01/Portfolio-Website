import React from 'react';
import { Terminal, ArrowLeft, Home, Search } from 'lucide-react';
import Button from '../components/common/Button';

export const NotFoundPage = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full bg-[#111512] border border-[#252C26] rounded-xl p-8 text-center space-y-6 shadow-2xl">
        
        {/* Terminal Header */}
        <div className="w-12 h-12 rounded-lg bg-[#161B18] border border-[#252C26] mx-auto flex items-center justify-center text-[#B7F36B]">
          <Terminal className="w-6 h-6" />
        </div>

        <div className="space-y-2">
          <div className="font-mono text-xs text-[#B7F36B] uppercase tracking-wider">
            HTTP // 404
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#F1F4EE]">
            Resource Not Found
          </h1>
          <p className="text-xs sm:text-sm text-[#9BA49B] leading-relaxed">
            The requested URI path does not correspond to an existing route, project slug, or API endpoint.
          </p>
        </div>

        {/* Monospace Diagnostic Box */}
        <div className="bg-[#0B0D0C] border border-[#252C26] rounded-lg p-3 text-left font-mono text-[11px] text-[#616D62] space-y-1">
          <div>$ ping path</div>
          <div className="text-red-400">Error: host unreachable (ENOTFOUND)</div>
          <div>$ exit code: 1</div>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button to="/" variant="primary" size="sm" icon={Home}>
            Return Home
          </Button>
          <Button to="/projects" variant="outline" size="sm" icon={Search}>
            Browse Projects
          </Button>
        </div>

      </div>
    </div>
  );
};

export default NotFoundPage;
