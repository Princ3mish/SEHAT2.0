import React, { useState } from 'react';
import axios from 'axios';

const AIAdvicePanel = ({ pregnancyId }) => {
  const [question, setQuestion] = useState('');
  const [advice, setAdvice] = useState('');
  const [loading, setLoading] = useState(false);
  const [conversation, setConversation] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!question.trim()) return;

    setLoading(true);
    try {
      const response = await axios.post(`/api/maternity/ai/advice/${pregnancyId}`, {
        question: question.trim()
      }, {
        withCredentials: true
      });

      const newAdvice = response.data.response;
      setAdvice(newAdvice.advice);

      // Add to conversation history
      setConversation(prev => [...prev, {
        question: question.trim(),
        answer: newAdvice.advice,
        timestamp: new Date(),
        disclaimer: newAdvice.disclaimer
      }]);

      setQuestion('');
    } catch (error) {
      console.error('Error getting AI advice:', error);
      setAdvice('Sorry, I couldn\'t generate advice right now. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const quickQuestions = [
    "What should I eat during pregnancy?",
    "How can I manage morning sickness?",
    "What exercises are safe during pregnancy?",
    "When should I call my doctor?",
    "How much weight should I gain?",
    "What prenatal vitamins do I need?",
    "How can I prepare for labor?",
    "What should I know about breastfeeding?"
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">AI Pregnancy Assistant</h2>
        <p className="text-gray-600">Get personalized advice and answers to your pregnancy questions</p>
      </div>

      {/* Disclaimer */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6">
        <div className="flex items-start space-x-3">
          <div className="text-2xl">⚠️</div>
          <div>
            <h3 className="text-lg font-bold text-yellow-900 mb-2">Important Disclaimer</h3>
            <p className="text-yellow-800 text-sm">
              This AI assistant provides general information only and is not a substitute for professional medical advice,
              diagnosis, or treatment. Always consult with your healthcare provider for personalized guidance and before
              making any health-related decisions.
            </p>
          </div>
        </div>
      </div>

      {/* Quick Questions */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Questions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {quickQuestions.map((q, index) => (
            <button
              key={index}
              onClick={() => setQuestion(q)}
              className="text-left p-3 bg-gray-50 hover:bg-pink-50 hover:border-pink-200 border border-gray-200 rounded-lg transition-all duration-200 group"
            >
              <div className="flex items-center space-x-2">
                <span className="text-pink-500 group-hover:text-pink-600">💡</span>
                <span className="text-gray-700 group-hover:text-gray-900 text-sm">{q}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Question Form */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Ask a Question</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Type your pregnancy-related question here... (e.g., 'Is it safe to eat sushi during pregnancy?' or 'What are the signs of preterm labor?')"
              rows={4}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200 resize-none"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading || !question.trim()}
            className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 disabled:from-gray-400 disabled:to-gray-500 text-white font-medium rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:transform-none disabled:shadow-none"
          >
            {loading ? (
              <div className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                <span>Getting Advice...</span>
              </div>
            ) : (
              'Get AI Advice 🤖'
            )}
          </button>
        </form>
      </div>

      {/* Current Response */}
      {advice && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm">🤖</span>
            </div>
            <h3 className="text-lg font-bold text-gray-900">AI Response</h3>
          </div>
          <div className="prose prose-sm max-w-none">
            <div className="text-gray-800 whitespace-pre-line leading-relaxed">
              {advice}
            </div>
          </div>
          <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-xs text-yellow-800">
              <strong>Remember:</strong> This is general information. Please consult your healthcare provider for personalized advice.
            </p>
          </div>
        </div>
      )}

      {/* Conversation History */}
      {conversation.length > 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Previous Questions</h3>
          <div className="space-y-4">
            {conversation.slice(-5).reverse().map((item, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="mb-3">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-pink-500">❓</span>
                    <span className="font-medium text-gray-900">You asked:</span>
                  </div>
                  <p className="text-gray-700 ml-6">{item.question}</p>
                </div>

                <div className="border-t border-gray-100 pt-3">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-purple-500">🤖</span>
                    <span className="font-medium text-gray-900">AI Response:</span>
                  </div>
                  <p className="text-gray-700 ml-6 whitespace-pre-line text-sm">{item.answer}</p>
                </div>

                <div className="mt-3 text-xs text-gray-500 text-right">
                  {new Date(item.timestamp).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tips for Using AI Advice */}
      <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">💡 Tips for Getting the Best Advice</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-start space-x-3">
            <span className="text-pink-500 mt-1">•</span>
            <p className="text-gray-700 text-sm">Be specific about your pregnancy stage or symptoms</p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="text-pink-500 mt-1">•</span>
            <p className="text-gray-700 text-sm">Include relevant details like your trimester or baby's age</p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="text-pink-500 mt-1">•</span>
            <p className="text-gray-700 text-sm">Ask about general pregnancy topics or concerns</p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="text-pink-500 mt-1">•</span>
            <p className="text-gray-700 text-sm">Always verify important information with your doctor</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAdvicePanel;