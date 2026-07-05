import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { quizQuestions } from '../data/quizData';
import { HelpCircle, Check, X, Award, RefreshCw, ChevronRight, FileText, Printer, ShieldCheck } from 'lucide-react';

interface PageQuizProps {
  onQuizComplete: (score: number) => void;
}

export default function PageQuiz({ onQuizComplete }: PageQuizProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);
  
  // Certificate specific state
  const [studentName, setStudentName] = useState<string>("");
  const [isCertificateGenerated, setIsCertificateGenerated] = useState<boolean>(false);

  const currentQuestion = quizQuestions[currentQuestionIndex];

  const handleOptionClick = (optionIdx: number) => {
    if (isSubmitted) return; // Prevent changing answer
    setSelectedOption(optionIdx);
    setIsSubmitted(true);

    const correct = optionIdx === currentQuestion.correctAnswer;
    if (correct) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedOption(null);
    setIsSubmitted(false);

    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      setQuizFinished(true);
      onQuizComplete(score);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsSubmitted(false);
    setScore(0);
    setQuizFinished(false);
    setStudentName("");
    setIsCertificateGenerated(false);
  };

  const handlePrintCertificate = () => {
    window.print();
  };

  const scorePercentage = Math.round((score / quizQuestions.length) * 100);
  const passed = scorePercentage >= 80; // 80% threshold

  return (
    <div id="page-quiz" className="space-y-12">
      {/* Page Header */}
      <div className="space-y-2">
        <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-100">Chapter 08</span>
        <h2 className="text-3xl font-extrabold text-slate-800">Knowledge Validation Quiz</h2>
        <p className="text-sm text-slate-500 max-w-2xl">
          Validate your machine learning comprehension. Answer 15 comprehensive multiple-choice questions. Score 80% or higher to earn your academic achievement certificate.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {!quizFinished ? (
          /* Active Question Card */
          <motion.div
            key={currentQuestionIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className="glass-card rounded-2xl p-6 sm:p-8 space-y-6"
          >
            {/* Header: Progress Indicator */}
            <div className="flex justify-between items-center border-b border-blue-50 pb-4">
              <span className="text-xs font-mono font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                Question {currentQuestionIndex + 1} of {quizQuestions.length}
              </span>
              <span className="text-xs text-slate-400 font-mono font-semibold">
                Score: {score}/{quizQuestions.length} ({Math.round(((currentQuestionIndex) / quizQuestions.length) * 100)}% Complete)
              </span>
            </div>

            {/* Question Text */}
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-800 leading-snug">
              {currentQuestion.question}
            </h3>

            {/* Multiple Choice Options Grid */}
            <div className="grid grid-cols-1 gap-3 pt-2">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrectAnswer = currentQuestion.correctAnswer === idx;
                
                let optStyle = "border-slate-100 bg-white/50 hover:border-blue-300 hover:bg-blue-50/25";
                let iconEl = <div className="w-4 h-4 rounded-full border border-slate-300 shrink-0" />;

                if (isSubmitted) {
                  if (isCorrectAnswer) {
                    optStyle = "border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold";
                    iconEl = <Check className="w-4.5 h-4.5 text-emerald-600 shrink-0" />;
                  } else if (isSelected) {
                    optStyle = "border-rose-500 bg-rose-50 text-rose-900 font-semibold";
                    iconEl = <X className="w-4.5 h-4.5 text-rose-600 shrink-0" />;
                  } else {
                    optStyle = "border-slate-100 bg-slate-50/50 opacity-60 pointer-events-none";
                  }
                }

                return (
                  <button
                    id={`quiz-option-${idx}`}
                    key={idx}
                    disabled={isSubmitted}
                    onClick={() => handleOptionClick(idx)}
                    className={`w-full flex items-center justify-between p-4 rounded-xl border text-left text-xs sm:text-sm transition-all duration-200 cursor-pointer ${optStyle}`}
                  >
                    <span>{option}</span>
                    {iconEl}
                  </button>
                );
              })}
            </div>

            {/* Answer Feedback / Explanation block */}
            {isSubmitted && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="p-4 rounded-xl border border-blue-100 bg-blue-50/30 text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2 mt-4"
              >
                <p className="font-bold font-mono text-[10px] text-blue-600 uppercase tracking-wider">
                  {selectedOption === currentQuestion.correctAnswer ? "🎉 Correct Answer!" : "❌ Incorrect Answer"}
                </p>
                <p>{currentQuestion.explanation}</p>
              </motion.div>
            )}

            {/* Navigation Button */}
            {isSubmitted && (
              <div className="text-right pt-2 border-t border-blue-50">
                <button
                  id="btn-next-question"
                  onClick={handleNextQuestion}
                  className="px-6 py-3 rounded-xl bg-blue-500 text-white font-bold text-xs sm:text-sm hover:bg-blue-600 cursor-pointer inline-flex items-center gap-1.5 shadow-md shadow-blue-500/10"
                >
                  <span>{currentQuestionIndex === quizQuestions.length - 1 ? "Finish Quiz" : "Next Question"}</span>
                  <ChevronRight className="w-4.5 h-4.5" />
                </button>
              </div>
            )}
          </motion.div>
        ) : (
          /* Results Dashboard */
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-8"
          >
            {/* Scorecard Glass Card */}
            <div className="glass-card rounded-2xl p-6 sm:p-8 md:p-12 text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mx-auto">
                <Award className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-800">Quiz Completed!</h3>
                <p className="text-slate-500 text-xs sm:text-sm max-w-md mx-auto">
                  You scored <span className="font-bold text-blue-600">{score}</span> out of <span className="font-semibold text-slate-800">{quizQuestions.length}</span> questions correctly.
                </p>
              </div>

              {/* Score Percentage ring or large numeric indicator */}
              <div className="relative inline-flex items-center justify-center p-6 bg-slate-50 rounded-2xl border">
                <div>
                  <p className="text-4xl sm:text-5xl font-extrabold text-slate-800 leading-none">{scorePercentage}%</p>
                  <p className="text-[10px] font-mono font-bold text-slate-400 uppercase mt-2">Overall Score</p>
                </div>
              </div>

              {/* Status banner */}
              <div className="max-w-md mx-auto">
                {passed ? (
                  <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl text-xs sm:text-sm text-emerald-800 space-y-1">
                    <p className="font-bold">🎉 Congratulations! You Passed!</p>
                    <p className="text-slate-500">You scored above the 80% threshold required to claim your Certificate of Achievement.</p>
                  </div>
                ) : (
                  <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl text-xs sm:text-sm text-rose-800 space-y-1">
                    <p className="font-bold">❌ Score below 80%</p>
                    <p className="text-slate-500">You scored {scorePercentage}%. Brush up on the lecture slides and try again to unlock your certificate.</p>
                  </div>
                )}
              </div>

              <div className="flex gap-4 justify-center pt-2">
                <button
                  onClick={resetQuiz}
                  className="px-6 py-3 rounded-xl border border-blue-200 bg-white text-slate-600 font-bold text-xs sm:text-sm hover:bg-slate-50 cursor-pointer inline-flex items-center gap-1.5"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Retake Quiz</span>
                </button>
              </div>
            </div>

            {/* Certificate Generation Area */}
            {passed && (
              <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-6">
                <div className="border-b border-blue-50 pb-4">
                  <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-blue-500" />
                    Claim Your Course Certificate
                  </h3>
                  <p className="text-xs text-slate-400">Type your full legal name below to personalize and generate your Certificate of Achievement.</p>
                </div>

                {/* Name Input Form */}
                {!isCertificateGenerated ? (
                  <div className="flex flex-col sm:flex-row gap-3 max-w-lg">
                    <input
                      id="input-student-name"
                      type="text"
                      placeholder="Type your name (e.g. Ali Ahmed)"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      className="flex-1 px-4 py-3 rounded-xl border border-blue-100 text-xs sm:text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                    <button
                      disabled={!studentName.trim()}
                      onClick={() => setIsCertificateGenerated(true)}
                      className="px-6 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-bold text-xs sm:text-sm cursor-pointer disabled:opacity-50"
                    >
                      Generate Certificate
                    </button>
                  </div>
                ) : (
                  /* Certificate Visual Preview Card */
                  <div className="space-y-6">
                    {/* Printable Certificate Frame */}
                    <div
                      id="academic-certificate-print"
                      className="relative p-8 sm:p-12 border-8 border-blue-500 bg-white shadow-xl max-w-2xl mx-auto rounded-md overflow-hidden text-center space-y-6 border-double print:border-solid print:shadow-none"
                    >
                      {/* Decorative Corner vector anchors */}
                      <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-blue-200" />
                      <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-blue-200" />
                      <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-blue-200" />
                      <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-blue-200" />

                      {/* Header */}
                      <div className="space-y-1">
                        <ShieldCheck className="w-10 h-10 text-blue-500 mx-auto" />
                        <p className="text-[10px] font-mono font-bold tracking-widest text-slate-400 uppercase">Certificate of Completion</p>
                      </div>

                      <div className="space-y-2">
                        <p className="text-xs text-slate-400 italic">This proudly certifies that</p>
                        <h4 className="text-2xl sm:text-3xl font-extrabold font-display text-blue-900 border-b border-blue-100 max-w-xs mx-auto pb-1">
                          {studentName}
                        </h4>
                      </div>

                      <div className="space-y-1 max-w-md mx-auto">
                        <p className="text-xs text-slate-500">
                          has successfully mastered and passed with a score of <span className="font-bold text-blue-600">{scorePercentage}%</span> the academic course curriculum:
                        </p>
                        <p className="font-bold font-display text-sm sm:text-base text-slate-800">
                          Lecture 01: Machine Learning Basics
                        </p>
                        <p className="text-[10px] font-mono text-slate-400">
                          Machine Learning Basics Series
                        </p>
                      </div>

                      {/* Signatures */}
                      <div className="grid grid-cols-2 gap-8 pt-6 max-w-md mx-auto text-center text-[10px] font-mono">
                        <div className="border-t border-slate-200 pt-2 space-y-0.5">
                          <p className="font-bold text-slate-700 italic">Muhammad Sami</p>
                          <p className="text-slate-400">Course Coordinator</p>
                        </div>
                        <div className="border-t border-slate-200 pt-2 space-y-0.5">
                          <p className="font-bold text-slate-700">ONLINE ACADEMY</p>
                          <p className="text-slate-400">Verification Code: ML01-{(score * 17).toString(16).toUpperCase()}</p>
                        </div>
                      </div>
                    </div>

                    {/* Print Control */}
                    <div className="text-center">
                      <button
                        onClick={handlePrintCertificate}
                        className="px-6 py-3 rounded-xl bg-slate-800 text-white font-bold text-xs sm:text-sm hover:bg-slate-900 cursor-pointer inline-flex items-center gap-1.5"
                      >
                        <Printer className="w-4 h-4" />
                        <span>Print Certificate</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
