import React from 'react';

const ParsingProgress = ({ currentStage, stages }) => {
  const stageOrder = ['upload', 'parse', 'structure', 'explain', 'done'];

  const getStageStatus = (stage) => {
    const currentIndex = stageOrder.indexOf(currentStage);
    const stageIndex = stageOrder.indexOf(stage);

    if (stageIndex < currentIndex) return 'completed';
    if (stageIndex === currentIndex) return 'active';
    return 'pending';
  };

  const getStageIcon = (stage, status) => {
    const icons = {
      upload: '📤',
      parse: '🔍',
      structure: '📊',
      explain: '🧠',
      done: '✅'
    };

    return icons[stage] || '⏳';
  };

  const getStageLabel = (stage) => {
    const labels = {
      upload: 'Upload',
      parse: 'OCR/Text Parsing',
      structure: 'Structuring',
      explain: 'AI Explanation',
      done: 'Done'
    };

    return labels[stage] || stage;
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        {stageOrder.map((stage, index) => {
          const status = getStageStatus(stage);
          const isLast = index === stageOrder.length - 1;

          return (
            <React.Fragment key={stage}>
              <div className="flex flex-col items-center">
                <div
                  className={`
                    w-12 h-12 rounded-full flex items-center justify-center text-lg font-semibold transition-all duration-300
                    ${status === 'completed' ? 'bg-green-500 text-white' : ''}
                    ${status === 'active' ? 'bg-blue-500 text-white animate-pulse' : ''}
                    ${status === 'pending' ? 'bg-gray-200 text-gray-400' : ''}
                  `}
                >
                  {getStageIcon(stage, status)}
                </div>
                <span
                  className={`
                    mt-2 text-xs font-medium text-center max-w-20
                    ${status === 'completed' ? 'text-green-600' : ''}
                    ${status === 'active' ? 'text-blue-600' : ''}
                    ${status === 'pending' ? 'text-gray-400' : ''}
                  `}
                >
                  {getStageLabel(stage)}
                </span>
              </div>

              {!isLast && (
                <div className="flex-1 h-0.5 mx-4 bg-gray-200">
                  <div
                    className={`
                      h-full transition-all duration-500
                      ${status === 'completed' ? 'bg-green-500 w-full' : 'w-0'}
                    `}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      <div className="text-center">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {getStageLabel(currentStage)}
        </h3>
        <p className="text-gray-600 text-sm">
          {currentStage === 'upload' && 'Preparing to upload your file...'}
          {currentStage === 'parse' && 'Extracting text from your lab report...'}
          {currentStage === 'structure' && 'Analyzing and organizing test results...'}
          {currentStage === 'explain' && 'Generating AI-powered explanations...'}
          {currentStage === 'done' && 'Analysis complete! View your results below.'}
        </p>
      </div>
    </div>
  );
};

export default ParsingProgress;