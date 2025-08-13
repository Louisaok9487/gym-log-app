
import React from 'react';
import { XIcon } from './icons/XIcon';

interface DeleteConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const DeleteConfirmationModal: React.FC<DeleteConfirmationModalProps> = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) return null;

  return (
    <div 
        className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4 transition-opacity duration-300" 
        aria-modal="true" 
        role="dialog"
    >
      <div className="bg-dark-surface rounded-2xl p-6 md:p-8 w-full max-w-md border border-dark-border shadow-2xl relative transform transition-all duration-300 scale-95 opacity-0 animate-fade-in-scale">
        <button 
            onClick={onClose} 
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-dark-card transition-colors" 
            aria-label="Close modal"
        >
          <XIcon className="w-6 h-6 text-medium-text" />
        </button>
        
        <h3 className="text-2xl font-bold text-light-text mb-4">Confirm Deletion</h3>
        <p className="text-medium-text mb-8">
          Are you sure you want to permanently delete this log entry? This action cannot be undone.
        </p>

        <div className="flex justify-end gap-4">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-dark-card border border-dark-border font-semibold text-light-text rounded-lg hover:bg-dark-border transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-6 py-2 bg-red-600 border border-red-500 font-bold text-white rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
      <style>{`
        @keyframes fade-in-scale {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in-scale {
          animation: fade-in-scale 0.2s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default DeleteConfirmationModal;
