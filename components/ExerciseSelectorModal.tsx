
import React, { useState } from 'react';
import { type BodyPart, type ExerciseSuggestion, type LogEntryInput } from '../types';
import { BODY_PARTS, MUSCLE_GROUPS, EXERCISES } from '../constants';
import { getAiExerciseSuggestions } from '../services/geminiService';
import { ArmIcon } from './icons/ArmIcon';
import { LegIcon } from './icons/LegIcon';
import { ChestIcon } from './icons/ChestIcon';
import { BackIcon } from './icons/BackIcon';
import { ShoulderIcon } from './icons/ShoulderIcon';
import { CoreIcon } from './icons/CoreIcon';
import { XIcon } from './icons/XIcon';
import { ChevronLeftIcon } from './icons/ChevronLeftIcon';
import { SparklesIcon } from './icons/SparklesIcon';
import { SpinnerIcon } from './icons/SpinnerIcon';

interface ExerciseSelectorModalProps {
  onClose: () => void;
  onLogExercise: (entry: LogEntryInput) => void;
}

const BodyPartIcons: Record<BodyPart, React.ReactNode> = {
  'Arms': <ArmIcon />,
  'Legs': <LegIcon />,
  'Chest': <ChestIcon />,
  'Back': <BackIcon />,
  'Shoulders': <ShoulderIcon />,
  'Core': <CoreIcon />,
};

type Step = 'bodyPart' | 'muscleGroup' | 'exercise' | 'details' | 'ai';

const ExerciseSelectorModal: React.FC<ExerciseSelectorModalProps> = ({ onClose, onLogExercise }) => {
  const [step, setStep] = useState<Step>('bodyPart');
  const [selectedBodyPart, setSelectedBodyPart] = useState<BodyPart | null>(null);
  const [selectedMuscleGroup, setSelectedMuscleGroup] = useState<string | null>(null);
  const [selectedExercise, setSelectedExercise] = useState<ExerciseSuggestion | null>(null);
  
  const [weight, setWeight] = useState(0);

  // State for AI-powered search
  const [aiQuery, setAiQuery] = useState('');
  const [aiSuggestions, setAiSuggestions] = useState<Omit<ExerciseSuggestion, 'muscleGroup'>[]>([]);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const handleBodyPartSelect = (bodyPart: BodyPart) => {
    setSelectedBodyPart(bodyPart);
    setStep('muscleGroup');
  };

  const handleMuscleGroupSelect = (muscleGroup: string) => {
    setSelectedMuscleGroup(muscleGroup);
    setStep('exercise');
  };

  const handleExerciseSelect = (exercise: Omit<ExerciseSuggestion, 'muscleGroup'>) => {
    if (!selectedMuscleGroup) return;
    setSelectedExercise({ ...exercise, muscleGroup: selectedMuscleGroup });
    setStep('details');
  };

  const handleGetAiSuggestions = async () => {
    if (!aiQuery || !selectedMuscleGroup) return;
    setIsAiLoading(true);
    setAiError(null);
    setAiSuggestions([]);
    try {
      const suggestions = await getAiExerciseSuggestions(aiQuery, selectedMuscleGroup);
      setAiSuggestions(suggestions);
    } catch (err: any) {
      setAiError(err.message);
    } finally {
      setIsAiLoading(false);
    }
  };
  
  const handleLogWorkout = () => {
    if (!selectedExercise || !selectedBodyPart) return;
    onLogExercise({
      exercise_name: selectedExercise.name,
      body_part: selectedBodyPart,
      weight,
    });
    onClose();
  };

  const handleBack = () => {
    if (step === 'details' || step === 'ai') {
        setAiError(null);
        setAiSuggestions([]);
        setAiQuery('');
        setStep('exercise');
    } else if (step === 'exercise') {
        setStep('muscleGroup');
    } else if (step === 'muscleGroup') {
        setStep('bodyPart');
    }
  };

  const renderStep = () => {
    switch (step) {
      case 'bodyPart':
        return (
          <div>
            <h3 className="text-xl font-bold text-center mb-4 text-light-text">What did you train today?</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {BODY_PARTS.map(part => (
                <button key={part} onClick={() => handleBodyPartSelect(part)} className="flex flex-col items-center justify-center p-3 bg-dark-card rounded-lg border border-dark-border hover:border-brand-primary hover:bg-dark-surface transition-all duration-200 aspect-square">
                  <div className="w-10 h-10 text-brand-primary">{BodyPartIcons[part]}</div>
                  <span className="mt-3 font-semibold text-light-text text-sm">{part}</span>
                </button>
              ))}
            </div>
          </div>
        );
      case 'muscleGroup':
        return (
          <div>
            <h3 className="text-xl font-bold text-center mb-4 text-light-text">Select a Muscle Group</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {MUSCLE_GROUPS.filter(mg => mg.bodyPart === selectedBodyPart).map(mg => (
                <button key={mg.name} onClick={() => handleMuscleGroupSelect(mg.name)} className="p-3 bg-dark-card rounded-lg border border-dark-border hover:border-brand-primary hover:bg-dark-surface transition-all duration-200">
                  <span className="font-semibold text-light-text text-sm">{mg.name}</span>
                </button>
              ))}
            </div>
          </div>
        );
      case 'exercise': {
        const exercisesForGroup = EXERCISES.filter(ex => ex.muscleGroup === selectedMuscleGroup);
        return (
          <div>
            <h3 className="text-xl font-bold text-center mb-4 text-light-text">Select an Exercise</h3>
            <div className="mb-3">
                 <button onClick={() => setStep('ai')} className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-dark-card border border-dark-border text-brand-secondary font-semibold rounded-lg shadow-sm hover:border-brand-secondary transition-all">
                    <SparklesIcon className="w-5 h-5"/>
                    Can't find it? Ask AI
                </button>
            </div>
            {exercisesForGroup.length > 0 ? (
                <div className="space-y-1">
                    {exercisesForGroup.map((s, i) => (
                    <button key={i} onClick={() => handleExerciseSelect(s)} className="w-full text-left p-2 bg-dark-card rounded-lg border border-dark-border hover:border-brand-primary hover:bg-dark-surface transition-all duration-200">
                        <p className="font-bold text-light-text">{s.name}</p>
                        <p className="text-xs text-medium-text mt-1">{s.description}</p>
                    </button>
                    ))}
                </div>
            ) : (
                <div className="text-center py-8 px-4 bg-dark-card rounded-xl border-dark-border">
                    <h3 className="text-md font-semibold text-light-text">No Exercises Found</h3>
                    <p className="text-medium-text mt-2 text-sm">Could not find any exercises for {selectedMuscleGroup}.</p>
                </div>
            )}
          </div>
        );
      }
      case 'ai':
        return (
            <div>
                <h3 className="text-xl font-bold text-center mb-4 text-light-text">Describe the Exercise</h3>
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={aiQuery}
                        onChange={(e) => setAiQuery(e.target.value)}
                        placeholder="e.g., that rope pulldown for triceps"
                        className="flex-grow bg-dark-bg border border-dark-border text-light-text rounded-lg p-2 focus:ring-2 focus:ring-brand-primary focus:border-transparent"
                        onKeyDown={(e) => e.key === 'Enter' && handleGetAiSuggestions()}
                    />
                    <button 
                        onClick={handleGetAiSuggestions} 
                        disabled={isAiLoading || !aiQuery}
                        className="px-4 py-2 bg-brand-primary text-dark-bg font-bold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center w-28"
                    >
                      {isAiLoading ? <SpinnerIcon className="w-5 h-5 animate-spin"/> : 'Search'}
                    </button>
                </div>
                {aiError && <p className="text-red-400 text-sm mt-3 text-center">{aiError}</p>}
                <div className="mt-4 space-y-1">
                    {aiSuggestions.map((s, i) => (
                        <button key={i} onClick={() => handleExerciseSelect(s)} className="w-full text-left p-2 bg-dark-card rounded-lg border border-dark-border hover:border-brand-primary hover:bg-dark-surface transition-all duration-200">
                            <p className="font-bold text-light-text">{s.name}</p>
                            <p className="text-xs text-medium-text mt-1">{s.description}</p>
                        </button>
                    ))}
                    {!isAiLoading && aiSuggestions.length === 0 && aiQuery && (
                        <div className="text-center py-6">
                            <p className="text-medium-text">No suggestions found. Try describing the exercise differently.</p>
                        </div>
                    )}
                </div>
            </div>
        )
      case 'details': {
        if (!selectedExercise) return null;
        return (
          <div>
            <h3 className="text-xl font-bold text-center mb-1 text-light-text">{selectedExercise.name}</h3>
            <p className="text-center text-medium-text mb-6 text-sm">{selectedExercise.description}</p>
            
            <div>
              <label htmlFor="weight-input" className="block text-sm font-medium text-medium-text mb-1">Weight (kg)</label>
              <input 
                type="number"
                id="weight-input"
                value={weight}
                onChange={(e) => setWeight(Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-full bg-dark-bg border border-dark-border text-light-text rounded-lg p-2 focus:ring-2 focus:ring-brand-primary focus:border-transparent"
                min="0"
                step="0.5"
                inputMode="decimal"
              />
            </div>
            
            <button
              onClick={handleLogWorkout}
              className="mt-6 w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-brand-primary to-brand-secondary text-dark-bg font-bold rounded-lg shadow-lg hover:scale-105 transition-transform duration-200"
            >
              Log Workout
            </button>
          </div>
        );
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4" aria-modal="true" role="dialog">
      <div className="bg-dark-surface rounded-2xl p-4 w-full max-w-lg max-h-[90vh] overflow-y-auto border border-dark-border shadow-2xl relative">
        <div className="absolute top-3 right-3 flex items-center gap-1 z-10">
           {step !== 'bodyPart' && (
            <button onClick={handleBack} className="p-2 rounded-full hover:bg-dark-card transition-colors" aria-label="Go back">
              <ChevronLeftIcon className="w-5 h-5 text-medium-text" />
            </button>
           )}
           <button onClick={onClose} className="p-2 rounded-full hover:bg-dark-card transition-colors" aria-label="Close modal">
            <XIcon className="w-6 h-6 text-medium-text" />
          </button>
        </div>
        <div className="mt-8">
            {renderStep()}
        </div>
      </div>
    </div>
  );
};

export default ExerciseSelectorModal;
