
import React, { useState, useEffect } from 'react';
import { type LogEntry as LogEntryType, type LogEntryInput } from './types';
import HistoryView from './components/HistoryView';
import ExerciseSelectorModal from './components/ExerciseSelectorModal';
import DeleteConfirmationModal from './components/DeleteConfirmationModal';
import { PlusCircleIcon } from './components/icons/PlusCircleIcon';
import { supabase } from './services/supabaseClient';

function App() {
  const [log, setLog] = useState<LogEntryType[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [confirmingDeleteId, setConfirmingDeleteId] = useState<number | null>(null);

  useEffect(() => {
    const fetchLog = async () => {
      setIsLoading(true);
      setError(null); // Clear previous errors
      const { data, error } = await supabase
        .from('louistraining')
        .select('id, date, exercise_name, body_part, created_at, weight')
        .order('date', { ascending: false })
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching log:', error);
        setError(`Failed to fetch workout data: ${error.message}. Please check your connection and database schema, then refresh.`);
      } else {
        setLog(data || []);
      }
      setIsLoading(false);
    };
    fetchLog();
  }, []);

  const addLogEntry = async (entry: LogEntryInput) => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    const localDateString = `${year}-${month}-${day}`;
    
    const newEntryData = {
      exercise_name: entry.exercise_name,
      body_part: entry.body_part,
      date: localDateString,
      weight: entry.weight,
    };

    const { data, error } = await supabase
      .from('louistraining')
      .insert([newEntryData])
      .select()
      .single();

    if (error) {
      console.error('Error adding entry:', error);
      setError(`Failed to save exercise: ${error.message}. Please try again.`);
    } else if (data) {
      setError(null);
      // To ensure data consistency and correct sorting, refetch the entire log.
      const { data: newLog, error: fetchError } = await supabase
        .from('louistraining')
        .select('id, date, exercise_name, body_part, created_at, weight')
        .order('date', { ascending: false })
        .order('created_at', { ascending: false });

      if (fetchError) {
          setError(`Failed to refresh log: ${fetchError.message}.`);
      } else {
          setLog(newLog || []);
      }
    }
  };

  const requestDeleteLogEntry = (id: number) => {
    // Do not allow a new delete request while another one is in progress
    if (deletingId !== null) {
      return;
    }
    setConfirmingDeleteId(id);
  };

  const executeDelete = async () => {
    const idToDelete = confirmingDeleteId;
    if (idToDelete === null || deletingId !== null) {
      return;
    }

    setConfirmingDeleteId(null); // Close the modal
    setDeletingId(idToDelete);   // Set loading state for the specific item

    const originalLog: LogEntryType[] = [...log];
    // Optimistically update the UI for a faster user experience.
    setLog(prevLog => prevLog.filter(entry => entry.id !== idToDelete));

    try {
      const { error } = await supabase
        .from('louistraining')
        .delete()
        .eq('id', idToDelete);

      if (error) {
        throw error;
      }
      
      setError(null); // Clear any existing errors on success
    } catch (err: any) {
      console.error('Error deleting entry:', err);
      setError(`Failed to delete entry: ${err.message}. Please try again.`);
      // Revert the UI to its original state if the deletion fails.
      setLog(originalLog);
    } finally {
      // Ensure the deleting state is reset whether the operation succeeds or fails.
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg text-light-text font-sans">
      <div className="container mx-auto p-2 md:p-3 max-w-3xl">
        <header className="flex items-center justify-between mb-4">
          <h1 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">
            Gym Log
          </h1>
        </header>

        <main>
          {error && (
            <div className="mb-4 p-4 bg-red-500/20 border border-red-500 text-red-300 rounded-lg" role="alert">
              <p><strong>Error:</strong> {error}</p>
            </div>
          )}
          <div className="mb-4 p-3 bg-dark-surface rounded-xl border border-dark-border">
            <h2 className="text-lg font-semibold mb-2 text-light-text">Welcome back!</h2>
            <p className="text-medium-text mb-4 text-sm">Ready to track your progress? Add an exercise for today.</p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-brand-primary to-brand-secondary text-dark-bg font-bold rounded-lg shadow-lg hover:scale-105 transition-transform duration-200"
            >
              <PlusCircleIcon className="w-5 h-5" />
              Add New Exercise
            </button>
          </div>
          
          <HistoryView
            log={log}
            isLoading={isLoading}
            onDelete={requestDeleteLogEntry}
            deletingId={deletingId}
          />

        </main>

        <footer className="text-center mt-6 text-medium-text text-xs">
          <p>Data securely synced with Supabase.</p>
        </footer>
      </div>

      {isModalOpen && (
        <ExerciseSelectorModal
          onClose={() => setIsModalOpen(false)}
          onLogExercise={addLogEntry}
        />
      )}
      
      <DeleteConfirmationModal
        isOpen={confirmingDeleteId !== null}
        onClose={() => setConfirmingDeleteId(null)}
        onConfirm={executeDelete}
      />
    </div>
  );
}

export default App;
