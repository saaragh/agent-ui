import React from 'react';
import ChartMessage from './ChartMessage';
import { extractChartData, extractTextWithoutChart, formatChartData } from '../utils/chartUtils';
import './MessageList.css';

const MessageList = ({ messages, isStreaming, streamingContent }) => {
  const renderMessageContent = (content) => {
    const chartInfo = extractChartData(content);
    
    if (chartInfo.hasChart) {
      const textWithoutChart = extractTextWithoutChart(content);
      const formattedChartData = formatChartData(chartInfo.chartData);
      
      return (
        <div className="message-with-chart">
          {textWithoutChart && (
            <div className="message-text">
              {textWithoutChart}
            </div>
          )}
          <ChartMessage 
            chartData={formattedChartData} 
            chartType={chartInfo.chartType} 
          />
        </div>
      );
    }
    
    return content;
  };

  return (
    <div className="message-list">
      {messages.map((message, index) => (
        <div key={index} className={`message ${message.role}`}>
          <div className="message-content">
            {renderMessageContent(message.content)}
          </div>
          <div className="message-meta">
            <span className="message-role">{message.role}</span>
            <span className="message-time">
              {new Date(message.timestamp || Date.now()).toLocaleTimeString()}
            </span>
          </div>
        </div>
      ))}
      
      {isStreaming && streamingContent && (
        <div className="message assistant streaming">
          <div className="message-content">
            {streamingContent}
            <span className="streaming-cursor">|</span>
          </div>
          <div className="message-meta">
            <span className="message-role">assistant</span>
            <span className="streaming-indicator">typing...</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default MessageList;
