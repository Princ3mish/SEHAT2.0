import React, { useState } from 'react';
import AutoExplainModal from '../../components/auto-explain/AutoExplainModal';

const AutoExplain = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);

  const handleCloseModal = () => {
    setIsModalOpen(false);
    // Navigate back to home or wherever appropriate
    window.history.back();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <AutoExplainModal isOpen={isModalOpen} onClose={handleCloseModal} />
    </div>
  );
};

export default AutoExplain;