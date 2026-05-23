import { AlertTriangle } from 'lucide-react';

import { Button } from './Button';

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export const ErrorState = ({ message, onRetry }: ErrorStateProps) => (
  <div className="state state--error">
    <div className="state__icon state__icon--danger">
      <AlertTriangle size={24} />
    </div>
    <h3>Unable to load data</h3>
    <p>{message}</p>
    {onRetry && (
      <div className="state__action">
        <Button onClick={onRetry} variant="secondary">
          Retry
        </Button>
      </div>
    )}
  </div>
);

