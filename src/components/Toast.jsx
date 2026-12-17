import { Check } from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';

export default function Toast() {
  const { toast } = useStore();
  return (
    <div className="toast-region" aria-live="polite">
      {toast && (
        <div className="toast" key={toast.key}>
          <Check size={16} /> {toast.message}
        </div>
      )}
    </div>
  );
}
